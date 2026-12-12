# TimePicker 时间选择

封装 Vant 4 TimePicker、Popup 和 Field

## 适用场景

使用 `t: 'time-picker'` 选择小时、分钟或秒; 日期时间一起选择使用 [DateTimePickerGroup](./date-time-picker-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/date-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="380" anchor-id="time-picker-sfc-source" />

默认值形如 `'09:30'`, 通过 `timePickerProps.columnsType` 控制需要的列, 例如 `['hour', 'minute']`

## Props

原生接口见 [Vant TimePicker](https://vant.pro/vant/#/zh-CN/time-picker), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                                  | 默认值或说明               |
| ------------------------------------- | -------------------------- |
| `timePickerProps`、`timePickerOn`     | TimePicker 属性与事件      |
| `separator`                           | 默认 `:`                   |
| `format(parts, separator)`            | 显示格式, 默认连接数组     |
| `valueFormat(parts, separator)`       | 提交值格式, 默认连接数组   |
| `valueUnformat(value, separator)`     | 还原选择器需要的字符串数组 |
| `valueTrigger`                        | 默认 `confirm`             |
| `isLink`                              | 默认 `true`                |
| `popupProps`、`popupOn`、`onRowClick` | 弹窗配置与自定义打开操作   |

## 插槽

`timePickerSlots` 透传标题、工具栏、按钮和选项等 Vant TimePicker 插槽; Field 的通用 `slots` 不应覆盖内部弹窗所用的 `extra`

## 进阶示例

加入 `'second'` 列后初始值也需包含秒, 例如 `'09:30:00'`; 自定义提交格式时同时配置逆向还原函数

## 注意事项

不是原生 Date 或 ElementPlus 时间组件, 不支持直接套用其格式字符串; 本预览使用 Vant 4

## 相关文档

- [DatePicker](./date-picker.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
