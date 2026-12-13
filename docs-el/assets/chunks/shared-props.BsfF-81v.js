const e=`<template>
    <div @submit.prevent>
        <HForm :model="query" :config="config" label-width="90px" />
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';

export default {
    components: { HForm },
    data() {
        return { query: { name: '', department: '', remark: '' } };
    },
    computed: {
        config() {
            return defineOption([
                { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', defaultValue: '新用户' },
                { field: 'department', t: 'select', label: '部门', placeholder: this.query.name ? '请选择部门' : '请先填写姓名', disabled: !this.query.name, options: [{ label: '研发部', value: 'dev' }, { label: '运营部', value: 'ops' }] },
                { field: 'remark', t: 'input', label: '备注', placeholder: '请输入研发说明', hide: this.query.department !== 'dev', type: 'textarea' },
            ]);
        },
    },
};
<\/script>
`;export{e as S};
