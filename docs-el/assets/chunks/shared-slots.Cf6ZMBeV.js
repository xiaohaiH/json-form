const n=`<template>
    <div>
        <HForm :model="query" :config="config" label-width="100px" />
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';
import { Input as ElInput } from 'element-ui';

const ManualInput = {
    props: ['props', 'plain'],
    render(h) {
        return h(ElInput, {
            props: { value: this.plain.checked.value, placeholder: this.props.placeholder },
            on: { input: (value) => this.plain.change(value) },
        });
    },
};

export default {
    components: { HForm },
    data() {
        return {
            query: { amount: '', code: '' },
            config: defineOption([
                {
                    field: 'amount',
                    t: 'input',
                    label: '预算',
                    placeholder: '请输入预算',
                    itemSlots: { append: { render: (h) => h('span', '元') } },
                    slots: { postfix: { render: (h) => h('small', '透传插槽使用 itemSlots, 字段附加内容使用 slots') } },
                },
                { field: 'code', t: 'input', label: '自定义输入', placeholder: '请输入编号', slots: { default: ManualInput } },
            ]),
        };
    },
};
<\/script>
`;export{n as S};
