const n=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm :model="model" :config="config">
                <p class="m-0 px-4 pb-4 pt-2 text-xs leading-6 text-[var(--van-text-color-2)]">
                    点击字段打开数字键盘
                </p>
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
import { CellGroup as VanCellGroup } from 'vant';
import { reactive } from 'vue';

const model = reactive({ amount: '', password: '' });
const config = defineOption([
    { field: 'amount', t: 'number-keyboard', label: '金额', placeholder: '点击输入金额', numberKeyboardProps: { teleport: 'body', theme: 'custom', extraKey: '.', closeButtonText: '完成', maxlength: 8 } },
    {
        field: 'password',
        t: 'password-input',
        label: '演示密码',
        labelAlign: 'top',
        class: 'demo-password',
        passwordInputProps: { length: 6, gutter: 8 },
        numberKeyboardProps: { teleport: 'body', maxlength: 6 },
    },
]);
<\/script>

<style>
.demo-password {
    --van-password-input-margin: 0;
    --van-password-input-height: 40px;
    --van-password-input-background: var(--van-background);
}

.demo-password .van-field__label {
    margin-bottom: 10px;
}

.demo-password .van-password-input__item {
    border-radius: 6px;
    box-shadow: inset 0 0 0 1px var(--van-border-color);
}
</style>
`;export{n as S};
