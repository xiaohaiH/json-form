const n=`<template>
    <HForm ref="formRef" :config="config" :model="formData" label-width="72px">
        <ElFormItem>
            <ElButton type="primary" @click="submit">
                提交
            </ElButton>
            <ElButton @click="reset">
                重置
            </ElButton>
        </ElFormItem>
    </HForm>
    <p v-if="result" class="mt-4 p-3 border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-brand-1)] rounded-2">
        {{ result }}
    </p>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { ElButton, ElFormItem } from 'element-plus';
import { reactive, ref } from 'vue';

const formRef = ref();
const formData = reactive({ name: '', age: '', status: 'enabled' });
const result = ref('');
const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
        rules: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
    },
    {
        field: 'age',
        t: 'input',
        label: '年龄',
        placeholder: '请输入年龄',
        rules: [{ required: true, message: '请输入年龄', trigger: 'blur' }],
    },
    {
        field: 'status',
        t: 'select',
        label: '状态',
        options: [
            { label: '启用', value: 'enabled' },
            { label: '停用', value: 'disabled' },
        ],
    },
]);

async function submit() {
    try {
        await formRef.value.validate();
        result.value = \`提交的数据：\${JSON.stringify(formData)}\`;
    }
    catch {
        result.value = '请先填写必填项。';
    }
}

function reset() {
    formRef.value.reset();
    result.value = '';
}
<\/script>
`;export{n as Q};
