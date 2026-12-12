<template>
    <div :id="anchorId" class="border border-[var(--vp-c-divider)] rounded-3 bg-[var(--vp-c-bg)] shadow-sm">
        <div class="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--vp-c-divider)] sm:px-5">
            <div class="flex items-center gap-3 min-w-0">
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-2 bg-[var(--vp-c-brand-soft)] text-[var(--vp-c-brand-1)]">
                    <span class="ml-0.5 h-0 w-0 border-b-[7px] border-b-transparent border-l-[9px] border-l-current border-t-[7px] border-t-transparent b-l-solid b-t-solid b-b-solid pointer-events-none" />
                </span>
                <div class="min-w-0">
                    <div class="font-medium text-[var(--vp-c-text-1)]">
                        运行预览
                    </div>
                    <div class="text-12px text-[var(--vp-c-text-2)]">
                        编辑代码后自动更新
                    </div>
                </div>
            </div>

            <div class="flex items-center gap-2 shrink-0">
                <button type="button" :aria-expanded="showDependencies" :aria-controls="`${anchorId}-dependencies`" :class="showDependencies ? 'bg-[var(--vp-c-brand-soft)] text-[var(--vp-c-brand-1)]' : 'text-[var(--vp-c-text-2)]'" class="rounded-1 px-2 py-1.5 text-13px transition-colors hover:bg-[var(--vp-c-bg-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--vp-c-brand-1)]" @click="showDependencies = !showDependencies">
                    版本设置
                </button>
                <span class="hidden items-center gap-1.5 text-12px sm:flex" :class="previewStatusClass">
                    <span class="h-1.5 w-1.5 rounded-full bg-current" />
                    {{ previewStatusText }}
                </span>
                <button
                    type="button"
                    class="rounded-1 px-3 py-1.5 text-13px text-[var(--vp-c-text-2)] transition-colors hover:bg-[var(--vp-c-bg-soft)] hover:text-[var(--vp-c-text-1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--vp-c-brand-1)]"
                    @click="resetSource"
                >
                    重置
                </button>
            </div>
        </div>

        <!-- 定位覆盖预览, 不占据布局高度, 也不裁剪展开后的设置面板 -->
        <div class="relative z-20">
            <!-- 仅过渡透明度与位移, 不改变 iframe 的尺寸或运行状态; 减少动态效果时关闭动画 -->
            <Transition enter-active-class="transition-[opacity,transform] duration-180 ease-out motion-reduce:duration-0 motion-reduce:transition-none" enter-from-class="opacity-0 -translate-y-2 motion-reduce:transform-none" enter-to-class="opacity-100 translate-y-0" leave-active-class="pointer-events-none transition-[opacity,transform] duration-130 ease-in motion-reduce:duration-0 motion-reduce:transition-none" leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-2 motion-reduce:transform-none">
                <DependencySettings v-if="showDependencies" :id="`${anchorId}-dependencies`" class="absolute left-0 top-0 w-full" :settings="dependencySettings" @close="showDependencies = false" />
            </Transition>
        </div>

        <div ref="previewArea" class="rounded-xl p-4 bg-[var(--vp-c-bg-soft)] sm:p-6">
            <div :style="{ minHeight: `${previewHeight}px` }" class="overflow-hidden rounded-2 bg-white shadow-[0_1px_3px_rgb(0_0_0_/_0.1)] dark:bg-[#141414]">
                <iframe v-if="runner" :key="dependencySettings.revision.value" ref="frameRef" :height="previewHeight" :style="{ colorScheme: frameColorScheme, backgroundColor: frameColorScheme === 'dark' ? '#17181c' : '#f5f6f8' }" title="Vant 表单交互预览" class="block w-full border-0" sandbox="allow-scripts allow-forms" :srcdoc="runner" @load="handleFrameLoad" />
            </div>
        </div>

        <div class="flex items-center justify-between gap-3 px-4 py-3 border-t border-[var(--vp-c-divider)] sm:px-5">
            <div class="flex items-center gap-2 text-[var(--vp-c-text-2)] text-13px">
                <span class="font-mono text-[var(--vp-c-brand-1)]">Vue SFC</span>
                <span>可直接编辑并实时预览</span>
            </div>
            <button
                type="button"
                class="rounded-1 px-3 py-1.5 text-13px text-[var(--vp-c-brand-1)] transition-colors hover:bg-[var(--vp-c-brand-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--vp-c-brand-1)]"
                @click="showCode = !showCode"
            >
                {{ showCode ? '收起代码' : '编辑代码' }}
            </button>
        </div>

        <div v-show="showCode" class="border-t border-[var(--vp-c-divider)]">
            <div class="flex items-center justify-between px-4 py-2 border-b border-[var(--vp-c-divider)] bg-[var(--vp-code-block-bg)] sm:px-5">
                <span class="font-mono text-12px text-[var(--vp-c-text-2)]">Example.vue</span>
                <span class="text-12px text-[var(--vp-c-text-3)]">支持 Tab 缩进、搜索和基础补全</span>
            </div>
            <SfcCodeEditor :model-value="sourceCode" @update:model-value="updateSource" />
            <p v-if="displayError" class="mx-4 my-3 rounded-1 bg-red-1 px-3 py-2 text-red-7 text-sm sm:mx-5">
                {{ displayError }}
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { compileScript, parse } from '@vue/compiler-sfc';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { useDependencySettings } from '../../../../docs/playground/dependencies';
import DependencySettings from '../../../../docs/playground/dependency-settings';
import type { PlaygroundDependencies } from '../../../../docs/playground/types';
import { startWhenVisible } from '../../../../docs/playground/visibility';
import SfcCodeEditor from './sfc-code-editor.vue';

