# DatetimePicker 旧版兼容

`t: 'datetime-picker'` 仅用于 Vant 3; Vant 4 已拆分日期与时间选择器, 本包在缺少该组件时提供兼容占位, 不代表能够正常渲染旧控件

## 适用场景

维护现有 Vant 3 项目时参考本页; 新建 Vant 4 表单优先使用 [DateTimePickerGroup](./date-time-picker-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/date-controls.vue?raw';
</script>

## 基本用法

以下是迁移后的 Vant 4 可运行示例, 不是旧版 DatetimePicker 的运行预览

<SfcPlayground :source="Source" :min-height="380" anchor-id="datetime-picker-migration-sfc-source" />

## Props

旧版接口见 [Vant 3 DatetimePicker](https://vant-ui.github.io/vant/v3/#/zh-CN/datetime-picker)

旧版封装提供 `datetimePickerProps`、`datetimePickerOn`、`datetimePickerSlots`、`popupProps`、`popupOn`、`onRowClick` 和 `valueTrigger`; `format` 必须是函数, 用于展示 Date 值; `valueFormat`、`valueUnformat` 用于业务存储值转换

## 插槽

Vant 3 使用 `datetimePickerSlots`; 不要把 Vant 4 的 `pickerGroupSlots` 或日期、时间列插槽原样传入

## 进阶示例

在迁移时将单一的 `datetimePickerProps` 拆成 `datePickerProps`、`timePickerProps` 和 `pickerGroupProps`, 并确认新组件默认保存的是字符串而非 Date

## 注意事项

本站依赖与预览固定使用 Vant 4, 未用 Vant 3 环境验证旧版交互; 不为演示修改组件实现或增加第二套运行依赖

## 相关文档

- [DatePicker](./date-picker.md)
- [TimePicker](./time-picker.md)
- [DateTimePickerGroup](./date-time-picker-group.md)
