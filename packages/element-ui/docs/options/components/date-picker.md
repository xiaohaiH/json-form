# DatePicker 日期选择

基于 Element UI `ElDatePicker`, 用于日期、日期时间或日期范围

## 适用场景

生日、截止日期、有效期; 仅选择时间使用 [TimePicker](./time-picker.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import TimeAndColorControlsSource from '../../vue-components/examples/time-and-color-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="date-picker-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'day', t: 'date-picker', label: '日期', placeholder: '请选择日期', type: 'date', valueFormat: 'yyyy-MM-dd' },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElDatePicker 属性](https://element.eleme.cn/#/zh-CN/component/date-picker)

| 属性          | 默认值     | 说明                         |
| ------------- | ---------- | ---------------------------- |
| valueFormat   | yyyy-MM-dd | 绑定值格式                   |
| changeName    | input      | 监听哪个原生事件更新字段     |
| type          | 原生 date  | date、datetime、daterange 等 |
| format        | 原生格式   | 仅控制显示                   |
| pickerOptions | -          | 原生禁用日期、快捷选项等配置 |

## 插槽

当前封装没有实现 DatePicker 的 `itemSlots` 渲染入口; 需要附加内容时使用字段 `slots`

## 进阶示例

日期范围使用 `type: 'daterange'`、`initialValue: []`、`startPlaceholder` 和 `endPlaceholder`; 通过 `fields` 分别提交起止字段时, 两个字段的顺序应与范围值顺序一致

## 注意事项

Element UI 使用 `yyyy-MM-dd`, 不使用 ElementPlus 的 `YYYY-MM-DD`; 显示 format 与提交 valueFormat 是两件事; 不直接套用新版日期面板插槽

## 相关文档

- [TimePicker](./time-picker.md)
- [通用字段属性](../shares/share-props.md)
