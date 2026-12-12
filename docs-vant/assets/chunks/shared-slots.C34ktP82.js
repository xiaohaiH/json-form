const n=`<template>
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
import { Button as VanButton, CellGroup as VanCellGroup } from 'vant';
import { h, reactive } from 'vue';

const model = reactive({ code: '', amount: 0 });
const config = defineOption([
    {
        field: 'code',
        t: 'input',
        label: '验证码',
        labelWidth: '56px',
        placeholder: '请输入验证码',
        debounceTime: 0,
        slots: {
            button: ({ plain }) => h(VanButton, { nativeType: 'button', size: 'small', type: 'primary', style: { height: '28px', padding: '0 12px' }, onClick: () => plain.change(Math.random().toString().slice(-6)) }, () => '填入'),
        },
    },
    {
        field: 'amount',
        t: 'stepper',
        label: '数量',
        labelWidth: '56px',
        initialValue: 1,
        stepperProps: { min: 1, max: 10 },
        stepperSlots: { plus: () => h('span', '加') },
    },
]);
<\/script>
`;export{n as S};
