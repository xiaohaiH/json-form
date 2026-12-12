<template>
    <section ref="panelRef" aria-label="预览依赖版本设置" class="border border-solid border-[var(--vp-c-divider)] rounded-xl bg-[var(--vp-c-bg)] px-4 py-4 shadow-lg sm:px-5" @keydown.esc.stop="emit('close')">
        <div class="mb-2 font-medium text-[var(--vp-c-text-1)]">
            依赖版本
        </div>
        <div class="mb-4 text-xs leading-6 text-[var(--vp-c-text-2)]">
            设置按本站保存到浏览器, 同步所有示例及已打开的标签页; 会重载预览、清空演示数据
        </div>
        <form class="space-y-4" @submit.prevent="save">
            <div v-for="key in dependencyKeys" :key="key" class="grid gap-2 sm:grid-cols-[112px_minmax(0,1fr)]">
                <label :for="`${id}-${key}-mode`" class="text-sm leading-8 text-[var(--vp-c-text-1)]">
                    {{ settings.defaults[key].label }}
                </label>
                <div class="min-w-0 space-y-2">
                    <div class="relative" :data-version-select="key">
                        <button
                            :id="`${id}-${key}-mode`"
                            type="button"
                            role="combobox"
                            aria-haspopup="listbox"
                            :aria-label="`${settings.defaults[key].label} 版本选择`"
                            :aria-expanded="openKey === key"
                            :aria-controls="`${id}-${key}-options`"
                            :aria-activedescendant="openKey === key ? `${id}-${key}-${modes[activeIndex]}` : undefined"
                            :disabled="settings.saving.value"
                            class="box-border flex w-full cursor-pointer items-center justify-between gap-3 border border-solid border-[var(--vp-c-divider)] rounded-md bg-[var(--vp-c-bg-soft)] px-3 py-2 text-left text-sm text-[var(--vp-c-text-1)] transition-colors hover:border-[var(--vp-c-brand-1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--vp-c-brand-1)] disabled:cursor-wait disabled:opacity-60"
                            @click="toggleOptions(key)"
                            @keydown="handleKeys($event, key)"
                        >
                            <span>{{ modeLabel(key, draft[key].mode) }}</span>
                            <svg aria-hidden="true" viewBox="0 0 16 16" class="h-4 w-4 shrink-0 text-[var(--vp-c-text-2)] transition-transform motion-reduce:transition-none" :class="openKey === key ? 'rotate-180' : ''" fill="none" stroke="currentColor" stroke-width="1.5">
                                <path d="m4 6 4 4 4-4" />
                            </svg>
                        </button>
                        <Transition enter-active-class="transition-[opacity,transform] duration-120 motion-reduce:duration-0" enter-from-class="opacity-0 -translate-y-1" leave-active-class="pointer-events-none transition-opacity duration-100 motion-reduce:duration-0" leave-to-class="opacity-0">
                            <ul v-if="openKey === key" :id="`${id}-${key}-options`" role="listbox" :aria-label="`${settings.defaults[key].label} 版本选项`" class="absolute left-0 top-full z-30 box-border w-full !m-0 !mt-1 !list-none border border-solid border-[var(--vp-c-divider)] rounded-lg bg-[var(--vp-c-bg)] !p-1 shadow-lg" @pointerdown.prevent>
                                <li
                                    v-for="(mode, index) in modes"
                                    :id="`${id}-${key}-${mode}`"
                                    :key="mode"
                                    role="option"
                                    :aria-selected="draft[key].mode === mode"
                                    class="!m-0 flex cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-2 text-sm leading-5 transition-colors"
                                    :class="activeIndex === index || draft[key].mode === mode ? 'bg-[var(--vp-c-brand-soft)] text-[var(--vp-c-brand-1)]' : 'text-[var(--vp-c-text-1)]'"
                                    @pointermove="activeIndex = index"
                                    @click="chooseMode(key, mode)"
                                >
                                    <span>{{ modeLabel(key, mode) }}</span>
                                    <span class="w-4 shrink-0" aria-hidden="true">{{ draft[key].mode === mode ? '✓' : '' }}</span>
                                </li>
                            </ul>
                        </Transition>
                    </div>
                    <input
                        v-if="draft[key].mode === 'custom'"
                        :id="`${id}-${key}-custom`"
                        v-model="draft[key].version"
                        :aria-label="`${settings.defaults[key].label} 自定义版本`"
                        :name="`${key}-custom-version`"
                        :placeholder="`例如 ${settings.defaults[key].version} 或 latest`"
                        :disabled="settings.saving.value"
                        autocomplete="off"
                        spellcheck="false"
                        class="box-border w-full border border-solid border-[var(--vp-c-divider)] rounded-md bg-[var(--vp-c-bg-soft)] px-3 py-2 text-sm text-[var(--vp-c-text-1)] focus:outline focus:outline-2 focus:outline-[var(--vp-c-brand-1)]"
                    >
                    <div class="break-all text-xs leading-5 text-[var(--vp-c-text-2)]">
                        {{ settings.defaults[key].name }} · 当前配置 {{ settings.runtime.value[key] }}{{ key === 'form' ? settings.runtime.value.useLocalForm ? ' (本地构建)' : ' (CDN)' : '' }}
                    </div>
                </div>
            </div>
            <div class="text-xs leading-6 text-[var(--vp-c-text-2)]">
                最新版在保存时锁定当前主版本内的稳定版本; 自定义支持版本号、标签或范围
            </div>
            <div class="flex flex-wrap items-center justify-end gap-3">
                <button type="button" :disabled="settings.saving.value" class="box-border inline-flex h-9 cursor-pointer items-center justify-center border border-solid border-[var(--vp-c-divider)] rounded-md bg-[var(--vp-c-bg)] px-4 text-sm text-[var(--vp-c-text-1)] outline-none transition-[background-color,transform] duration-150 enabled:hover:bg-[var(--vp-c-bg-soft)] enabled:active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--vp-c-brand-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--vp-c-bg)] disabled:cursor-wait disabled:opacity-60 motion-reduce:transform-none motion-reduce:transition-none" @click="reset">
                    重置
                </button>
                <button type="submit" :disabled="settings.saving.value" class="box-border inline-flex h-9 cursor-pointer items-center justify-center border border-solid border-transparent rounded-md bg-[var(--vp-button-brand-bg)] px-4 text-sm text-[var(--vp-button-brand-text)] outline-none transition-[background-color,transform] duration-150 enabled:hover:bg-[var(--vp-button-brand-hover-bg)] enabled:active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--vp-c-brand-1)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--vp-c-bg)] disabled:cursor-wait disabled:opacity-60 motion-reduce:transform-none motion-reduce:transition-none">
                    {{ settings.saving.value ? '正在保存…' : '保存' }}
                </button>
            </div>
            <div v-if="error" role="alert" class="break-words text-sm leading-6 text-[var(--vp-c-danger-1)]">
                {{ error }}
            </div>
        </form>
    </section>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue';
