const e=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm ref="formRef" :model="model" :config="config">
                <div class="flex flex-wrap gap-3 px-4 py-4">
                    <VanButton round native-type="button" size="small" @click="formRef?.reset()">
                        恢复初始值
                    </VanButton>
                </div>
            </HForm>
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
import { reactive, ref } from 'vue';

const formRef = ref();
const model = reactive({ name: undefined, expanded: false, note: '' });
const config = defineOption(({ query }) => [
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', initialValue: '张三', debounceTime: 0 },
    { field: 'expanded', t: 'switch', label: '显示备注', initialValue: false },
    { field: 'note', t: 'input', label: '备注', placeholder: '请输入备注', initialValue: '', hide: !query.expanded, debounceTime: 0 },
]);
<\/script>
`;export{e as S};
