<template>
    <div ref="editorRef" class="sfc-code-editor h-105 overflow-hidden bg-[var(--vp-code-block-bg)]" />
</template>

<script setup lang="ts">
import { completeAnyWord, completeFromList } from '@codemirror/autocomplete';
import type { Completion } from '@codemirror/autocomplete';
import { indentWithTab } from '@codemirror/commands';
import { vue, vueLanguage } from '@codemirror/lang-vue';
import { Compartment, EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView, keymap } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';

interface Props {
    modelValue: string;
}

const props = defineProps<Props>();
const emit = defineEmits<{
    'update:modelValue': [value: string];
}>();

const editorRef = ref<HTMLElement>();
const theme = new Compartment();
let editor: EditorView | undefined;
let observer: MutationObserver | undefined;
let isUpdatingFromOutside = false;

const completions: readonly Completion[] = [
    { label: 'computed', type: 'function', detail: 'vue' },
    { label: 'defineEmits', type: 'function', detail: 'vue' },
    { label: 'defineOption', type: 'function', detail: '@xiaohaih/json-form-plus' },
    { label: 'defineProps', type: 'function', detail: 'vue' },
    { label: 'ElButton', type: 'class', detail: 'element-plus' },
    { label: 'ElForm', type: 'class', detail: 'element-plus' },
    { label: 'ElFormItem', type: 'class', detail: 'element-plus' },
    { label: 'ElInput', type: 'class', detail: 'element-plus' },
    { label: 'ElInputNumber', type: 'class', detail: 'element-plus' },
    { label: 'ElOption', type: 'class', detail: 'element-plus' },
    { label: 'ElSelect', type: 'class', detail: 'element-plus' },
    { label: 'HForm', type: 'class', detail: '@xiaohaih/json-form-plus' },
    { label: 'onMounted', type: 'function', detail: 'vue' },
    { label: 'reactive', type: 'function', detail: 'vue' },
    { label: 'ref', type: 'function', detail: 'vue' },
    { label: 'v-for', type: 'keyword', detail: 'Vue directive' },
    { label: 'v-if', type: 'keyword', detail: 'Vue directive' },
    { label: 'v-model', type: 'keyword', detail: 'Vue directive' },
    { label: 'watch', type: 'function', detail: 'vue' },
];

const completionSource = completeFromList(completions);
const completionData = vueLanguage.data.of({
    autocomplete: [completionSource, completeAnyWord],
});

function isDarkTheme() {
    return document.documentElement.classList.contains('dark');
}

function updateTheme() {
    editor?.dispatch({
        effects: theme.reconfigure(isDarkTheme() ? oneDark : []),
    });
}

onMounted(() => {
    if (!editorRef.value) return;

    editor = new EditorView({
        state: EditorState.create({
            doc: props.modelValue,
            extensions: [
                basicSetup,
                vue(),
                completionData,
                theme.of(isDarkTheme() ? oneDark : []),
                keymap.of([indentWithTab]),
                EditorView.updateListener.of((update) => {
                    if (update.docChanged && !isUpdatingFromOutside) {
                        emit('update:modelValue', update.state.doc.toString());
                    }
                }),
            ],
        }),
        parent: editorRef.value,
    });

    observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
    });
});

watch(() => props.modelValue, (value) => {
    if (!editor || value === editor.state.doc.toString()) return;

    isUpdatingFromOutside = true;
    editor.dispatch({
        changes: {
            from: 0,
            to: editor.state.doc.length,
            insert: value,
        },
    });
    isUpdatingFromOutside = false;
});

onBeforeUnmount(() => {
    observer?.disconnect();
    editor?.destroy();
});
</script>

<style>
.sfc-code-editor .cm-editor {
    height: 100%;
    color: var(--vp-code-color);
    font-family: var(--vp-font-family-mono);
    font-size: 13px;
    line-height: 1.5rem;
}

.sfc-code-editor .cm-scroller {
    overflow: auto;
}

.sfc-code-editor .cm-focused {
    outline: none;
}

.sfc-code-editor .cm-gutters {
    border-right: 1px solid var(--vp-c-divider);
    background: color-mix(in srgb, var(--vp-code-block-bg) 88%, var(--vp-c-bg));
}

.sfc-code-editor .cm-activeLineGutter {
    background: color-mix(in srgb, var(--vp-c-bg-soft) 70%, transparent);
}
</style>