import { dependencyKeys } from '../dependencies';
import type { DependencyKey, VersionChoice, VersionMode } from '../types';
import type { DependencySettingsProps } from './types';

const props = defineProps<DependencySettingsProps>();
const emit = defineEmits<{ close: [] }>();
const id = useId();
const panelRef = ref<HTMLElement>();
const modes: VersionMode[] = ['current', 'latest', 'custom'];
const openKey = ref<DependencyKey>();
const activeIndex = ref(0);
let blurTimer: ReturnType<typeof setTimeout> | undefined;

function modeLabel(key: DependencyKey, mode: VersionMode) {
    if (mode === 'custom') return '自定义版本';
    const dependency = props.settings.defaults[key];
    if (mode === 'latest') return `最新稳定版 (${dependency.version.split('.')[0]}.x)`;
    return `当前版本 (${dependency.version}${key === 'form' && props.settings.hasLocalForm ? ', 本地构建' : ''})`;
}

function toggleOptions(key: DependencyKey) {
    if (openKey.value === key) {
        openKey.value = undefined;
    }
    else {
        activeIndex.value = modes.indexOf(draft[key].mode);
        openKey.value = key;
    }
}

function chooseMode(key: DependencyKey, mode: VersionMode) {
    if (props.settings.saving.value) return;
    draft[key].mode = mode;
    openKey.value = undefined;
}

