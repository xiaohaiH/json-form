# InputTag 标签输入框

`InputTag` 组件是一个基于 Element Plus 标签输入框的封装组件, 支持多标签输入和管理

## 适用场景

用于允许用户自由新增和删除标签的场景; 标签必须从固定数据源中选择时, 使用支持多选的 [Select](./select.md) 更合适

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import FieldControlsSource from '../../vue-components/examples/field-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="FieldControlsSource" anchor-id="input-tag-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'tags',
        t: 'input-tag',
        label: '标签',
        placeholder: '请输入标签',
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElInputTag 自带的 Props](https://element-plus.org/zh-CN/component/input-tag.html#%E5%B1%9E%E6%80%A7) 外, `InputTag` 组件还支持以下特定属性:

### clearable

- 类型: `boolean`
- 默认: `true`

是否显示清除按钮

## 插槽

- 插槽项请参考 [ElInputTag 插槽](https://element-plus.org/zh-CN/component/input-tag.html#slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'sex',
        t: 'input',
        label: '延迟时长',
        placeholder: '请输入',
        itemSlots: {
            suffix: () => h('div', 'ms'),
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入; 使用 `h` 时从 `vue` 导入

### 基础标签输入 + 限制标签数量

```ts
defineOption([
    {
        field: 'keywords',
        t: 'input-tag',
        label: '关键词',
        placeholder: '请输入关键词',
        defaultValue: ['Vue', 'React'],
    },
    {
        field: 'skills',
        t: 'input-tag',
        label: '技能',
        placeholder: '请输入技能',
        max: 5,
    },
    {
        field: 'colors',
        t: 'input-tag',
        label: '颜色',
        placeholder: '请输入颜色',
        tagType: 'danger',
    },
]);
```

### 自定义标签样式 + 插槽

```ts
defineOption([
    {
        field: 'colors',
        t: 'input-tag',
        label: '颜色',
        placeholder: '请输入颜色',
        tagType: 'danger',
        itemSlots: {
            tag: ({ value }) => h('div', [h('span', 'prefix-'), h('span', value)]),
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElInputTag` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
