const n=`<template>
    <HForm :config="config" :model="formData" label-width="76px" />
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{ JSON.stringify(formData, null, 2) }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const formData = reactive({ recipient: '', code: '' });
const recipients = [
    { value: 'Ada Lovelace' },
    { value: 'Grace Hopper' },
    { value: 'Linus Torvalds' },
];

const config = defineOption([
    {
        field: 'recipient',
        t: 'autocomplete',
        label: '收件人',
        placeholder: '输入姓名获取建议',
        options: recipients,
    },
    {
        field: 'code',
        t: 'input-otp',
        label: '验证码',
        length: 6,
        valueTrigger: 'finish',
    },
]);
<\/script>
`;export{n as I};
