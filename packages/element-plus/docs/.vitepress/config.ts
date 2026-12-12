import { readFileSync } from 'node:fs';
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
import { createPlaygroundDependenciesPlugin } from '../../../../docs/playground/build';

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
    const components: DefaultTheme.SidebarItem[] = [
        { text: 'Input 输入框', link: '/options/components/input' },
        { text: 'InputNumber 数字输入框', link: '/options/components/input-number' },
        { text: 'InputTag 标签输入框', link: '/options/components/input-tag' },
        { text: 'InputOtp 验证码输入框', link: '/options/components/input-otp' },
        { text: 'Autocomplete 自动补全输入框', link: '/options/components/autocomplete' },
        { text: 'Mention 提及框', link: '/options/components/mention' },
        { text: 'Checkbox 复选框', link: '/options/components/checkbox' },
        { text: 'CheckboxGroup 复选框组', link: '/options/components/checkbox-group' },
        { text: 'Radio 单选框', link: '/options/components/radio' },
        { text: 'RadioGroup 单选框组', link: '/options/components/radio-group' },
        { text: 'Segmented 分段控制器', link: '/options/components/segmented' },
        { text: 'Switch 开关', link: '/options/components/switch' },
        { text: 'Select 下拉框', link: '/options/components/select' },
        { text: 'SelectV2 虚拟列表下拉框', link: '/options/components/select-v2' },
        { text: 'Cascader 级联选择器', link: '/options/components/cascader' },
        { text: 'TreeSelect 树形下拉框', link: '/options/components/tree-select' },
        { text: 'DatePicker 日期选择器', link: '/options/components/date-picker' },
        { text: 'TimePicker 时间选择器', link: '/options/components/time-picker' },
        { text: 'TimeSelect 时间选择', link: '/options/components/time-select' },
        { text: 'ColorPicker 颜色选择器', link: '/options/components/color-picker' },
        { text: 'Slider 滑块', link: '/options/components/slider' },
        { text: 'Rate 评分', link: '/options/components/rate' },
        { text: 'Upload 上传组件', link: '/options/components/upload' },
        { text: 'CustomRender 自定义渲染', link: '/options/components/custom-render' },
        { text: 'Group 表单分组', link: '/options/components/group' },
        { text: 'DynamicGroup 动态分组', link: '/options/components/dynamic-group' },
    ];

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
                { text: '进阶', link: '/options/advanced/composables' },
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
                            { text: '实现原理', link: '/options/guide/implementation' },
                        ],
                    },
                    {
                        text: '通用字段配置',
                        items: [
                            { text: '通用字段属性 (Props)', link: '/options/shares/share-props' },
                            { text: '通用字段插槽 (Slots)', link: '/options/shares/share-slots' },
                        ],
                    },
                    {
                        text: '配置项',
                        items: components,
                    },
                    {
                        text: '进阶',
                        items: [
                            { text: '组合式 API', link: '/options/advanced/composables' },
                        ],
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
                createPlaygroundDependenciesPlugin({ root: resolve(__dirname, '../..'), ui: { name: 'element-plus', label: 'ElementPlus' } }),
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