// 焦点始终留在组合框按钮上, 通过活动选项标识提供方向键、首尾和确认操作
function handleKeys(event: KeyboardEvent, key: DependencyKey) {
    if (event.key === 'Tab') {
        openKey.value = undefined;
        return;
    }
    if (event.key === 'Escape') {
        if (openKey.value === key) {
            event.preventDefault();
            event.stopPropagation();
            openKey.value = undefined;
        }
        return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    if (openKey.value !== key) {
        toggleOptions(key);
        if (event.key === 'Home') activeIndex.value = 0;
        if (event.key === 'End') activeIndex.value = modes.length - 1;
        return;
    }
    if (event.key === 'Enter' || event.key === ' ') chooseMode(key, modes[activeIndex.value]);
    else if (event.key === 'Home') activeIndex.value = 0;
    else if (event.key === 'End') activeIndex.value = modes.length - 1;
    else activeIndex.value = (activeIndex.value + (event.key === 'ArrowDown' ? 1 : -1) + modes.length) % modes.length;
}

// 排除自己的入口按钮, 避免捕获阶段关闭后又被按钮点击重新打开
function handleOutside(event: Event) {
    const panel = panelRef.value;
    if (!panel) return;
    const path = event.composedPath();
    if (path.some((node) => node instanceof Element && node.getAttribute('aria-controls') === panel.id)) return;
    if (!path.includes(panel)) {
        emit('close');
        return;
    }
    if (openKey.value && !path.some((node) => node instanceof Element && node.getAttribute('data-version-select') === openKey.value)) openKey.value = undefined;
}

// iframe 内的点击不会冒泡到宿主文档, 失焦后检查焦点是否进入预览
function handleWindowBlur() {
    clearTimeout(blurTimer);
    blurTimer = setTimeout(() => {
        if (document.activeElement instanceof HTMLIFrameElement) emit('close');
    }, 0);
}

onMounted(() => {
    document.addEventListener('pointerdown', handleOutside, true);
    document.addEventListener('focusin', handleOutside);
    window.addEventListener('blur', handleWindowBlur);
});
onBeforeUnmount(() => {
    clearTimeout(blurTimer);
    document.removeEventListener('pointerdown', handleOutside, true);
    document.removeEventListener('focusin', handleOutside);
    window.removeEventListener('blur', handleWindowBlur);
});

watch(props.settings.saving, () => {
    openKey.value = undefined;
});
// 草稿独立于已保存设置, 切换选项或输入版本号不会立即重载预览
const draft = reactive<Record<DependencyKey, VersionChoice>>({
    vue: { ...props.settings.active.value.choices.vue },
    ui: { ...props.settings.active.value.choices.ui },
    form: { ...props.settings.active.value.choices.form },
});
const error = ref('');

// 同步其他预览或标签页的保存结果, 清除已经失效的提示
watch(props.settings.active, (preferences) => {
    openKey.value = undefined;
    for (const key of dependencyKeys) draft[key] = { ...preferences.choices[key] };
    error.value = '';
});

async function save() {
    error.value = '';
    try {
        await props.settings.save(draft);
        // 只在保存成功后关闭, 查询或持久化失败时保留面板和错误提示
        emit('close');
    }
    catch (cause) {
        error.value = cause instanceof Error ? cause.message : String(cause);
    }
}

function reset() {
    error.value = '';
    try {
        props.settings.reset();
        emit('close');
    }
    catch (cause) {
        error.value = cause instanceof Error ? cause.message : String(cause);
    }
}
</script>
