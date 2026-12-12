const o=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <VanRadioGroup v-model="model.selected">
                <HForm :model="model" :config="config" />
            </VanRadioGroup>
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
import { CellGroup as VanCellGroup, RadioGroup as VanRadioGroup } from 'vant';
import { h, reactive } from 'vue';

const model = reactive({ selected: '' });
const config = defineOption([
    { field: 'selected', t: 'radio', label: '单个单选项', radioSlots: { default: () => h('span', '选择此项') } },
]);
<\/script>
`;export{o as S};
