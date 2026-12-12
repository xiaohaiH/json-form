# DatePicker 日期选择

封装 Vant 4 DatePicker、Popup 和 Field

## 适用场景

使用 `t: 'date-picker'` 选择年月日; Vant 3 项目查看 [DatetimePicker 兼容说明](./datetime-picker.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/date-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="380" anchor-id="date-picker-sfc-source" />

默认提交形状为 `'2026-06-15'` 这样的字符串, 不是 Date; 上方示例同时展示独立日期、时间和组合选择

## Props

原生接口见 [Vant DatePicker](https://vant.pro/vant/#/zh-CN/date-picker), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                                  | 默认值或说明                                             |
| ------------------------------------- | -------------------------------------------------------- |
| `datePickerProps`、`datePickerOn`     | DatePicker 属性与事件, 日期范围使用 `minDate`、`maxDate` |
| `separator`                           | 默认 `-`                                                 |
| `format(parts, separator)`            | 格式化显示, 默认连接数组                                 |
| `valueFormat(parts, separator)`       | 格式化提交值, 默认连接数组                               |
| `valueUnformat(value, separator)`     | 将外部值还原为底层选择器的字符串数组                     |
| `valueTrigger`                        | 默认 `confirm`, 也支持 `change`、`cancel`                |
| `isLink`                              | 默认 `true`                                              |
| `popupProps`、`popupOn`、`onRowClick` | 弹窗配置及自定义打开操作                                 |

## 插槽

使用 `datePickerSlots` 透传 `toolbar`、`title`、`confirm`、`cancel`、`option`、`columnsTop`、`columnsBottom`; Field 使用 `slots`, 不替换内部 `extra`

## 进阶示例

可设置 `separator: '/'` 改为斜线日期; 如自定义 `valueFormat` 返回其他类型, 同时提供配套的 `valueUnformat`, 保证编辑与回显可逆

## 注意事项

`format` 与 `valueFormat` 是函数, 不是 ElementPlus 的格式字符串; `DatePicker` 不适用于 Vant 3

## 相关文档

- [TimePicker](./time-picker.md)
- [DateTimePickerGroup](./date-time-picker-group.md)
- [示例汇总](/examples/index)
