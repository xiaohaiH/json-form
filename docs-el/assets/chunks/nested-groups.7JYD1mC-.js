const n=`<template>
    <div class="order-example">
        <HForm ref="form" :model="query" :config="config" label-width="88px" @submit.prevent="submit">
            <ElFormItem class="order-actions">
                <ElButton :disabled="validating" @click="reset">
                    重置
                </ElButton>
                <ElButton type="primary" :loading="validating" @click="submit">
                    提交
                </ElButton>
            </ElFormItem>
        </HForm>
        <p v-if="message" role="status">
            {{ message }}
        </p>
        <details class="order-data">
            <summary>查看表单数据</summary>
            <pre>{{ JSON.stringify(query, null, 2) }}</pre>
        </details>
    </div>
</template>

<script>
import { defineOption, HDynamicGroup, HForm, registerComponent } from '@xiaohaih/json-form-el';
import { Button as ElButton, FormItem as ElFormItem } from 'element-ui';

// 当前 ElementUI 适配包需显式注册动态分组
registerComponent('dynamic-group', HDynamicGroup);

let itemId = 0;
function createItem() {
    return { id: \`item-\${++itemId}\`, name: '', quantity: 1 };
}

// 与 ElementPlus 示例一致, 分组标题右侧添加商品, 行尾提供删除操作
const ItemsHeading = {
    props: ['checked', 'plain'],
    render(h) {
        return h('div', [
            h('div', { class: 'order-items-heading' }, [
                h('h3', \`商品明细 · \${this.checked.length} 项\`),
                h(ElButton, {
                    props: { type: 'text' },
                    on: { click: () => this.plain.change([...this.checked, createItem()]) },
                }, '添加商品'),
            ]),
            !this.checked.length && h('p', { class: 'order-empty' }, '暂无商品, 点击右上角添加'),
        ]);
    },
};
const RemoveRow = {
    props: ['checked', 'index', 'plain'],
    render(h) {
        return h(ElButton, {
            class: 'order-remove',
            props: { type: 'text' },
            attrs: { 'aria-label': \`删除第 \${this.index + 1} 项商品\` },
            on: { click: () => this.plain.change(this.checked.filter((item, index) => index !== this.index)) },
        }, '删除');
    },
};

export default {
    components: { ElButton, ElFormItem, HForm },
    data() {
        return {
            query: { orderNo: 'SO-001', customer: '', items: [createItem()] },
            validating: false,
            message: '',
            config: defineOption([
                {
                    t: 'group',
                    tag: 'section',
                    class: 'order-info',
                    slots: { prepend: { render: (h) => h('h3', { class: 'order-info-heading' }, '订单信息') } },
                    config: [
                        { field: 'orderNo', t: 'input', label: '订单编号', initialValue: 'SO-001', placeholder: '请输入订单编号', class: 'order-field', rules: [{ required: true, whitespace: true, message: '请输入订单编号', trigger: 'blur' }] },
                        { field: 'customer', t: 'input', label: '客户名称', initialValue: '', placeholder: '请输入客户名称', class: 'order-field', rules: [{ required: true, whitespace: true, message: '请输入客户名称', trigger: 'blur' }] },
                    ],
                },
                {
                    field: 'items',
                    t: 'dynamic-group',
                    uniqueKey: 'id',
                    initialValue: () => [createItem()],
                    contentProps: { class: 'order-row' },
                    slots: { prepend: ItemsHeading },
                    itemSlots: { append: RemoveRow },
                    config: [
                        { field: 'name', t: 'input', label: '商品名称', placeholder: '请输入商品名称', class: 'order-field', rules: [{ required: true, whitespace: true, message: '请输入商品名称', trigger: 'blur' }] },
                        { field: 'quantity', t: 'input-number', label: '数量', min: 1, precision: 0, controlsPosition: 'right', class: 'order-field', contentProps: { class: 'order-quantity' }, rules: [{ required: true, type: 'integer', min: 1, message: '请输入大于 0 的整数', trigger: 'change' }] },
                    ],
                },
            ]),
        };
    },
    methods: {
        async submit() {
            if (this.validating) return;
            this.validating = true;
            this.message = '';
            try {
                await this.$refs.form.validate();
                this.message = this.query.items.length ? '校验通过, 本示例不发送请求' : '请至少添加一项商品';
            }
            catch {
                this.message = '请补全订单信息和商品名称';
            }
            finally {
                this.validating = false;
            }
        },
        reset() {
            this.$refs.form.reset();
            this.$nextTick(() => this.$refs.form.clearValidate());
            this.message = '';
        },
    },
};
<\/script>

<style>
.order-example h3 {
    margin: 0;
    color: var(--vp-c-text-1);
    font-size: 16px;
    font-weight: 600;
}
.order-info {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px 16px;
    margin-bottom: 16px;
}
.order-info-heading {
    grid-column: 1 / -1;
}
.order-items-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}
.order-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: start;
    gap: 12px;
    margin-top: 12px;
}
.order-example .order-field {
    min-width: 0;
    margin-bottom: 0;
}
.order-example .order-quantity {
    width: 100%;
}
.order-example .order-remove {
    align-self: center;
    justify-self: end;
    color: var(--vp-c-danger-1, #f56c6c);
}
.order-example .order-actions {
    margin-top: 16px;
}
.order-empty {
    margin: 12px 0 0;
    color: var(--vp-c-text-2);
}
.order-data {
    border-radius: 8px;
    padding: 8px 12px;
    background: var(--vp-c-bg-soft);
    color: var(--vp-c-text-2);
}
.order-data summary {
    cursor: pointer;
}
.order-data pre {
    border: 0 !important;
    padding: 0 !important;
}
@media (min-width: 640px) {
    .order-info {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .order-row {
        grid-template-columns: minmax(0, 1fr) 220px auto;
    }
}
</style>
`;export{n as N};
