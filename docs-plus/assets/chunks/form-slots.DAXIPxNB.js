const e=`<template>
    <HForm :config="config" :model="formData" label-width="72px" @search="search">
        <template #prepend="{ wrapper }">
            <p class="m-0 mb-4 text-[var(--vp-c-text-2)]">
                当前表单数据：{{ JSON.stringify(wrapper.getQuery()) }}
            </p>
        </template>

        <template #default="{ wrapper }">
            <ElFormItem>
                <ElButton type="primary" @click="wrapper.search()">
                    搜索
                </ElButton>
            </ElFormItem>
        </template>
    </HForm>
    <p v-if="result" class="mt-4 p-3 border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-brand-1)] rounded-2">
        {{ result }}
    </p>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { ElButton, ElFormItem } from 'element-plus';
import { reactive, ref } from 'vue';

const formData = reactive({ keyword: '' });
const result = ref('');
const config = defineOption([
    {
        field: 'keyword',
        t: 'input',
        label: '关键词',
        placeholder: '请输入关键词',
    },
]);

function search(query) {
    result.value = \`已搜索：\${JSON.stringify(query)}\`;
}
<\/script>
`;export{e as F};
