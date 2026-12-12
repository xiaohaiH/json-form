const e=`<template>
    <HForm :config="config" :model="formData" label-width="76px" />
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{ JSON.stringify(formData, null, 2) }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const formData = reactive({ name: '', amount: 1, tags: ['Vue'], message: '' });
const config = defineOption([
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' },
    { field: 'amount', t: 'input-number', label: '数量', min: 1 },
    { field: 'tags', t: 'input-tag', label: '标签' },
    {
        field: 'message',
        t: 'mention',
        label: '消息',
        placeholder: '输入 @ 提及成员',
        options: [{ label: '小海', value: '小海' }, { label: '小明', value: '小明' }],
    },
]);
<\/script>
`;export{e as F};
