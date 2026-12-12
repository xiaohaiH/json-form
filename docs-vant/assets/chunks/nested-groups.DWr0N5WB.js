const e=`<template>
    <div class="space-y-4">
        <VanCellGroup inset>
            <HForm ref="formRef" :model="model" :config="config" @submit="result = '校验通过'">
                <div class="flex flex-wrap gap-3 px-4 py-4">
                    <VanButton round native-type="submit" type="primary" size="small">
                        提交
                    </VanButton>
                    <VanButton round native-type="button" size="small" @click="formRef?.reset(); result = ''">
                        重置
                    </VanButton>
                </div>
            </HForm>
        </VanCellGroup>
        <p v-if="result" role="status" class="m-0 px-1 text-sm text-[var(--van-primary-color)]">
            {{ result }}
        </p>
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
import { Button as VanButton, CellGroup as VanCellGroup } from 'vant';
import { h, reactive, ref } from 'vue';

const formRef = ref();
const result = ref('');
let nextId = 1;
const createItem = () => ({ id: \`item-\${nextId++}\`, name: '', quantity: 1 });
const model = reactive({ receiver: '', items: [createItem()] });
const config = defineOption([
    {
        t: 'cell-group',
        title: '收件信息',
        config: [{ field: 'receiver', t: 'input', label: '收件人', placeholder: '请输入姓名', debounceTime: 0, rules: [{ required: true, message: '请输入收件人' }] }],
    },
    {
        t: 'group',
        tag: 'section',
        class: 'mt-3',
        config: [
            {
                field: 'items',
                t: 'dynamic-group',
                uniqueKey: 'id',
                contentProps: { class: 'mx-4 mb-3 overflow-hidden rounded-xl border border-solid border-[var(--van-border-color)]' },
                config: [
                    { field: 'name', t: 'input', label: '商品名称', placeholder: '请输入商品名', debounceTime: 0, rules: [{ required: true, message: '请输入商品名' }] },
                    { field: 'quantity', t: 'stepper', label: '数量', stepperProps: { min: 1, max: 99 } },
                ],
                itemSlots: {
                    prepend: ({ checked, index }) => h('div', { class: 'flex items-center justify-between px-4 py-2' }, [
                        h('span', { class: 'text-sm font-medium text-[var(--van-text-color-2)]' }, \`商品 \${index + 1}\`),
                        h(VanButton, { 'nativeType': 'button', 'size': 'small', 'type': 'danger', 'plain': true, 'icon': 'delete-o', 'aria-label': \`删除商品 \${index + 1}\`, 'style': { height: '28px', padding: '0 4px', border: 'none', background: 'transparent' }, 'onClick': () => checked.splice(index, 1) }, () => '删除'),
                    ]),
                },
                slots: {
                    append: ({ plain }) => h('div', { class: 'px-4 pb-1' }, [
                        h(VanButton, { nativeType: 'button', block: true, size: 'small', type: 'primary', plain: true, icon: 'plus', style: { height: '36px', borderStyle: 'dashed', borderColor: 'var(--van-border-color)', background: 'transparent' }, onClick: () => plain.change([...(plain.checked.value || []), createItem()]) }, () => '添加商品'),
                    ]),
                },
            },
        ],
    },
]);
<\/script>
`;export{e as S};
