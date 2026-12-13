const e=`<template>
    <div @submit.prevent>
        <HForm ref="form" :model="query" :config="config" label-width="90px">
            <ElFormItem>
                <ElButton type="primary" @click="submit">
                    提交
                </ElButton>
                <ElButton @click="reset">
                    重置
                </ElButton>
            </ElFormItem>
        </HForm>
        <p role="status">
            {{ message }}
        </p>
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';
import { Button as ElButton, FormItem as ElFormItem } from 'element-ui';

export default {
    components: { ElButton, ElFormItem, HForm },
    data() {
        return {
            query: { name: '', department: '', remark: '' },
            message: '',
            config: defineOption([
                { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', rules: [{ required: true, message: '请填写姓名', trigger: 'blur' }] },
                { field: 'department', t: 'select', label: '部门', placeholder: '请选择部门', options: [{ label: '研发部', value: 'dev' }, { label: '运营部', value: 'ops' }], rules: [{ required: true, message: '请选择部门', trigger: 'change' }] },
                { field: 'remark', t: 'input', label: '备注', type: 'textarea', placeholder: '请输入备注' },
            ]),
        };
    },
    methods: {
        async submit() {
            try {
                await this.$refs.form.validate();
                this.message = '校验通过, 仅展示数据, 不发送请求';
            }
            catch {
                this.message = '请修正表单中的错误';
            }
        },
        reset() {
            this.$refs.form.reset();
            this.$nextTick(() => this.$refs.form.clearValidate());
            this.message = '';
        },
    },
};
<\/script>
`;export{e as Q};
