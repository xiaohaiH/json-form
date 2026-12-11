# Select 下拉框

`Select` 组件是一个基于 Element Plus 下拉框的封装组件, 支持单选、多选、分组、过滤等功能

## 适用场景

用于从固定或异步加载的候选项中选择值, 支持单选、多选和分组; 选项数量很大时使用 [SelectV2](./select-v2.md); 层级选项请使用 [Cascader](./cascader.md) 或 [TreeSelect](./tree-select.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SelectionControlsSource from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="SelectionControlsSource" anchor-id="select-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'status',
        t: 'select',
        label: '状态',
        options: [
            { label: '启用', value: 1 },
            { label: '禁用', value: 0 },
        ],
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElSelect 自带的 Props](https://element-plus.org/zh-CN/component/select.html#select-attributes) 外, `Select` 组件还支持以下特定属性:

### group

- 类型: `boolean`
- 默认: `-`

是否将选项进行分组

### groupChildrenKey

- 类型: `string`
- 默认: `'children'`

存在分组时的读取的子级键

### labelKey

- 类型: `string`
- 默认: `'label'`

展示的字段

### valueKey

- 类型: `string`
- 默认: `'value'`

提交的字段

### valueIsWhole

- 类型: `boolean`
- 默认: `-`

是否将整个选项都作为值传递给 `ElOption`(相当于忽略 `valueKey`)

### filterable

- 类型: `boolean`
- 默认: `true`

是否可过滤

### clearable

- 类型: `boolean`
- 默认: `true`

是否可清除

### filterMethod

- 类型: `(val: string, option: T) => boolean`
- 默认: `-`

过滤方法(第一项是搜索值, 第二项是筛选数据, 过滤掉返回 `false` 的数据)

### disabledKey

- 类型: `string`
- 默认: `'disabled'`

选项禁用字段

## 插槽

- 插槽项请参考 [`ElSelect.slots`](https://element-plus.org/zh-CN/component/select.html#select-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'items',
        t: 'select',
        label: '项目',
        options: Array.from({ length: 100 }, (_, i) => ({
            label: `项目 ${i + 1}`,
            value: `item_${i + 1}`,
        })),
        itemSlots: {
            header: () => h('div', '请选择项目'),
        },
    },
]);
```

:::

## 进阶示例

完整业务表单见 [省市区联动](../guide/business-scenarios.md#省市区联动) 和 [选择人员后回填整张表单](../guide/business-scenarios.md#选择人员后回填整张表单); 两个示例都使用本地异步 mock, 可直接运行

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础下拉框 + 分组下拉框

```ts
defineOption([
    {
        field: 'category',
        t: 'select',
        label: '分类',
        options: [
            { label: '技术', value: 'tech' },
            { label: '设计', value: 'design' },
            { label: '产品', value: 'product' },
        ],
    },
    {
        field: 'city',
        t: 'select',
        label: '城市',
        group: true,
        options: [
            {
                label: '一线城市',
                children: [
                    { label: '北京', value: 'beijing' },
                    { label: '上海', value: 'shanghai' },
                ],
            },
            {
                label: '二线城市',
                children: [
                    { label: '杭州', value: 'hangzhou' },
                    { label: '南京', value: 'nanjing' },
                ],
            },
        ],
    },
]);
```

### 自定义过滤 + 远程搜索

`searchUsers` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`, 每个选项包含 `label` 和 `value`

```ts
defineOption([
    {
        field: 'product',
        t: 'select',
        label: '产品',
        filterable: true,
        // 第一项是搜索值, 第二项是筛选数据, 过滤掉返回 false 的数据
        filterMethod: (val, option) => {
            return option.label.toLowerCase().includes(val.toLowerCase());
        },
        async getOptions(callback, query) {
            const users = await searchUsers<{ label: string; value: string }[]>();
            callback(users);
        },
    },
    {
        field: 'user',
        t: 'select',
        label: '用户',
        // 开启远程搜索
        remote: true,
        filterable: true,
        async getOptions(callback, query, { filterValue }) {
            // filterValue 为远程搜索的值
            if (!filterValue) return callback([]);
            const users = await searchUsers<{ label: string; value: string }[]>(filterValue);
            callback(users);
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElSelect` 组件所有的 `Props`
3. 选项对象需要包含 `label` 和 `value` 字段或者使用 `labelKey` 和 `valueKey` 指定
4. 启用分组时, 选项需要包含 `children` 字段或使用 `groupChildrenKey` 指定
5. `filterMethod` 和 `remoteMethod` 进行过调整, 示例请参考 [远程数据 + 远程搜索数据](#自定义过滤-远程搜索)

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
