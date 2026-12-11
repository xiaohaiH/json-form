# TreeSelect 树形下拉框

`TreeSelect` 组件是一个基于 Element Plus 树形下拉框的封装组件, 支持树形数据的选择

## 适用场景

用于在树中搜索、展开并选择节点, 例如组织架构或权限目录; 只需按路径逐级选择时, [Cascader](./cascader.md) 的交互更直接

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SelectionControlsSource from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="SelectionControlsSource" anchor-id="tree-select-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'category',
        t: 'tree-select',
        label: '分类',
        options: [
            {
                value: '1',
                label: '一级 1',
                children: [
                    { value: '1-1', label: '二级 1-1', },
                    { value: '1-2', label: '二级 1-2', },
                ],
            },
        ],
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElTreeSelect 自带的 Props](https://element-plus.org/zh-CN/component/tree-select.html#attributes) 外, `TreeSelect` 组件还支持以下特定属性:

### filterable

- 类型: `boolean`
- 默认: `true`

是否可过滤

### clearable

- 类型: `boolean`
- 默认: `true`

是否可清除

## 插槽

- 插槽项请参考 [`ElTree.slots`](https://element-plus.org/zh-CN/component/tree.html#%E6%8F%92%E6%A7%BD) 和 [`ElSelect.slots`](https://element-plus.org/zh-CN/component/select.html#select-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'department',
        t: 'tree-select',
        label: '部门',
        options: [
            {
                value: '1',
                label: '技术部',
                children: [
                    {
                        value: '1-1',
                        label: '前端组',
                        children: [
                            { value: '1-1-1', label: 'Vue团队' },
                            { value: '1-1-2', label: 'React团队' },
                        ],
                    },
                    {
                        value: '1-2',
                        label: '后端组',
                        children: [
                            { value: '1-2-1', label: 'Java团队' },
                            { value: '1-2-2', label: 'Python团队' },
                        ],
                    },
                ],
            },
        ],
        itemSlots: {
            header: () => h('div', '请选择部门')
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础树形选择 + 多选模式

```ts
defineOption([
    {
        field: 'department',
        t: 'tree-select',
        label: '部门',
        options: [
            {
                value: '1',
                label: '技术部',
                children: [
                    {
                        value: '1-1',
                        label: '前端组',
                        children: [
                            { value: '1-1-1', label: 'Vue团队' },
                            { value: '1-1-2', label: 'React团队' },
                        ],
                    },
                    {
                        value: '1-2',
                        label: '后端组',
                        children: [
                            { value: '1-2-1', label: 'Java团队' },
                            { value: '1-2-2', label: 'Python团队' },
                        ],
                    },
                ],
            },
        ],
    },
    {
        field: 'permissions',
        t: 'tree-select',
        label: '权限',
        multiple: true,
        checkStrictly: true,
        options: [
            {
                value: 'system',
                label: '系统管理',
                children: [
                    { value: 'user', label: '用户管理' },
                    { value: 'role', label: '角色管理' },
                    { value: 'menu', label: '菜单管理' },
                ],
            },
        ],
    },
]);
```

### 自定义搜索 + 搜索远程数据

`fetchOrganization` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`; 节点包含 `label` 和 `value`, 子节点通过 `children` 递归描述

```ts
interface OrganizationOption {
    label: string;
    value: string;
    children?: OrganizationOption[];
}

defineOption([
    {
        field: 'category',
        t: 'tree-select',
        label: '不区分大小写',
        filterNodeMethod: (value, data) => data.value.toLowerCase().includes(value.toLowerCase()),
        async getOptions(callback, query) {
            const org = await fetchOrganization<OrganizationOption[]>();
            callback(org);
        },
    },
    {
        field: 'organization',
        t: 'tree-select',
        label: '组织架构',
        remote: true,
        async getOptions(callback, query, { filterValue }) {
            if (!filterValue) return callback([]);
            const org = await fetchOrganization<OrganizationOption[]>(filterValue);
            callback(org);
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElTree` 和 `ElSelect` 组件所有的 `Props`
3. 自定义过滤(`filterNodeMethod`)和远程搜索(`remote` 需要设为 `true`)请参考 [自定义搜索 + 搜索远程数据](#自定义搜索-搜索远程数据)

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