/**
 * 开发环境优先加载本地打包产物, 线上使用锁定版本的 CDN
 * 在 /docs/.vitepress/config.ts 的 Vite 插件中注入
 */
declare const __LOCAL_BUNDLED_SOURCE__: string;
/** 当前表单库、Vue 与 UI 库的构建时版本快照 */
declare const __PLAYGROUND_DEPENDENCIES__: PlaygroundDependencies;

interface Props {
    source: string;
    anchorId?: string;
    minHeight?: number;
}

type PreviewStatus = 'loading' | 'ready' | 'error';

interface PreviewStatusMessage {
    type: 'json-form-preview-status';
    status: PreviewStatus;
    message?: string;
}

interface PreviewTheme {
    dark: boolean;
    variables: Record<string, string>;
}

const props = defineProps<Props>();
const dependencySettings = useDependencySettings(__PLAYGROUND_DEPENDENCIES__, typeof __LOCAL_BUNDLED_SOURCE__ === 'string' && Boolean(__LOCAL_BUNDLED_SOURCE__));
const showDependencies = ref(false);
const previewArea = ref<HTMLElement>();
const frameRef = ref<HTMLIFrameElement>();
const maxPreviewHeight = 520;
const minPreviewHeight = computed(() => Math.max(256, Math.min(maxPreviewHeight, props.minHeight ?? 256)));
const previewHeight = ref(minPreviewHeight.value);
const runner = ref('');
const frameColorScheme = ref('light');
const sourceCode = ref(props.source);
const compileError = ref('');
const runtimeError = ref('');
const previewStatus = ref<PreviewStatus>('loading');
const showCode = ref(false);
const displayError = computed(() => compileError.value || runtimeError.value);
const previewStatusText = computed(() => ({
    loading: '正在更新',
    ready: '预览已同步',
    error: '运行出错',
})[previewStatus.value]);
const previewStatusClass = computed(() => ({
    loading: 'text-[var(--vp-c-text-2)]',
    ready: 'text-green-6',
    error: 'text-red-6',
})[previewStatus.value]);
let frameLoaded = false;
// 依赖初始化成功后再执行示例, 避免延迟编译覆盖加载错误
let runtimeReady = false;
let timer: ReturnType<typeof setTimeout> | undefined;
let stopVisibility: (() => void) | undefined;
let themeObserver: MutationObserver | undefined;
let themeSyncFrame: number | undefined;

