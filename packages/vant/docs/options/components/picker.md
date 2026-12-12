# Picker 选择器

将 Field、底部 Popup 和 Vant Picker 组合为表单字段, `t: 'select'` 是同一组件的别名

## 适用场景

使用 `t: 'picker'` 或 `t: 'select'` 选择单列、多列或树形级联选项; 注意单列提交值也是数组

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="380" anchor-id="picker-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'city', t: 'picker', label: '城市', placeholder: '请选择城市', initialValue: [], options: [{ text: '北京', value: 'beijing' }], pickerProps: { title: '选择城市' } },
]);
```

## Props

原生接口见 [Vant Picker](https://vant.pro/vant/#/zh-CN/picker), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                         | 默认值或说明                                                                      |
| ---------------------------- | --------------------------------------------------------------------------------- |
| `options`、`getOptions`      | Vant columns 形状的静态或异步数据, 不是顶层 `columns`                             |
| `pickerProps`、`pickerOn`    | 底层 Picker 属性与事件, 自定义键名设置 `columnsFieldNames`                        |
| `isLink`                     | 默认 `true`                                                                       |
| `valueTrigger`               | 默认 `confirm`, 可选 `change`、`cancel`                                           |
| `separator`、`showAllLevels` | 默认 `/`、`true`, 控制展示文本                                                    |
| `format`                     | 接收 `{ source, value, columnsFieldNames, showAllLevels, separator }`, 只改变展示 |
| `popupProps`、`popupOn`      | Popup 属性与事件                                                                  |
| `onRowClick`                 | 替代默认打开操作, 参数为 `{ open, close }` 与点击事件                             |

## 插槽

`pickerSlots` 透传 `toolbar`、`title`、`confirm`、`cancel`、`option`、`columnsTop`、`columnsBottom`、`empty`; 回调附加 `{ props, plain }`; Field 使用 `slots`, 不覆盖内部 `extra` 弹窗

## 进阶示例

多列时 `options` 是数组的数组, `model` 值如 `['2026', '06']`; 联动加载见 [省市区联动示例](/examples/index#省市区联动)

## 注意事项

即使只选一个城市, 值也是 `['beijing']`, 不是 `'beijing'`; 默认点击确认才同步值; 设置 `pickerProps.showToolbar: false` 会让组件随变化同步

## 相关文档

- [Cascader](./cascader.md)
- [通用字段属性](../shares/share-props.md)
- [示例汇总](/examples/index)
