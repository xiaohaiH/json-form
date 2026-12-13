const e=`<template>
    <div>
        <HForm :model="query" :config="config" label-width="100px" />
        <pre>{{ query }}</pre>
    </div>
</template>

<script>
import { defineOption, HForm } from '@xiaohaih/json-form-el';

export default {
    components: { HForm },
    data() {
        const options = [{ label: '普通', value: 'normal' }, { label: '优先', value: 'priority' }];
        return {
            query: { agree: false, channels: [], category: '', priority: '', enabled: false, score: 0, progress: 0 },
            config: defineOption([
                { field: 'agree', t: 'checkbox', label: '同意协议', contentProps: { label: '我已阅读并同意' } },
                { field: 'channels', t: 'checkbox-group', label: '通知渠道', options: [{ label: '站内信', value: 'inbox' }, { label: '短信', value: 'sms' }], initialValue: [] },
                { field: 'category', t: 'radio', label: '单项选择', contentProps: { label: 'general' }, itemSlots: { default: { render: (h) => h('span', '普通类别') } } },
                { field: 'priority', t: 'radio-group', label: '优先级', options, cancelable: true },
                { field: 'enabled', t: 'switch', label: '是否启用' },
                { field: 'score', t: 'rate', label: '评分', initialValue: 0 },
                { field: 'progress', t: 'slider', label: '进度', initialValue: 0, min: 0, max: 100, showInput: true },
            ]),
        };
    },
};
<\/script>
`;export{e as C};
