# Slider 滑块

`Slider` 组件是一个基于 Element Plus 滑块的封装组件, 用于数值范围的选择

## 适用场景

用于通过拖动快速选择连续数值或数值范围, 例如音量、价格区间和评分阈值; 需要精确手动输入时使用 [InputNumber](./input-number.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="slider-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'volume',
        t: 'slider',
        label: '音量',
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElSlider 自带的 Props](https://element-plus.org/zh-CN/component/slider.html#%E5%B1%9E%E6%80%A7)

## 插槽

- 插槽项请参考 [`ElSlider.slots`](https://element-plus.org/zh-CN/component/slider.html#api)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础滑块 + 范围滑块

```ts
defineOption([
    {
        field: 'progress',
        t: 'slider',
        label: '进度',
        defaultValue: 50,
    },
    {
        field: 'range',
        t: 'slider',
        label: '范围',
        range: true,
        initialValue: [10, 30]
    },
]);
```

### 带标记 + 自定义步长 + 垂直滑块

```ts
defineOption([
    {
        field: 'level',
        t: 'slider',
        label: '等级',
        marks: {
            0: '0°C',
            26: '26°C',
            37: '37°C',
            100: '100°C',
        },
    },
    {
        field: 'precision',
        t: 'slider',
        label: '精度',
        step: 0.1,
        min: 0,
        max: 1,
    },
    {
        field: 'height',
        t: 'slider',
        label: '高度',
        vertical: true,
        height: '200px',
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElSlider` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
