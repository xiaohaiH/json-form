# InputNumber 数字输入框

基于 Element UI `ElInputNumber`, 用于有步长与边界的数字输入

## 适用场景

数量、年龄或金额; 仅希望输入数字字符但保留前导零时使用 [Input](./input.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import FieldControlsSource from '../../vue-components/examples/field-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="FieldControlsSource" anchor-id="input-number-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'quantity', t: 'input-number', label: '数量', placeholder: '请输入数量', min: 1, max: 99, initialValue: 1 },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElInputNumber 属性](https://element.eleme.cn/#/zh-CN/component/input-number)

| 属性             | 说明                           |
| ---------------- | ------------------------------ |
| min / max        | 可输入的数值边界               |
| step             | 增减步长, 原生默认 1           |
| precision        | 数值精度                       |
| controlsPosition | right 时按钮位于右侧           |
| debounceTime     | 值同步防抖延迟, 默认 undefined |

## 插槽

当前没有实现 `itemSlots` 透传入口; 使用字段 `slots` 扩展内容, 见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

金额字段可追加 `precision: 2`、`step: 0.5`; `initialValue` 必须为数字, 不写成字符串 `'1'`

## 注意事项

不把控件边界当成业务提交校验的替代; 不假设数字框与文本框具有完全相同的回车搜索行为

## 相关文档

- [Input](./input.md)
- [HForm](../guide/form.md)
