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
            query: { title: '', quantity: 1, remark: '' },
            config: defineOption([
                { field: 'title', t: 'input', label: '名称', placeholder: '请输入名称', maxlength: 30, showWordLimit: true, clearable: true },
                { field: 'quantity', t: 'input-number', label: '数量', placeholder: '请输入数量', min: 1, max: 99, step: 1, initialValue: 1 },
                { field: 'remark', t: 'input', label: '说明', type: 'textarea', placeholder: '请输入说明', autosize: { minRows: 2, maxRows: 4 } },
            ]),
        };
    },
};
<\/script>
`;export{e as F};
