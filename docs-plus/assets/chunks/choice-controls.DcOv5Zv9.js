const e=`<template>
    <HForm :config="config" :model="formData" label-width="88px" />
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{ JSON.stringify(formData, null, 2) }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const formData = reactive({ agreed: false, choice: '', skills: [], role: 'editor', mode: 'list', enabled: true, score: 3, range: [20, 60] });
const config = defineOption([
    { field: 'agreed', t: 'checkbox', label: '同意协议', contentProps: { label: '我已阅读协议' } },
    { field: 'choice', t: 'radio', label: '单项确认', value: 'confirmed', cancelable: true, contentProps: { label: '确认' } },
    {
        field: 'skills',
        t: 'checkbox-group',
        label: '技能',
        options: [{ label: 'Vue', value: 'vue' }, { label: 'TypeScript', value: 'ts' }],
    },
    {
        field: 'role',
        t: 'radio-group',
        label: '角色',
        options: [{ label: '访客', value: 'guest' }, { label: '编辑', value: 'editor' }],
    },
    { field: 'mode', t: 'segmented', label: '展示方式', options: ['列表', '卡片'] },
    { field: 'enabled', t: 'switch', label: '启用通知' },
    { field: 'score', t: 'rate', label: '满意度' },
    { field: 'range', t: 'slider', label: '价格区间', range: true },
]);
<\/script>
`;export{e as C};
