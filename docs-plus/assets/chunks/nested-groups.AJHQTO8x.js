const n=`<template>
    <div class="space-y-4">
        <HForm ref="formRef" :config="config" :model="formData" label-position="right" label-width="88px" class="space-y-4" @submit.prevent="submit">
            <ElFormItem class="flex flex-wrap items-center gap-3">
                <ElButton :disabled="validating" @click="reset">
                    重置
                </ElButton>
                <ElButton type="primary" :loading="validating" @click="submit">
                    提交
                </ElButton>
            </ElFormItem>
        </HForm>
        <details class="rounded-2 bg-[var(--vp-c-bg-soft)] px-3 py-2">
            <summary class="cursor-pointer text-sm text-[var(--vp-c-text-2)]">
                查看表单数据
            </summary>
            <pre class="m-0 mt-3 overflow-auto text-sm leading-6 text-[var(--vp-c-text-1)]">{{ JSON.stringify(formData, null, 2) }}</pre>
        </details>
    </div>
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { ElButton, ElFormItem, ElLink, ElMessage } from 'element-plus';
import { h, reactive, ref } from 'vue';

const formRef = ref();
const validating = ref(false);

let itemId = 0;
function createItem() {
    return { id: \`item-\${++itemId}\`, name: '', quantity: 1 };
}

const formData = reactive({
    orderNo: 'SO-001',
    customer: '',
    items: [createItem()],
});

const config = defineOption([
    {
        field: 'order-section',
        t: 'group',
        tag: 'section',
        class: 'grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2',
        slots: {
            prepend: () => h('h3', { class: 'col-span-full m-0 text-base font-semibold text-[var(--vp-c-text-1)]' }, '订单信息'),
        },
        config: [
            {
                field: 'orderNo',
                t: 'input',
                initialValue: 'SO-001',
                label: '订单编号',
                placeholder: '请输入订单编号',
                class: 'mb-0! min-w-0',
                rules: [{ required: true, whitespace: true, message: '请输入订单编号', trigger: 'blur' }],
            },
            {
                field: 'customer',
                t: 'input',
                initialValue: '',
                label: '客户名称',
                placeholder: '请输入客户名称',
                class: 'mb-0! min-w-0',
                rules: [{ required: true, whitespace: true, message: '请输入客户名称', trigger: 'blur' }],
            },
        ],
    },
    {
        field: 'items',
        t: 'dynamic-group',
        initialValue: () => [createItem()],
        uniqueKey: 'id',
        contentProps: { class: 'mt-3 grid grid-cols-1 items-start gap-3 sm:grid-cols-[minmax(0,1fr)_220px_auto]' },
        slots: {
            prepend: ({ checked }) => h('div', [
                h('div', { class: 'flex items-center justify-between gap-3' }, [
                    h('h3', { class: 'm-0 text-base font-semibold text-[var(--vp-c-text-1)]' }, \`商品明细 · \${checked.length} 项\`),
                    h(ElLink, {
                        type: 'primary',
                        underline: 'never',
                        onClick: () => checked.push(createItem()),
                    }, () => '添加商品'),
                ]),
                !checked.length && h('p', { class: 'mb-0 mt-3 text-sm text-[var(--vp-c-text-2)]' }, '暂无商品, 点击右上角添加'),
            ]),
        },
        itemSlots: {
            append: ({ checked, index }) => h(ElButton, {
                'type': 'danger',
                'link': true,
                'class': 'self-center justify-self-end',
                'aria-label': \`删除第 \${index + 1} 项商品\`,
                'onClick': () => checked.splice(index, 1),
            }, () => '删除'),
        },
        config: [
            {
                field: 'name',
                t: 'input',
                label: '商品名称',
                placeholder: '请输入商品名称',
                class: 'mb-0! min-w-0',
                rules: [{ required: true, whitespace: true, message: '请输入商品名称', trigger: 'blur' }],
            },
            {
                field: 'quantity',
                t: 'input-number',
                label: '数量',
                min: 1,
                precision: 0,
                controlsPosition: 'right',
                class: 'mb-0! min-w-0',
                contentProps: { class: 'w-full!' },
                rules: [{ required: true, type: 'integer', min: 1, message: '请输入大于 0 的整数', trigger: 'change' }],
            },
        ],
    },
]);

async function submit() {
    if (!formRef.value || validating.value) return;

    validating.value = true;
    try {
        const valid = await formRef.value.validate().catch(() => false);
        if (!valid) return;
        if (!formData.items.length) {
            ElMessage.warning('请至少添加一项商品');
            return;
        }
        ElMessage.success('校验通过, 本示例不发送请求');
    }
    finally {
        validating.value = false;
    }
}

function reset() {
    formRef.value?.reset();
}
<\/script>
`;export{n as N};
