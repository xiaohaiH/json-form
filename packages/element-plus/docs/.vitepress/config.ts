import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import {
    presetAttributify,
    presetIcons,
    presetUno,
    transformerDirectives,
} from 'unocss';
import UnoCSS from 'unocss/vite';
import { createContentLoader, defineConfig } from 'vitepress';
import type { DefaultTheme } from 'vitepress/theme';

const __dirname = dirname(fileURLToPath(import.meta.url));

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        '\'': '&#39;',
    })[character]!);
}

export default async () => {
    let components: DefaultTheme.SidebarItem[] = [];
    try {
        components = readdirSync(resolve(__dirname, '../options/components'))
            .map((v) => {
                if (v.slice(-3) !== '.md') return null;
                return { text: v.slice(0, -3), link: `/options/components/${v.slice(0, -3)}` };
            })
            .filter(Boolean) as DefaultTheme.SidebarItem[];
    }
    catch (error) {}

    // https://vitepress.dev/reference/site-config
    return defineConfig({
        title: 'json-form-plus',
        description: '基于 json 驱动的表单',
        lang: 'zh-CN',
        base: '/json-form/docs-plus/',
        head: [['meta', { name: 'algolia-site-verification', content: '61B7703469FD262F' }]],
        themeConfig: {
            search: {
                provider: 'local',
                options: {
                    _render: async (source, env, md) => {
                        if (env.frontmatter?.search === false) return '';

                        const rawSources = new Map<string, string>();
                        const importPattern = /import\s+(\w+)\s+from\s+['"]([^'"]+\.vue)\?raw['"];?/g;

                        for (const match of source.matchAll(importPattern)) {
                            const sourceName = match[1];
                            const sourcePath = match[2];
                            if (!sourceName || !sourcePath) continue;

                            rawSources.set(sourceName, readFileSync(resolve(dirname(env.path), sourcePath), 'utf8'));
                        }

                        const sourceSections = [...source.matchAll(/<SfcPlayground\b([^>]*)\/>/g)]
                            .map((match) => {
                                const attributes = match[1] || '';
                                const sourceName = /:source="(\w+)"/.exec(attributes)?.[1];
                                const anchorId = /anchor-id="([\w-]+)"/.exec(attributes)?.[1];
                                const rawSource = sourceName && rawSources.get(sourceName);

                                if (!anchorId || !rawSource) return '';

                                return `<h2 id="${anchorId}">交互示例源码 <a class="header-anchor" href="#${anchorId}" aria-label="Permalink to &quot;交互示例源码&quot;"></a></h2><pre><code>${escapeHtml(rawSource)}</code></pre>`;
                            })
                            .join('');

                        return `${await md.renderAsync(source, env)}${sourceSections}`;
                    },
                },
                // provider: 'algolia',
                // options: {
                //     appId: '7I5QJDRVQQ',
                //     apiKey: '22b659ca38c3f820e963499fc03547b4',
                //     indexName: 'json-form-plus',
                // },
            },
            // https://vitepress.dev/reference/default-theme-config
            nav: [
                { text: '首页', link: '/' },
                { text: '配置项', link: '/options/shares/share-props' },
                { text: '友情链接', link: '/friendly-links' },
                { text: '示例', link: '/examples/index' },
                { text: '更新日志', link: 'https://github.com/xiaohaiH/json-form/blob/master/packages/element-plus/CHANGELOG.md' },
            ],
            sidebar: {
                '/options': [
                    {
                        text: '开始',
                        items: [
                            { text: '简介', link: '/options/guide/introduction' },
                            { text: '快速上手', link: '/options/guide/quick-start' },
                            { text: 'HForm', link: '/options/guide/form' },
                        ],
                    },
                    {
                        text: '共享属性',
                        items: [
                            { text: '共享 props', link: '/options/shares/share-props' },
                            { text: '共享 slots', link: '/options/shares/share-slots' },
                        ],
                    },
                    {
                        text: '配置项',
                        items: components,
                    },
                ],
                // '/friendly-links': [],
            },
            socialLinks: [
                { icon: 'github', link: 'https://github.com/xiaohaiH/json-form/tree/master/packages/element-plus' },
            ],
        },
        // outDir: './dist',
        vite: {
            server: { port: 2012 },
            plugins: [
                // eslint-disable-next-line ts/ban-ts-comment
                // @ts-ignore 忽视 ts 报错
                UnoCSS({
                    presets: [
                        presetUno(),
                        presetIcons({
                            extraProperties: {
                                'display': 'inline-block',
                                'vertical-align': 'middle',
                            },
                        }),
                        presetAttributify(),
                    ],
                    transformers: [transformerDirectives()],
                }),
            ],
        },
    });
};
