<template>
    <div :id="anchorId" class="overflow-hidden border border-[var(--vp-c-divider)] rounded-3 bg-[var(--vp-c-bg)] shadow-sm">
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

        <div class="p-4 bg-[var(--vp-c-bg-soft)] sm:p-6">
            <div class="overflow-hidden min-h-74 rounded-2 bg-white shadow-[0_1px_3px_rgb(0_0_0_/_0.1)] dark:bg-[#141414]">
                <iframe ref="frameRef" class="block w-full min-h-74 border-0" sandbox="allow-scripts" :srcdoc="runner" @load="renderPreview" />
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
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue';
import SfcCodeEditor from './sfc-code-editor.vue';

interface Props {
    source: string;
    anchorId?: string;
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
const frameRef = ref<HTMLIFrameElement>();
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
let timer: ReturnType<typeof setTimeout> | undefined;
let themeObserver: MutationObserver | undefined;
let themeSyncFrame: number | undefined;

const runner = `<!doctype html>
<html lang="zh-CN">
<head>
    <meta charset="utf-8">
    <link rel="stylesheet" href="https://unpkg.com/element-plus/dist/index.css">
    <link rel="stylesheet" href="https://unpkg.com/element-plus/theme-chalk/dark/css-vars.css">
    <style>
        :root { color-scheme: light; }
        :root.dark { color-scheme: dark; }
        body {
            background: var(--vp-c-bg, #ffffff);
            color: var(--vp-c-text-1, #213547);
        }
    </style>
</head>
<body class="m-0 p-5 font-sans">
    <div id="app" class="min-h-20"></div>
    <script>
        let ready = false;
        let pendingPayload;
        let activeApp;
        let themeVariableNames = new Set();

        function reportStatus(status, message) {
            window.parent.postMessage({ type: 'json-form-preview-status', status, message }, '*');
        }

        function showError(cause) {
            const root = document.getElementById('app');
            root.replaceChildren();
            const error = document.createElement('pre');
            error.className = 'p-3 text-red-6 bg-red-1 rounded-1 whitespace-pre-wrap';
            error.textContent = cause instanceof Error ? cause.message : String(cause);
            root.appendChild(error);
            reportStatus('error', error.textContent);
        }

        function loadScript(url) {
            return new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = url;
                script.onload = resolve;
                script.onerror = () => reject(new Error('加载失败：' + url));
                document.head.appendChild(script);
            });
        }

        async function loadWithFallback(urls) {
            let lastError;
            for (const url of urls) {
                try {
                    await loadScript(url);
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
                if (!window.Vue || !window.ElementPlus || !window.JSONForm) throw new Error('运行依赖尚未加载完成。');
                const execute = new Function('Vue', 'ElementPlus', 'JSONForm', payload.code);
                activeApp = execute(window.Vue, window.ElementPlus, window.JSONForm);
                reportStatus('ready');
            }
            catch (cause) {
                showError(cause);
            }
        }

        function applyTheme(theme) {
            const root = document.documentElement;
            root.classList.toggle('dark', Boolean(theme.dark));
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
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.prod.js',
                    'https://unpkg.com/vue@3/dist/vue.global.prod.js',
                ]);
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/element-plus/dist/index.full.min.js',
                    'https://unpkg.com/element-plus/dist/index.full.min.js',
                ]);
                await loadWithFallback([
                    'http://127.0.0.1:8000/index.umd.js',
                    'https://cdn.jsdelivr.net/npm/@xiaohaih/json-form-plus/dist/index.umd.js',
                    'https://unpkg.com/@xiaohaih/json-form-plus/dist/index.umd.js',
                ]);
                await loadWithFallback([
                    'https://cdn.jsdelivr.net/npm/@unocss/runtime',
                    'https://unpkg.com/@unocss/runtime',
                ]);
                ready = true;
                pendingPayload && run(pendingPayload);
            }
            catch (cause) {
                showError(cause);
            }
        })();
    <\/script>
</body>
</html>`;

function transformImports(code: string) {
    const globals: Record<string, string> = {
        'vue': 'Vue',
        'element-plus': 'ElementPlus',
        '@xiaohaih/json-form-plus': 'JSONForm',
    };

    // eslint-disable-next-line regexp/no-super-linear-backtracking
    return code.replace(/import\s+(.+?)\s+from\s+['"]([^'"]+)['"];?/g, (_, bindings: string, source: string) => {
        const global = globals[source];
        if (!global) throw new Error(`暂不支持导入模块：${source}`);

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
    if (!descriptor.script && !descriptor.scriptSetup) throw new Error('示例需要包含 <script> 或 <script setup>。');
    if (descriptor.script?.lang === 'ts' || descriptor.scriptSetup?.lang === 'ts') throw new Error('在线编辑器暂只支持 JavaScript SFC，请移除 lang="ts" 后再试。');

    const script = compileScript(descriptor, {
        id: 'json-form-playground',
        inlineTemplate: true,
    });
    const code = transformImports(script.content)
        .replace('export default', 'const __sfc__ =')
        .concat('\nconst app = Vue.createApp(__sfc__);\napp.use(ElementPlus);\napp.mount("#app");\nreturn app;');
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
    if (event.source !== frameRef.value?.contentWindow || !isPreviewStatusMessage(event.data)) return;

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
    frameRef.value?.contentWindow?.postMessage({
        type: 'json-form-theme',
        theme: getPreviewTheme(),
    }, '*');
}

function scheduleThemeSync() {
    if (themeSyncFrame !== undefined) cancelAnimationFrame(themeSyncFrame);
    themeSyncFrame = requestAnimationFrame(() => {
        themeSyncFrame = undefined;
        syncPreviewTheme();
    });
}

function renderPreview() {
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
    window.addEventListener('message', handlePreviewStatus);
    window.addEventListener('hashchange', revealCodeFromHash);
    themeObserver = new MutationObserver(scheduleThemeSync);
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class', 'style'],
    });
    revealCodeFromHash();
    renderPreview();
});

onBeforeUnmount(() => {
    clearTimeout(timer);
    themeObserver?.disconnect();
    themeSyncFrame !== undefined && cancelAnimationFrame(themeSyncFrame);
    window.removeEventListener('message', handlePreviewStatus);
    window.removeEventListener('hashchange', revealCodeFromHash);
});
</script>
