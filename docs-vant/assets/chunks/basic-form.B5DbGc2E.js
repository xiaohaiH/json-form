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

const model = reactive({ name: '' });
const config = defineOption([
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', debounceTime: 0 },
]);
<\/script>
`;export{e as S};
