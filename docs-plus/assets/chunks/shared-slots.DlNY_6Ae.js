const n=`<template>
    <HForm :config="config" :model="formData" label-width="72px" />
    <p class="mt-4 p-3 border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-brand-1)] rounded-2">
        当前价格：{{ formData.price || "未填写" }}
    </p>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const formData = reactive({ price: '' });
const config = defineOption([
    {
        field: 'price',
        t: 'input',
        label: '价格',
        placeholder: '请输入价格',
        contentProps: { class: 'mx-4px', style: '--el-input-width: 200px' },
        slots: {
            before: '￥',
            after: '元',
        },
    },
]);
<\/script>
`;export{n as S};
