const n=`<template>
    <HForm :config="config" :model="formData" label-width="72px" />
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{ JSON.stringify(formData, null, 2) }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const formData = reactive({ name: '' });
const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
    },
]);
<\/script>
`;export{n as B};
