# RadioGroup 单选框组

`RadioGroup` 组件是一个基于 Element Plus 单选框组的封装组件, 支持单选功能和选项配置

## 适用场景

用于少量、互斥且需要同时展示的选项, 例如性别、状态或展示方式; 选项较多时使用 [Select](./select.md); 可多选时使用 [CheckboxGroup](./checkbox-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="radio-group-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'gender',
        t: 'radio-group',
        label: '性别',
        options: [
            { label: '男', value: 'male' },
            { label: '女', value: 'female' },
        ],
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElRadioGroup 等相关组件的 Props](https://element-plus.org/zh-CN/component/radio.html#radiogroup-attributes) 外, `RadioGroup` 组件还支持以下特定属性:

### labelKey

- 类型: `string`
- 默认: `'label'`

展示的字段

### valueKey

- 类型: `string`
- 默认: `'value'`

提交的字段

### type

- 类型: `'radio' | 'button'`
- 默认: `'radio'`

按钮显示的类型

### cancelable

- 类型: `boolean`
- 默认: `-`

选中状态是否可以被取消

### disabledKey

- 类型: `string`
- 默认: `'disabled'`

选项禁用字段

### itemProps

- 类型: `Record<string, unknown>`
- 默认: `-`

传递给每个 `ElRadio` 或 `ElRadioButton` 的属性, 例如 `size`、`border`; 具体可用属性见 [Element Plus Radio](https://element-plus.org/zh-CN/component/radio.html#radio-attributes)

## 插槽

- 插槽项请参考 [`ElRadio.slots`](https://element-plus.org/zh-CN/component/radio.html#radio-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含选项 `option` 和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'sex',
        t: 'radio-group',
        label: '性别',
        itemSlots: {
            default: ({ option }) => h('div', `prefix-${option.label}`),
        },
        options: [{ label: '男', value: 'nan' }, { label: '女', value: 'nv' }],
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础单选框组 + 按钮样式

```ts
defineOption([
    {
        field: 'level',
        t: 'radio-group',
        label: '等级',
        options: [
            { label: '初级', value: 'beginner' },
            { label: '中级', value: 'intermediate' },
            { label: '高级', value: 'advanced' },
        ],
    },
    {
        field: 'size',
        t: 'radio-group',
        label: '尺寸',
        type: 'button',
        options: [
            { label: '小', value: 'small' },
            { label: '中', value: 'medium' },
            { label: '大', value: 'large' },
        ],
    },
]);
```

### 可取消选择 + 带禁用选项 + 自定义字段名 + 远程数据

`fetchCategories` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`, 每个分类包含 `label` 和 `value`

```ts
defineOption([
    {
        field: 'priority',
        t: 'radio-group',
        label: '优先级',
        cancelable: true,
        options: [
            { label: '低', value: 'low' },
            { label: '中', value: 'medium' },
            { label: '高', value: 'high' },
        ],
    },
    {
        field: 'role',
        t: 'radio-group',
        label: '角色',
        options: [
            { label: '用户', value: 'user' },
            { label: '管理员', value: 'admin' },
            { label: '超级管理员', value: 'super_admin', disabled: true },
        ],
    },
    {
        field: 'department',
        t: 'radio-group',
        label: '部门',
        labelKey: 'name',
        valueKey: 'id',
        options: [
            { name: '技术部', id: 1 },
            { name: '设计部', id: 2 },
            { name: '产品部', id: 3 },
        ],
    },
    {
        field: 'category',
        t: 'radio-group',
        label: '分类',
        async getOptions(callback) {
            const categories = await fetchCategories<{ label: string; value: string }[]>();
            callback(categories);
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElRadioGroup` 组件所有的 `Props`
3. 选项对象需要包含 `label` 和 `value` 字段或通过 `labelKey` 和 `valueKey` 自定义字段名
4. 设置 `type: 'button'` 可以显示为按钮样式
5. 设置 `cancelable: true` 允许取消选择
6. 可以通过 `disabled` 字段禁用特定选项

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