// 站点版本变化只重建 iframe, 保留编辑器源码与设置面板
watch(dependencySettings.revision, () => {
    if (!runner.value) return;
    clearTimeout(timer);
    frameLoaded = false;
    runtimeReady = false;
    compileError.value = '';
    runtimeError.value = '';
    previewStatus.value = 'loading';
    previewHeight.value = minPreviewHeight.value;
    const theme = getPreviewTheme();
    frameColorScheme.value = theme.dark ? 'dark' : 'light';
    runner.value = createRunner(theme);
});

function createRunner(theme: PreviewTheme) {
    const dependencies = dependencySettings.runtime.value;
    // 自定义允许跨主版本, 按实际 Vue 版本选择发行文件而不是提前拒绝
    const vuePath = Number.parseInt(dependencies.vue, 10) >= 3 ? 'dist/vue.global.prod.js' : 'dist/vue.min.js';
    return `<!doctype html>
<html lang="zh-CN" class="${theme.dark ? 'dark van-theme-dark' : ''}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <script>
        const initialTheme = ${JSON.stringify(theme).replace(/</g, '\\u003c')};
        Object.entries(initialTheme.variables).forEach(([name, value]) => document.documentElement.style.setProperty(name, value));
    <\/script>
    <style>
        :root { color-scheme: ${theme.dark ? 'dark' : 'light'}; background: ${theme.dark ? '#17181c' : '#f5f6f8'}; }
    </style>
    <style id="json-form-preview-styles">
        :root {
            color-scheme: light;
            background: var(--preview-background);
            --preview-background: #f5f6f8;
            --preview-border: #e5e7eb;
            --van-cell-group-inset-padding: 0;
            --van-cell-group-inset-border-radius: 12px;
            --van-cell-vertical-padding: 14px;
            --van-field-label-width: 84px;
            --van-button-border-radius: 8px;
            --van-button-small-height: 34px;
            --van-button-small-padding: 0 18px;
            --van-button-default-border-color: var(--preview-border);
        }
        :root.dark {
            color-scheme: dark;
            --preview-background: #17181c;
            --preview-border: #3a3b43;
        }
        body {
            box-sizing: border-box;
            margin: 0;
            padding: 20px;
            background: var(--preview-background);
            color: var(--van-text-color, #323233);
            font: 14px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }
        #app {
            max-width: 480px;
            margin: 0 auto;
        }
        #app pre { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; }
        #app summary { user-select: none; }
        .json-form-preview-error { margin: 0; padding: 12px; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--vp-c-danger-1, #f56c6c); background: var(--vp-c-danger-soft, #fef0f0); border-radius: 8px; }
        @media (max-width: 360px) {
            body { padding: 14px; }
        }
    </style>
</head>
<body>
    <div id="app"></div>
    <script>
        const bundledFormSource = ${JSON.stringify(dependencies.useLocalForm ? __LOCAL_BUNDLED_SOURCE__ : '').replace(/</g, '\\u003c')};
        let ready = false;
        let pendingPayload;
        let activeApp;
        let themeVariableNames = new Set(Object.keys(initialTheme.variables));
        let resizeFrame;
        let lastHeight = 0;

        function reportHeight() {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(() => {
                const root = document.getElementById('app');
                const padding = parseFloat(getComputedStyle(document.body).paddingTop) * 2;
                let contentHeight = root.getBoundingClientRect().height;
                document.querySelectorAll('.van-popup, .van-number-keyboard').forEach((popup) => {
                    if (getComputedStyle(popup).display !== 'none') contentHeight = Math.max(contentHeight, popup.getBoundingClientRect().height + 24);
                });
                const height = Math.max(${minPreviewHeight.value}, Math.min(${maxPreviewHeight}, Math.ceil(contentHeight + padding)));
                if (height === lastHeight) return;
                lastHeight = height;
                window.parent.postMessage({ type: 'json-form-preview-resize', height }, '*');
            });
        }

        new ResizeObserver(reportHeight).observe(document.getElementById('app'));
        new MutationObserver(reportHeight).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'open'] });

        function reportStatus(status, message) {
            window.parent.postMessage({ type: 'json-form-preview-status', status, message }, '*');
        }

        function showError(cause) {
            const root = document.getElementById('app');
            root.replaceChildren();
            const error = document.createElement('pre');
            error.className = 'json-form-preview-error';
            error.setAttribute('role', 'alert');
            error.textContent = cause instanceof Error ? cause.message : String(cause);
            root.appendChild(error);
            reportStatus('error', error.textContent);
        }

        // 备用样式仍插在预览覆盖样式之前, 避免重试改变 CSS 层叠顺序
        function loadStylesheet(url) {
            return new Promise((resolve, reject) => {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = url;
                link.onload = resolve;
                link.onerror = () => {
                    link.remove();
                    reject(new Error('样式加载失败: ' + url));
                };
                document.head.insertBefore(link, document.getElementById('json-form-preview-styles'));
            });
        }

        function loadScript(url) {
            return new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = url;
                script.crossOrigin = 'anonymous';
                const finish = (cause) => {
                    window.removeEventListener('error', handleError);
                    cause ? reject(cause) : resolve();
                };
                // 脚本执行异常同样触发备用 CDN, 不能仅依赖网络加载结果
                const handleError = (event) => {
                    if (event.filename === script.src) finish(new Error(event.message + ' (' + url + ')'));
                };
                window.addEventListener('error', handleError);
                script.onload = () => finish();
                script.onerror = () => finish(new Error('加载失败: ' + url));
                document.head.appendChild(script);
            });
        }

        async function loadWithFallback(urls, loader = loadScript) {
            let lastError;
            for (const url of urls) {
                try {
                    await loader(url);
                    return;
                }
                catch (cause) {
                    lastError = cause;
                }
            }
            throw lastError;
        }

        function run(payload) {
            const root = document.getElementById('app');
            try {
                activeApp?.unmount();
                activeApp = undefined;
                root.replaceChildren();
                document.head.querySelectorAll('[data-playground-style]').forEach((node) => node.remove());
                if (payload.css) {
                    const style = document.createElement('style');
                    style.dataset.playgroundStyle = '';
                    style.textContent = payload.css;
                    document.head.appendChild(style);
                }
                if (!window.Vue || !window.vant || !window.JSONForm?.HForm || !window.JSONForm?.defineOption) throw new Error('运行依赖尚未加载完成');
                const execute = new Function('Vue', 'Vant', 'JSONForm', '__onPlaygroundError', payload.code);
                // Vue 接管组件异常后仍可能完成挂载, 需要阻止误报运行成功
                let failed = false;
                activeApp = execute(window.Vue, window.vant, window.JSONForm, (cause) => {
                    failed = true;
                    showError(cause);
                });
                if (!failed) reportStatus('ready');
                reportHeight();
            }
            catch (cause) {
                showError(cause);
            }
        }

        function applyTheme(theme) {
            const root = document.documentElement;
            root.classList.toggle('dark', Boolean(theme.dark));
            root.classList.toggle('van-theme-dark', Boolean(theme.dark));
            const nextNames = new Set(Object.keys(theme.variables));
            themeVariableNames.forEach((name) => {
                if (!nextNames.has(name)) root.style.removeProperty(name);
            });
            Object.entries(theme.variables).forEach(([name, value]) => root.style.setProperty(name, value));
            themeVariableNames = nextNames;
        }

        window.addEventListener('message', (event) => {
            if (event.source !== window.parent || !event.data) return;
            if (event.data.type === 'json-form-theme') return applyTheme(event.data.theme);
            if (event.data.type === 'json-form-sfc') ready ? run(event.data) : pendingPayload = event.data;
        });

        (async () => {
            try {
                // 样式也使用镜像回退, 不在缺少样式时误报预览已就绪
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/vant@${dependencies.ui}/lib/index.css',
                    'https://unpkg.com/vant@${dependencies.ui}/lib/index.css',
                ], loadStylesheet);
                // Vant 清空等交互监听触摸事件, 桌面预览使用官方模拟器桥接真实鼠标操作
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/@vant/touch-emulator@1.5.0/dist/index.js',
                    'https://unpkg.com/@vant/touch-emulator@1.5.0/dist/index.js',
                ]);
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/vue@${dependencies.vue}/${vuePath}',
                    'https://unpkg.com/vue@${dependencies.vue}/${vuePath}',
                ]);
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/vant@${dependencies.ui}/lib/vant.min.js',
                    'https://unpkg.com/vant@${dependencies.ui}/lib/vant.min.js',
                ]);
                if (bundledFormSource) {
                    const script = document.createElement('script');
                    script.textContent = bundledFormSource;
                    // 内联脚本异常不会从 appendChild 抛出, 同步捕获后反馈到预览
                    let bundleError;
                    const handleBundleError = (event) => { bundleError = event.error || new Error(event.message); };
                    window.addEventListener('error', handleBundleError);
                    try { document.head.appendChild(script); }
                    finally { window.removeEventListener('error', handleBundleError); }
                    if (bundleError) throw bundleError;
                }
                else {
                    await loadWithFallback([
                        'https://cdn.jsdelivr.net/npm/${__PLAYGROUND_DEPENDENCIES__.form.name}@${dependencies.form}/dist/index.umd.js',
                        'https://unpkg.com/${__PLAYGROUND_DEPENDENCIES__.form.name}@${dependencies.form}/dist/index.umd.js',
                    ]);
                }
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/@unocss/runtime@66.6.0',
                    'https://unpkg.com/@unocss/runtime@66.6.0',
                ]);
                ready = true;
                window.parent.postMessage({ type: 'json-form-preview-runtime-ready' }, '*');
                pendingPayload && run(pendingPayload);
            }
            catch (cause) {
                showError(cause);
            }
        })();
    <\/script>
</body>
</html>`;
}

