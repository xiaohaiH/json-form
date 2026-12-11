# ColorPicker 颜色选择器

`ColorPicker` 组件是一个基于 Element Plus 颜色选择器的封装组件, 支持颜色选择和格式转换

## 适用场景

用于让用户选择主题色、图表色等颜色值; 仅展示颜色、不需要编辑时, 直接使用普通文本或自定义渲染即可; 表单数据和提交方式见 [HForm](../guide/form.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import TimeAndColorControlsSource from '../../vue-components/examples/time-and-color-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="color-picker-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'theme',
        t: 'color-picker',
        label: '主题色',
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElColorPicker 自带的 Props](https://element-plus.org/zh-CN/component/color-picker.html#attributes)

### changeName

- 类型: `string`
- 默认: `'change'`

用于监听颜色值变化的 Element Plus 事件名; 默认在 `change` 事件发生时同步字段值; 仅在需要兼容自定义事件时修改

## 插槽

- 插槽项请参考 [`ElColorPicker.slots`](https://element-plus.org/zh-CN/component/color-picker.html)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础颜色选择

```ts
defineOption([
    {
        field: 'primary',
        t: 'color-picker',
        label: '主色调',
        defaultValue: '#409EFF',
    },
]);
```

### 预设颜色 + 不同格式 + 设置透明度 + 自定义大小

```ts
defineOption([
    {
        field: 'color',
        t: 'color-picker',
        label: '颜色',
        predefine: ['#ff4500', '#ff8c00', '#ffd700', '#90ee90', '#00ced1', '#1e90ff', '#c71585',],
    },
    {
        field: 'hsl',
        t: 'color-picker',
        label: 'hsl',
        colorFormat: 'hsl',
    },
    {
        field: 'alpha',
        t: 'color-picker',
        label: '设置透明度',
        showAlpha: true,
    },
    {
        field: 'size',
        t: 'color-picker',
        label: '调整大小',
        size: 'large',
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElColorPicker` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
