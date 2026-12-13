const n=`<template>
    <div @submit.prevent>
        <HForm ref="form" :model="query" :config="config" label-width="90px">
            <template #prepend>
                <p>前置插槽: 请填写查询条件</p>
            </template>
            <ElFormItem>
                <ElButton type="primary" @click="search">
                    查询
                </ElButton>
                <ElButton @click="reset">
                    重置
                </ElButton>
            </ElFormItem>
        </HForm>
        <p role="status">
            {{ message }}
        </p>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';
import { Button as ElButton, FormItem as ElFormItem } from 'element-ui';

export default {
    components: { ElButton, ElFormItem, HForm },
    data() {
        return {
            query: { keyword: '' },
            message: '',
            config: defineOption([{ field: 'keyword', t: 'input', label: '关键字', placeholder: '请输入关键字' }]),
        };
    },
    methods: {
        async search() {
            await this.$refs.form.validate();
            this.message = \`查询条件: \${this.query.keyword || '不限'}\`;
        },
        reset() {
            this.$refs.form.reset();
            this.message = '';
        },
    },
};
<\/script>
`;export{n as F};
