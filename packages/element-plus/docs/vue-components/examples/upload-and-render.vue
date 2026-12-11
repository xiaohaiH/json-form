<template>
    <HForm :config="config" :model="formData" label-width="76px" />
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{ JSON.stringify(formData, null, 2) }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { h, reactive } from 'vue';

const formData = reactive({ files: [], notice: '可由自定义渲染更新' });
const config = defineOption([
    { field: 'files', t: 'upload', label: '附件', action: '#', autoUpload: false, buttonText: '选择文件' },
    {
        field: 'notice',
        t: 'custom-render',
        label: '提示',
        render: ({ plain }) => () => h('button', { type: 'button', onClick: () => plain.change('已更新') }, plain.checked.value || '点击更新'),
    },
]);
</script>