function transformImports(code: string) {
    const globals: Record<string, string> = {
        'vue': 'Vue',
        'vant': 'Vant',
        '@xiaohaih/json-form-vant': 'JSONForm',
    };

    // eslint-disable-next-line regexp/no-super-linear-backtracking
    return code.replace(/import\s+(.+?)\s+from\s+['"]([^'"]+)['"];?/g, (_, bindings: string, source: string) => {
        const global = globals[source];
        if (!global) throw new Error(`暂不支持导入模块: ${source}`);

        if (bindings.startsWith('{')) {
            const names = bindings.slice(1, -1).split(',').map((name) => name.trim().replace(/\s+as\s+/g, ': '));
            return `const { ${names.join(', ')} } = ${global};`;
        }

        if (bindings.startsWith('* as ')) return `const ${bindings.slice(5)} = ${global};`;
        return `const ${bindings} = ${global};`;
    });
}

function compile(source: string) {
    const { descriptor, errors } = parse(source, { filename: 'Example.vue' });
    if (errors.length) throw errors[0];
    if (!descriptor.script && !descriptor.scriptSetup) throw new Error('示例需要包含 <script> 或 <script setup>');
    if (descriptor.script?.lang === 'ts' || descriptor.scriptSetup?.lang === 'ts') throw new Error('在线编辑器暂只支持 JavaScript SFC, 请移除 lang="ts" 后再试');

    const script = compileScript(descriptor, {
        id: 'json-form-playground',
        inlineTemplate: true,
    });
    const code = transformImports(script.content)
        .replace('export default', 'const __sfc__ =')
        .concat('\nconst app = Vue.createApp(__sfc__);\napp.config.errorHandler = __onPlaygroundError;\napp.use(Vant);\napp.mount("#app");\nreturn app;');
    const css = descriptor.styles.map((style) => style.content).join('\n');
    return { code, css };
}

