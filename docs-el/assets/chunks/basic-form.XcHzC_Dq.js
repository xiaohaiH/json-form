const n=`<template>
    <div>
        <HForm :model="query" :config="config" label-width="80px" />
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';

export default {
    components: { HForm },
    data() {
        return {
            query: { name: '' },
            config: defineOption([
                { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' },
            ]),
        };
    },
};
<\/script>
`;export{n as B};
