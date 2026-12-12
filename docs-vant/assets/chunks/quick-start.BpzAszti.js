const n=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm ref="formRef" :model="model" :config="config" @submit="submitted">
                <div class="flex flex-wrap gap-3 px-4 py-4">
                    <VanButton round native-type="submit" type="primary" size="small">
                        提交
                    </VanButton>
                    <VanButton round native-type="button" size="small" @click="reset">
                        重置
                    </VanButton>
                </div>
            </HForm>
        </VanCellGroup>
        <p v-if="result" role="status" class="m-0 px-1 text-sm text-[var(--van-primary-color)]">
            {{ result }}
        </p>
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
const result = ref('');
const model = reactive({ name: '', email: '' });
const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
        debounceTime: 0,
        rules: [{ required: true, message: '请输入姓名' }],
    },
    {
        field: 'email',
        t: 'input',
        type: 'email',
        label: '邮箱',
        placeholder: '请输入邮箱(选填)',
        debounceTime: 0,
        rules: [{ pattern: /^[^\\s@]+@[^\\s@][^\\s.@]*\\.[^\\s@]+$/, message: '请输入有效邮箱地址', validateEmpty: false }],
    },
]);

function submitted() {
    result.value = '校验通过';
}
function reset() {
    formRef.value?.reset();
    result.value = '已重置';
}
<\/script>
`;export{n as S};