function isPreviewStatusMessage(value: unknown): value is PreviewStatusMessage {
    if (!value || typeof value !== 'object') return false;

    const data = value as Record<string, unknown>;
    return data.type === 'json-form-preview-status'
        && (data.status === 'loading' || data.status === 'ready' || data.status === 'error')
        && (data.message === undefined || typeof data.message === 'string');
}

function handlePreviewStatus(event: MessageEvent<unknown>) {
    if (event.source !== frameRef.value?.contentWindow) return;
    if (event.data && typeof event.data === 'object') {
        const data = event.data as Record<string, unknown>;
        if (data.type === 'json-form-preview-runtime-ready') {
            runtimeReady = true;
            renderPreview();
            return;
        }
        if (data.type === 'json-form-preview-resize' && typeof data.height === 'number' && Number.isFinite(data.height)) {
            previewHeight.value = Math.max(minPreviewHeight.value, Math.min(maxPreviewHeight, Math.ceil(data.height)));
            return;
        }
    }
    if (!isPreviewStatusMessage(event.data)) return;

    previewStatus.value = event.data.status;
    runtimeError.value = event.data.message || '';
}

function getPreviewTheme(): PreviewTheme {
    const styles = getComputedStyle(document.documentElement);
    const variables: Record<string, string> = {};

    for (let index = 0; index < styles.length; index += 1) {
        const name = styles.item(index);
        if (name.startsWith('--')) variables[name] = styles.getPropertyValue(name);
    }

    return {
        dark: document.documentElement.classList.contains('dark'),
        variables,
    };
}

