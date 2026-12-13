const e=`<template>
    <div>
        <HForm :model="query" :config="config" label-width="90px" />
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';

export default {
    components: { HForm },
    data() {
        return {
            query: { department: '', region: [] },
            config: defineOption([
                { field: 'department', t: 'select', label: '部门', placeholder: '请选择部门', options: [{ label: '研发部', value: 'dev' }, { label: '运营部', value: 'ops' }] },
                { field: 'region', t: 'cascader', label: '地区', placeholder: '请选择地区', options: [{ label: '浙江省', value: 'zhejiang', children: [{ label: '杭州市', value: 'hangzhou' }, { label: '宁波市', value: 'ningbo' }] }], initialValue: [] },
            ]),
        };
    },
};
<\/script>
`;export{e as S};
