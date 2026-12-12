# TimePicker 时间选择

基于 Element UI `ElTimePicker`, 用于时间点或时间范围

## 适用场景

预约时间、上下班时间; 日历日期使用 [DatePicker](./date-picker.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import TimeAndColorControlsSource from '../../vue-components/examples/time-and-color-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="time-picker-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'time', t: 'time-picker', label: '时间', placeholder: '请选择时间', valueFormat: 'HH:mm:ss' },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElTimePicker 属性](https://element.eleme.cn/#/zh-CN/component/time-picker)

| 属性                              | 默认值或说明           |
| --------------------------------- | ---------------------- |
| valueFormat                       | HH:mm:ss, 绑定值格式   |
| format                            | 显示格式               |
| isRange                           | 开启时间范围选择       |
| pickerOptions                     | 可选时间范围等原生配置 |
| startPlaceholder / endPlaceholder | 时间范围输入提示       |

## 插槽

当前没有实现 `itemSlots` 透传入口, 使用字段 `slots` 添加说明

## 进阶示例

设置 `isRange: true` 后使用数组值; 只显示时分时同时设置 `format: 'HH:mm'` 和 `valueFormat: 'HH:mm'`

## 注意事项

当前没有独立的 `t: 'time-select'` 类型; 不将 ElementPlus 的 TimeSelect 页面直接作为此包能力说明

## 相关文档

- [DatePicker](./date-picker.md)
- [通用字段属性](../shares/share-props.md)