function syncPreviewTheme() {
    if (!runner.value) return;
    const theme = getPreviewTheme();
    frameColorScheme.value = theme.dark ? 'dark' : 'light';
    if (!frameLoaded) runner.value = createRunner(theme);
    frameRef.value?.contentWindow?.postMessage({
        type: 'json-form-theme',
        theme,
    }, '*');
}

function scheduleThemeSync() {
    if (themeSyncFrame !== undefined) cancelAnimationFrame(themeSyncFrame);
    themeSyncFrame = requestAnimationFrame(() => {
        themeSyncFrame = undefined;
        syncPreviewTheme();
    });
}

function handleFrameLoad() {
    frameLoaded = true;
    syncPreviewTheme();
    renderPreview();
}

function renderPreview() {
    if (!frameLoaded || !runtimeReady) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
        try {
            const result = compile(sourceCode.value);
            compileError.value = '';
            runtimeError.value = '';
            previewStatus.value = 'loading';
            syncPreviewTheme();
            frameRef.value?.contentWindow?.postMessage({ type: 'json-form-sfc', ...result }, '*');
        }
        catch (cause) {
            compileError.value = cause instanceof Error ? cause.message : String(cause);
            previewStatus.value = 'error';
        }
    }, 250);
}

function resetSource() {
    sourceCode.value = props.source;
    renderPreview();
}

function updateSource(value: string) {
    sourceCode.value = value;
    renderPreview();
}

function revealCodeFromHash() {
    if (props.anchorId && decodeURIComponent(window.location.hash.slice(1)) === props.anchorId) {
        showCode.value = true;
        nextTick(() => document.getElementById(props.anchorId!)?.scrollIntoView({ block: 'start' }));
    }
}

onMounted(() => {
    dependencySettings.mount();
    window.addEventListener('message', handlePreviewStatus);
    window.addEventListener('hashchange', revealCodeFromHash);
    themeObserver = new MutationObserver(scheduleThemeSync);
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'style'],
    });
    // 进入可视区时才读取最新主题和依赖设置, 创建隔离预览
    if (previewArea.value) {
        stopVisibility = startWhenVisible(previewArea.value, () => {
            const theme = getPreviewTheme();
            frameColorScheme.value = theme.dark ? 'dark' : 'light';
            runner.value = createRunner(theme);
        });
    }
    revealCodeFromHash();
});

onBeforeUnmount(() => {
    stopVisibility?.();
    dependencySettings.unmount();
    clearTimeout(timer);
    themeObserver?.disconnect();
    themeSyncFrame !== undefined && cancelAnimationFrame(themeSyncFrame);
    window.removeEventListener('message', handlePreviewStatus);
    window.removeEventListener('hashchange', revealCodeFromHash);
});
</script>
