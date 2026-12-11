# Segmented 分段控制器

`Segmented` 组件是一个基于 Element Plus 分段控制器的封装组件, 用于在多个选项之间进行切换

## 适用场景

用于少量互斥选项的即时切换, 例如列表/卡片视图; 需要传统单选框或更复杂选项时使用 [RadioGroup](./radio-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="segmented-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'view',
        t: 'segmented',
        label: '视图',
        options: [
            { label: '列表', value: 'list' },
            { label: '网格', value: 'grid' },
        ],
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElSegmented 自带的 Props](https://element-plus.org/zh-CN/component/segmented.html#%E5%B1%9E%E6%80%A7)

## 插槽

- 插槽项请参考 [`ElSegmented.slots`](https://element-plus.org/zh-CN/component/segmented.html#slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'theme',
        t: 'segmented',
        label: '主题',
        options: [
            { label: '浅色', value: 'light' },
            { label: '深色', value: 'dark' },
            { label: '自动', value: 'auto' },
        ],
        itemSlots: {
            default: ({ item }) => h('div', `prefix-${item.label}`),
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础分段控制器 + 禁用选项

```ts
defineOption([
    {
        field: 'theme',
        t: 'segmented',
        label: '主题',
        options: [
            { label: '浅色', value: 'light' },
            { label: '深色', value: 'dark' },
            { label: '自动', value: 'auto' },
        ],
    },
    {
        field: 'status',
        t: 'segmented',
        label: '状态',
        options: [
            { label: '全部', value: 'all' },
            { label: '进行中', value: 'pending' },
            { label: '已完成', value: 'completed', disabled: true },
        ],
    },
]);
```

### 自定义大小 + 带默认值

```ts
defineOption([
    {
        field: 'size',
        t: 'segmented',
        label: '尺寸',
        size: 'large',
        options: [
            { label: '小', value: 'small' },
            { label: '中', value: 'medium' },
            { label: '大', value: 'large' },
        ],
    },
    {
        field: 'language',
        t: 'segmented',
        label: '语言',
        defaultValue: 'zh',
        options: [
            { label: '中文', value: 'zh' },
            { label: 'English', value: 'en' },
            { label: '日本語', value: 'ja' },
        ],
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElSegmented` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
