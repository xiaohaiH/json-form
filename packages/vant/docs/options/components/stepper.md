# Stepper 步进器

通过加减按钮或数字输入修改数值

## 适用场景

使用 `t: 'stepper'` 表示商品数量等有限范围的数值; 自由文本或数字键盘使用 Input、NumberKeyboard

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="stepper-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'count', t: 'stepper', label: '数量', initialValue: 1, stepperProps: { min: 1, max: 99, integer: true } },
]);
```

## Props

原生接口见 [Vant Stepper](https://vant.pro/vant/#/zh-CN/stepper)

`stepperProps`、`stepperOn`、`stepperSlots` 对应 Vant Stepper 的属性、事件与插槽; `min`、`max`、`step`、`integer` 放在 `stepperProps`, 不是字段顶层

## 插槽

Field 使用 `slots`; 加减按钮可通过 `stepperSlots.plus`、`stepperSlots.minus` 自定义; [字段插槽示例](../shares/share-slots.md) 演示了这种区分

## 进阶示例

使用 `stepperProps: { step: 0.5, decimalLength: 1 }` 支持固定精度步进; 数据类型与控件配置保持一致

## 注意事项

该组件不是 ElementPlus InputNumber, 不支持照搬其 `controls`、`precision` 或 `contentProps` 配置

## 相关文档

- [NumberKeyboard](./number-keyboard.md)
- [DynamicGroup](./dynamic-group.md)
- [示例汇总](/examples/index)
