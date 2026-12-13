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
            query: { day: '', time: '', color: '#409eff' },
            config: defineOption([
                { field: 'day', t: 'date-picker', label: '日期', placeholder: '请选择日期', type: 'date', valueFormat: 'yyyy-MM-dd', format: 'yyyy-MM-dd' },
                { field: 'time', t: 'time-picker', label: '时间', placeholder: '请选择时间', valueFormat: 'HH:mm:ss', format: 'HH:mm:ss' },
                { field: 'color', t: 'color-picker', label: '颜色', initialValue: '#409eff', showAlpha: true },
            ]),
        };
    },
};
<\/script>
`;export{e as T};
