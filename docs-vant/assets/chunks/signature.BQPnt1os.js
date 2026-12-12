const n=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm ref="formRef" :model="model" :config="config">
                <div class="flex flex-wrap gap-3 px-4 py-4">
                    <VanButton round native-type="button" size="small" @click="formRef?.reset()">
                        重置签名
                    </VanButton>
                </div>
            </HForm>
        </VanCellGroup>
        <p role="status" class="m-0 px-1 text-xs leading-6 text-[var(--van-text-color-2)]">
            {{ model.signature ? '已生成签名图片' : '请在画布上签名' }}
        </p>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { Button as VanButton, CellGroup as VanCellGroup } from 'vant';
import { reactive, ref } from 'vue';

const formRef = ref();
const model = reactive({ signature: '' });
const config = defineOption([
    {
        field: 'signature',
        t: 'signature',
        label: '签名',
        initialValue: '',
        signatureProps: { penColor: '#1989fa' },
        valueFormat: ({ image }) => image,
        format: (value) => typeof value === 'string' ? value : '',
    },
]);
<\/script>
`;export{n as S};
