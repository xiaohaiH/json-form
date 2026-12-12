# Slider 滑块

基于 Element UI `ElSlider`, 用于在数值范围内选择值

## 适用场景

进度、比例或范围; 精确输入可开启输入框或使用 [InputNumber](./input-number.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="ChoiceControlsSource" anchor-id="slider-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'progress', t: 'slider', label: '进度', initialValue: 0, min: 0, max: 100, showInput: true },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElSlider 属性](https://element.eleme.cn/#/zh-CN/component/slider)

| 属性          | 默认值或说明                   |
| ------------- | ------------------------------ |
| min / max     | 原生 0 / 100                   |
| step          | 原生 1                         |
| range         | 开启双端点范围选择             |
| showInput     | 显示数值输入框, 范围模式不适用 |
| formatTooltip | 提示文本格式化函数             |

## 插槽

当前没有实现 `itemSlots` 透传入口; 字段扩展见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

开启 `range: true` 后使用 `[起点, 终点]` 数组初始值, 不再使用单个数字

## 注意事项

`input` 与 `change` 触发时机不同; 不在每次拖动 input 事件中无节制发送请求

## 相关文档

- [InputNumber](./input-number.md)
- [通用字段属性](../shares/share-props.md)
