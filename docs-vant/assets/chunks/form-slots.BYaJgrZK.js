const e=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm ref="formRef" :model="model" :config="config" @submit="result = '提交成功'">
                <template #prepend>
                    <div class="border-0 border-b border-solid border-[var(--van-border-color)] px-4 py-4">
                        <p class="m-0 text-sm font-medium">
                            查询条件
                        </p>
                        <p class="m-0 mt-1 text-xs text-[var(--van-text-color-2)]">
                            填写姓名后提交, 或重置后重新填写
                        </p>
                    </div>
                </template>
                <template #default="{ wrapper }">
                    <div class="flex flex-wrap items-center gap-3 px-4 py-4">
                        <VanButton round size="small" type="primary" native-type="submit">
                            提交
                        </VanButton>
                        <VanButton round size="small" native-type="button" @click="formRef?.reset(); result = ''">
                            重置
                        </VanButton>
                        <span class="ml-auto text-xs text-[var(--van-text-color-2)]">已填 {{ Object.values(wrapper.getQuery()).filter(value => value !== undefined && value !== null && value !== '').length }} 项</span>
                    </div>
                </template>
            </HForm>
        </VanCellGroup>
        <p v-if="result" role="status" class="m-0 px-1 text-sm text-[var(--van-primary-color)]">
            {{ result }}
        </p>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-vant';
import { Button as VanButton, CellGroup as VanCellGroup } from 'vant';
import { reactive, ref } from 'vue';

const formRef = ref();
const result = ref('');
const model = reactive({ name: '' });
const config = defineOption([
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', debounceTime: 0, rules: [{ required: true, message: '请输入姓名' }] },
]);
<\/script>
`;export{e as S};
