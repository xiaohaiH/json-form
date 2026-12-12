# Slider 滑块

通过 Vant Slider 选择数值或区间

## 适用场景

使用 `t: 'slider'` 表示进度、音量或区间筛选

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="slider-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([{ field: 'progress', t: 'slider', label: '进度', initialValue: 30, sliderProps: { min: 0, max: 100, step: 10 } }]);
```

## Props

原生接口见 [Vant Slider](https://vant.pro/vant/#/zh-CN/slider)

`sliderProps`、`sliderOn`、`sliderSlots` 对应 Vant Slider; `min`、`max`、`step`、`range` 放在 `sliderProps`

## 插槽

Field 使用 `slots`; 底层按钮通过 `sliderSlots.button`、`leftButton`、`rightButton` 自定义; 范围场景以 Vant 原生插槽约定为准

## 进阶示例

区间选择使用 `initialValue: [20, 80]` 和 `sliderProps: { range: true, min: 0, max: 100 }`; 也可通过 `fields` 映射多个实际字段, 先确认值的数组形状

## 注意事项

单值场景是数字, 区间场景是两个数字组成的数组; 不应把两种形状混用

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [示例汇总](/examples/index)
