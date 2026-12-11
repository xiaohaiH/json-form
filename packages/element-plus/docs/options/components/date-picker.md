# DatePicker 日期选择器

`DatePicker` 组件是一个基于 Element Plus 日期选择器的封装组件, 支持多种日期格式和选择模式

## 适用场景

用于选择日期、日期时间或日期范围; 只选择一天中的时间请使用 [TimePicker](./time-picker.md); 按固定间隔选择时刻请使用 [TimeSelect](./time-select.md); 范围值拆分到多个字段时请阅读 [通用字段属性](../shares/share-props.md#一个控件对应多个字段-fields)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import TimeAndColorControlsSource from '../../vue-components/examples/time-and-color-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="date-picker-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'birthday',
        t: 'date-picker',
        label: '生日',
        placeholder: '请选择生日',
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElDatePicker 自带的 Props](https://element-plus.org/zh-CN/component/date-picker.html#%E5%B1%9E%E6%80%A7) 外, `DatePicker` 组件还支持以下特定属性:

### valueFormat

- 类型: `string`
- 默认: `'YYYY-MM-DD'`

日期格式化的类型

### changeName

- 类型: `string`
- 默认: `'update:modelValue'`

用于监听日期值变化的 Element Plus 事件名; 默认值适用于 `ElDatePicker` 的双向绑定; 仅在自定义组件事件兼容时修改

## 插槽

- 插槽项请参考 [`ElDatePicker.slots`](https://element-plus.org/zh-CN/component/date-picker.html#%E6%8F%92%E6%A7%BD)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'date',
        t: 'date-picker',
        label: '日期',
        type: 'daterange',
        itemSlots: {
            rangeSeparator: () => h('div', '分割线'),
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础日期选择

```ts
defineOption([
    {
        field: 'date',
        t: 'date-picker',
        label: '日期',
        placeholder: '请选择日期',
    },
    {
        field: 'datetime',
        t: 'date-picker',
        label: '日期时间',
        type: 'datetime',
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
        placeholder: '请选择日期时间',
    },
]);
```

### 日期范围选择(起始日期和结束日期各用一个字段) + 周选择

```ts
defineOption([
    {
        field: 'dateRange',
        t: 'date-picker',
        label: '日期范围',
        type: 'daterange',
        fields: ['startDate', 'endDate'],
        defaultValue: ['2023-01-01', '2023-12-31'],
    },
    {
        field: 'week',
        t: 'date-picker',
        label: '周',
        type: 'week',
        valueFormat: 'ww',
        placeholder: '请选择周',
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElDatePicker` 组件所有的 `Props`
3. 日期范围选择可以使用 `fields` 属性提交多个字段, 但是该选项不能是必填, 否则会校验失败

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
