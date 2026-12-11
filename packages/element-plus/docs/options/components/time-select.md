# TimeSelect 时间选择

`TimeSelect` 组件是一个基于 Element Plus 时间选择的封装组件, 用于时间点的选择

## 适用场景

用于营业时间、预约时段等固定开始、结束和步长的时间点选择; 需要自由选择任意时分或时间范围时使用 [TimePicker](./time-picker.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import TimeAndColorControlsSource from '../../vue-components/examples/time-and-color-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="time-select-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'time',
        t: 'time-select',
        label: '时间',
        placeholder: '请选择时间',
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElTimeSelect 自带的 Props](https://element-plus.org/zh-CN/component/time-select.html#attributes)

## 插槽

- 插槽项请参考 [`ElTimeSelect.slots`](https://element-plus.org/zh-CN/component/time-select.html#api)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础时间选择 + 自定义时间间隔

```ts
defineOption([
    {
        field: 'startTime',
        t: 'time-select',
        label: '开始时间',
        placeholder: '请选择开始时间',
        defaultValue: '09:00',
    },
    {
        field: 'time',
        t: 'time-select',
        label: '时间',
        start: '08:30',
        step: '00:15',
        end: '18:30',
    },
]);
```

### 带默认值

```ts
defineOption([
    {
        field: 'workTime',
        t: 'time-select',
        label: '工作时间',
        start: '09:00',
        end: '18:00',
        step: '00:30',
        defaultValue: '14:00',
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElTimeSelect` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
