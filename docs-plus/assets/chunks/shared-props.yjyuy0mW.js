const n=`<template>
    <HForm :config="config" :model="formData" label-width="72px" />
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{
        JSON.stringify(formData, null, 2)
    }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const formData = reactive({});
const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        defaultValue: '访客',
        placeholder: '请输入姓名',
    },
    {
        field: 'role',
        t: 'select',
        label: '角色',
        initialValue: 'member',
        options: [
            { label: '普通成员', value: 'member' },
            { label: '管理员', value: 'admin' },
        ],
    },
]);
<\/script>
`;export{n as S};
