const e=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm :model="model" :config="config" />
        </VanCellGroup>
        <details class="overflow-hidden rounded-xl border border-solid border-[var(--van-border-color)] bg-[var(--van-background-2)]">
            <summary class="cursor-pointer px-4 py-3 text-sm text-[var(--van-text-color-2)]">
                查看表单数据
            </summary>
            <pre class="m-0 overflow-auto border-0 border-t border-solid border-[var(--van-border-color)] px-4 py-3 text-xs leading-6">{{ JSON.stringify(model, null, 2) }}</pre>
        </details>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { CellGroup as VanCellGroup } from 'vant';
import { reactive } from 'vue';

const model = reactive({ agree: false, tags: [], delivery: 'express', enabled: true, count: 1, rating: 3, progress: 30 });
const config = defineOption([
    { field: 'agree', t: 'checkbox', label: '同意协议' },
    { field: 'tags', t: 'checkbox-group', label: '兴趣', options: [{ label: '阅读', value: 'reading' }, { label: '运动', value: 'sports' }], checkboxGroupProps: { direction: 'horizontal' } },
    { field: 'delivery', t: 'radio-group', label: '配送', options: [{ label: '快递', value: 'express' }, { label: '自提', value: 'pickup' }], radioGroupProps: { direction: 'horizontal' } },
    { field: 'enabled', t: 'switch', label: '接收通知' },
    { field: 'count', t: 'stepper', label: '数量', stepperProps: { min: 1, max: 10 } },
    { field: 'rating', t: 'rate', label: '评分', rateProps: { count: 5, allowHalf: true } },
    { field: 'progress', t: 'slider', label: '进度', sliderProps: { min: 0, max: 100, step: 10 } },
]);
<\/script>
`;export{e as S};
