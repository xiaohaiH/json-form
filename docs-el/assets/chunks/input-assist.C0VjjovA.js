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
            query: { receiver: '' },
            config: defineOption([
                { field: 'receiver', t: 'autocomplete', label: '收件人', placeholder: '请输入姓名筛选', triggerOnFocus: false, debounce: 0, options: [{ value: '张三' }, { value: '李四' }, { value: '王五' }] },
            ]),
        };
    },
};
<\/script>
`;export{e as I};
