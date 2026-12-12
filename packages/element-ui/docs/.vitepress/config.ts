import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { presetAttributify, presetIcons, presetUno, transformerDirectives } from 'unocss';
import UnoCSS from 'unocss/vite';
import { defineConfig } from 'vitepress';
import type { DefaultTheme } from 'vitepress/theme';
import { createPlaygroundDependenciesPlugin } from '../../../../docs/playground/build';

const directory = dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
// 文档宿主使用 VitePress 自带的 Vue 3, Vue 2 示例仅在隔离的 iframe 中运行
const hostRequire = createRequire(require.resolve('vitepress/package.json'));
const components: DefaultTheme.SidebarItem[] = [
    { text: 'Input 输入框', link: '/options/components/input' },
    { text: 'InputNumber 数字输入框', link: '/options/components/input-number' },
    { text: 'Autocomplete 自动补全', link: '/options/components/autocomplete' },
    { text: 'Checkbox 复选框', link: '/options/components/checkbox' },
    { text: 'CheckboxGroup 复选框组', link: '/options/components/checkbox-group' },
    { text: 'Radio 单选框', link: '/options/components/radio' },
    { text: 'RadioGroup 单选框组', link: '/options/components/radio-group' },
    { text: 'Switch 开关', link: '/options/components/switch' },
    { text: 'Select 下拉框', link: '/options/components/select' },
    { text: 'Cascader 级联选择', link: '/options/components/cascader' },
    { text: 'DatePicker 日期选择', link: '/options/components/date-picker' },
    { text: 'TimePicker 时间选择', link: '/options/components/time-picker' },
    { text: 'ColorPicker 颜色选择', link: '/options/components/color-picker' },
    { text: 'Slider 滑块', link: '/options/components/slider' },
    { text: 'Rate 评分', link: '/options/components/rate' },
    { text: 'Upload 上传', link: '/options/components/upload' },
    { text: 'CustomRender 自定义渲染', link: '/options/components/custom-render' },
    { text: 'Group 布局分组', link: '/options/components/group' },
    { text: 'DynamicGroup 动态分组', link: '/options/components/dynamic-group' },
];

function escapeHtml(value: string) {
    return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' })[character]!);
}

export default defineConfig({
    title: 'json-form-el',
    description: '用 JSON 配置构建 Element UI 与 Vue 2 表单',
    lang: 'zh-CN',
    base: '/json-form/docs-el/',
    themeConfig: {
        search: {
            provider: 'local',
            options: {
                _render: async (source, env, md) => {
                    if (env.frontmatter?.search === false) return '';
                    const sources = new Map<string, string>();
                    const pattern = /import\s+(\w+)\s+from\s+['"]([^'"]+\.vue)\?raw['"];?/g;
                    for (const match of source.matchAll(pattern)) {
                        if (match[1] && match[2]) sources.set(match[1], readFileSync(resolve(dirname(env.path), match[2]), 'utf8'));
                    }
                    const sections = [...source.matchAll(/<SfcPlayground\b([^>]*)\/>/g)].map((match) => {
                        const attributes = match[1] || '';
                        const name = /:source="(\w+)"/.exec(attributes)?.[1];
                        const anchor = /anchor-id="([\w-]+)"/.exec(attributes)?.[1];
                        const code = name && sources.get(name);
                        return code && anchor ? `<h2 id="${anchor}">交互示例源码</h2><pre><code>${escapeHtml(code)}</code></pre>` : '';
                    }).join('');
                    return `${await md.renderAsync(source, env)}${sections}`;
                },
            },
        },
        nav: [
            { text: '首页', link: '/' },
            { text: '配置项', link: '/options/shares/share-props' },
            { text: '示例', link: '/examples/index' },
            { text: '进阶', link: '/options/advanced/composables' },
            { text: '更新日志', link: 'https://github.com/xiaohaiH/json-form/blob/master/packages/element-ui/CHANGELOG.md' },
        ],
        sidebar: {
            '/options': [
                { text: '开始', items: [
                    { text: '简介', link: '/options/guide/introduction' },
                    { text: '快速上手', link: '/options/guide/quick-start' },
                    { text: 'HForm', link: '/options/guide/form' },
                    { text: '实现原理', link: '/options/guide/implementation' },
                ] },
                { text: '通用字段配置', items: [
                    { text: '通用字段属性 (Props)', link: '/options/shares/share-props' },
                    { text: '通用字段插槽 (Slots)', link: '/options/shares/share-slots' },
                ] },
                { text: '配置项', items: components },
                { text: '进阶', items: [{ text: '组合式 API', link: '/options/advanced/composables' }] },
            ],
        },
        socialLinks: [{ icon: 'github', link: 'https://github.com/xiaohaiH/json-form/tree/master/packages/element-ui' }],
    },
    vite: {
        resolve: {
            alias: [
                { find: /^vue$/, replacement: hostRequire.resolve('vue/dist/vue.runtime.esm-bundler.js') },
                { find: /^vue\/server-renderer$/, replacement: hostRequire.resolve('vue/server-renderer') },
                { find: /^@vue\/compiler-sfc$/, replacement: hostRequire.resolve('@vue/compiler-sfc/dist/compiler-sfc.esm-browser.js') },
            ],
        },
        server: { port: 2012 },
        plugins: [
            createPlaygroundDependenciesPlugin({ root: resolve(directory, '../..'), ui: { name: 'element-ui', label: 'ElementUI' } }),
            // eslint-disable-next-line ts/ban-ts-comment
            // @ts-ignore 兼容 UnoCSS 与当前 Vite 的插件声明
            UnoCSS({
                presets: [presetUno(), presetIcons({ extraProperties: { 'display': 'inline-block', 'vertical-align': 'middle' } }), presetAttributify()],
                transformers: [transformerDirectives()],
            }),
        ],
    },
});
