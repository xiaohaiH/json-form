# DateTimePickerGroup 日期时间组合

将 Vant 4 PickerGroup、DatePicker 与 TimePicker 组合进一个弹窗

## 适用场景

使用 `t: 'date-time-picker-group'` 选择预约日期与时间, 不应当作 Vant 3 DatetimePicker 的同名 API 替换

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/date-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="380" anchor-id="date-time-picker-group-sfc-source" />

默认提交值形如 `'2026-06-15 09:30'`, 使用独立的日期和时间页签, 确认后合并保存

## Props

原生接口见 [Vant PickerGroup](https://vant.pro/vant/#/zh-CN/picker-group), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                                  | 说明                                                        |
| ------------------------------------- | ----------------------------------------------------------- |
| `pickerGroupProps`、`pickerGroupOn`   | 组合工具栏与事件, 如 `tabs`、`title`                        |
| `datePickerProps`、`datePickerOn`     | 日期范围与日期列事件                                        |
| `timePickerProps`、`timePickerOn`     | 时间列及其事件                                              |
| `format(parts)`                       | 对二维字符串数组格式化展示                                  |
| `valueFormat(parts)`                  | 格式化提交值, 默认日期用 `-`、时间用 `:` 连接, 中间一个空格 |
| `valueUnformat(value)`                | 将外部值拆回日期、时间两个数组                              |
| `valueTrigger`                        | 默认 `confirm`                                              |
| `popupProps`、`popupOn`、`onRowClick` | 弹窗配置与自定义打开操作                                    |

## 插槽

`pickerGroupSlots` 对应整体工具栏; `datePickerSlots`、`timePickerSlots` 对应两组选择列; Field 使用 `slots`, 保留内部 `extra`

## 进阶示例

调整 `datePickerProps.minDate`、`maxDate` 限制日期, 调整 `timePickerProps.columnsType` 增加秒; 自定义存储格式需提供对应的 `valueUnformat`

## 注意事项

`valueFormat` 不是日期格式字符串; Vant 3 不提供这一组合, 本站不承诺将 Vant 4 预览在 Vant 3 中运行

## 相关文档

- [DatePicker](./date-picker.md)
- [TimePicker](./time-picker.md)
- [旧版兼容说明](./datetime-picker.md)
- [示例汇总](/examples/index)
