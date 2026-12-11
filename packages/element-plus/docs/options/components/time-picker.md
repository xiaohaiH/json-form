# TimePicker 时间选择器

`TimePicker` 组件是一个基于 Element Plus 时间选择器的封装组件, 支持多种时间格式和选择模式

## 适用场景

用于自由选择一天中的时间或时间范围; 日期与时间一起选择时使用 [DatePicker](./date-picker.md); 只允许固定间隔时刻时使用 [TimeSelect](./time-select.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import TimeAndColorControlsSource from '../../vue-components/examples/time-and-color-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="time-picker-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'time',
        t: 'time-picker',
        label: '时间',
        placeholder: '请选择时间',
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElTimePicker 自带的 Props](https://element-plus.org/zh-CN/component/time-picker.html#attributes) 外, `TimePicker` 组件还支持以下特定属性:

### valueFormat

- 类型: `string`
- 默认: `'HH:mm:ss'`

时间格式化的类型

## 插槽

- 插槽项请参考 [ElTimePicker 插槽](https://element-plus.org/zh-CN/component/time-picker.html#api)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础时间选择 + 时间范围选择

```ts
defineOption([
    {
        field: 'beginTime',
        t: 'time-picker',
        label: '开始时间',
        placeholder: '请选择开始时间',
        valueFormat: 'HH:mm:ss',
    },
    {
        field: 'timeRange',
        t: 'time-picker',
        label: '时间范围',
        isRange: true,
        fields: ['startTime', 'endTime'],
        valueFormat: 'HH:mm:ss',
        defaultValue: ['09:00:00', '18:00:00'],
    },
]);
```

### 自定义格式 + 带默认值

```ts
defineOption([
    {
        field: 'time',
        t: 'time-picker',
        label: '时间',
        format: 'HH:mm',
        valueFormat: 'HH:mm',
        placeholder: '请选择时间',
    },
    {
        field: 'workTime',
        t: 'time-picker',
        label: '工作时间',
        valueFormat: 'HH:mm:ss',
        defaultValue: '09:00:00',
        placeholder: '请选择工作时间',
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElTimePicker` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
