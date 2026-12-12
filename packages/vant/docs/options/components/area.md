# Area 行政区划

封装 Vant Area、Popup 与 Field, 用行政区划编码选择省市区

## 适用场景

使用 `t: 'area'` 读取 Vant 的地区映射表; 自定义业务分类用 [Cascader](./cascader.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="380" anchor-id="area-sfc-source" />

地区数据放在 `options` 中, 形状为 `{ province_list, city_list, county_list }`, 每项是编码到名称的映射; 示例只含少量演示编码, 不承诺完整或最新行政区划

## Props

原生接口见 [Vant Area](https://vant.pro/vant/#/zh-CN/area), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                         | 默认值或说明                                                   |
| ---------------------------- | -------------------------------------------------------------- |
| `options`                    | 行政区划映射对象, 不是 Picker 列数组                           |
| `areaProps`、`areaOn`        | Area 属性与事件, 例如 `columnsNum`                             |
| `isLink`                     | 默认 `true`                                                    |
| `valueTrigger`               | 默认 `confirm`, 支持 `change`、`cancel`                        |
| `separator`、`showAllLevels` | 默认 `/`、`true`                                               |
| `format`                     | 接收 `{ source, value, showAllLevels, separator }`, 只负责显示 |
| `popupProps`、`popupOn`      | 弹窗属性与事件                                                 |
| `onRowClick`                 | 替代默认打开操作                                               |

## 插槽

`areaSlots` 透传 `toolbar`、`title`、`confirm`、`cancel`、`columnsTop`、`columnsBottom`; Field 的 `slots.extra` 被内部弹窗使用

## 进阶示例

设置 `areaProps: { columnsNum: 2 }` 选择省市; 完整数据由业务项目提供, 不为文档引入额外的行政区划依赖

## 注意事项

提交值为最后一级编码字符串, 例如 `'330106'`, 不是整个路径数组; 默认确认后提交值, 没有工具栏时随变化同步

## 相关文档

- [Picker](./picker.md)
- [通用字段属性](../shares/share-props.md)
- [示例汇总](/examples/index)
