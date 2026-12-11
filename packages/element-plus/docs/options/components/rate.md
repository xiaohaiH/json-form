# Rate 评分

`Rate` 组件是一个基于 Element Plus 评分的封装组件, 用于星级评分

## 适用场景

用于满意度、星级等离散评分; 需要精确输入任意数值时使用 [InputNumber](./input-number.md), 需要选择一个数值区间时使用 [Slider](./slider.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="rate-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'rating',
        t: 'rate',
        label: '评分',
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElRate 自带的 Props](https://element-plus.org/zh-CN/component/rate.html#attributes)

## 插槽

- 插槽项请参考 [`ElRate.slots`](https://element-plus.org/zh-CN/component/rate.html#)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础评分 + 自定义最大值 + 半星评分

```ts
defineOption([
    {
        field: 'score',
        t: 'rate',
        label: '评分',
        max: 10,
        allowHalf: true,
        defaultValue: 3,
    },
]);
```

### 带文字说明

```ts
defineOption([
    {
        field: 'display',
        t: 'rate',
        label: '显示评分',
        // disabled: true,
        defaultValue: 4,
        showText: true,
        texts: ['很差', '较差', '一般', '较好', '很好'],
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElRate` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
