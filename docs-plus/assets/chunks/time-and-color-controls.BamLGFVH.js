const e=`<template>
    <HForm :config="config" :model="formData" label-width="88px" />
    <pre class="mt-4 p-3 overflow-auto border border-[var(--vp-c-divider)] bg-[var(--vp-c-bg-soft)] text-[var(--vp-c-text-1)] rounded-2">{{ JSON.stringify(formData, null, 2) }}</pre>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { ElTag } from 'element-plus';
import { computed, h, reactive } from 'vue';

const formData = reactive({ date: '2026-07-16', time: '09:30:00', appointment: '10:00', color: '#409EFF', tagName: '重要客户' });
const tagColor = computed(() => formData.color || '#409EFF');
const tagTextClass = computed(() => {
    const hex = tagColor.value.slice(1);
    const [red, green, blue] = [0, 2, 4].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
    const brightness = ((red * 299) + (green * 587) + (blue * 114)) / 1000;
    return brightness >= 128 ? 'text-black!' : 'text-white!';
});
const config = defineOption([
    { field: 'date', t: 'date-picker', label: '日期' },
    { field: 'time', t: 'time-picker', label: '时间' },
    { field: 'appointment', t: 'time-select', label: '预约时间', start: '09:00', end: '18:00', step: '00:30' },
    { field: 'color', t: 'color-picker', label: '标签颜色' },
    { field: 'tagName', t: 'input', label: '标签名称', placeholder: '请输入标签名称', clearable: true },
    {
        field: 'tagPreview',
        t: 'custom-render',
        label: '标签预览',
        render: () => () => h(ElTag, {
            color: tagColor.value,
            effect: 'dark',
            class: tagTextClass.value,
        }, () => formData.tagName || '未命名标签'),
    },
]);
<\/script>
`;export{e as T};
