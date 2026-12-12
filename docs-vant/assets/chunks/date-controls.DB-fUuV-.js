const e=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm :model="model" :config="config" />
        </VanCellGroup>
        <details open class="overflow-hidden rounded-xl border border-solid border-[var(--van-border-color)] bg-[var(--van-background-2)]">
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

const model = reactive({ date: '2026-06-15', time: '09:30', appointment: '2026-06-15 09:30' });
const config = defineOption([
    { field: 'date', t: 'date-picker', label: '日期', placeholder: '请选择日期', datePickerProps: { minDate: new Date(2025, 0, 1), maxDate: new Date(2030, 11, 31) } },
    { field: 'time', t: 'time-picker', label: '时间', placeholder: '请选择时间', timePickerProps: { columnsType: ['hour', 'minute'] } },
    {
        field: 'appointment',
        t: 'date-time-picker-group',
        label: '预约时间',
        placeholder: '请选择日期和时间',
        pickerGroupProps: { title: '预约时间', tabs: ['日期', '时间'] },
        datePickerProps: { minDate: new Date(2025, 0, 1), maxDate: new Date(2030, 11, 31) },
        timePickerProps: { columnsType: ['hour', 'minute'] },
    },
]);
<\/script>
`;export{e as S};
