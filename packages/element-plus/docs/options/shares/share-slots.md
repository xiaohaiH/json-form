# 通用字段插槽 (Slots)

本页介绍普通字段通用的插槽配置, 用于在控件前后补充内容, 或替换控件本身; `slots` 写在单个字段自己的配置中, 并不表示多个字段共用同一份内容; 先从字符串或简单组件开始即可, 只有需要读取字段状态时才使用函数

`Group`、`DynamicGroup` 使用不同的分组插槽, 请参阅各自的组件文档

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SharedSlotsSource from '../../vue-components/examples/shared-slots.vue?raw';
</script>

<SfcPlayground :source="SharedSlotsSource" anchor-id="shared-slots-sfc-source" />

## 插槽位置

控件内部的渲染顺序如下:

```text
before → 默认控件(或 default) → after
```

`postfix` 会渲染在独立的尾部容器中, 适合范围输入间的连接符、单位说明等内容

```ts
defineOption([
    {
        field: 'price',
        t: 'input',
        slots: {
            before: '￥',
            after: '元',
        },
    },
]);
```

## `before`

在控件前渲染内容; 可传入文本、Vue 组件, 或返回 VNode 的函数

## `after`

在控件后渲染内容; 用法与 `before` 相同, 适合展示单位、状态或操作按钮

## `postfix`

在字段尾部的 `.json-form-item__postfix` 容器中渲染内容; 它不会接收插槽参数, 适合不依赖当前字段状态的静态内容

## `default`

替换该字段原本的控件内容, 并接收 `slotProps`; 这只替换控件, 不会替换整个 `ElFormItem`; 如果需要完全自定义字段渲染, 使用 [`custom-render`](../components/custom-render.md) 更合适

```ts
import { h } from 'vue';

defineOption([
    {
        field: 'name',
        t: 'input',
        slots: {
            default: ({ plain }) =>
                h('strong', `当前值: ${plain.checked.value || '-'}`),
        },
    },
]);
```

## 函数插槽参数

`before`、`after` 和 `default` 使用函数时, 会收到下面的参数:

```ts
const slotProps = {
    props, // 当前字段的完整配置
    plain, // 字段状态与操作方法, 例如 plain.checked、plain.change()
};
```

其中 `plain.checked` 是当前值的 Ref, 读取时使用 `.value`; 通常只在插槽需要展示当前值或主动修改字段时使用它

::: details 查看字段状态的精简类型

<<< ../declaration.ts#slotProps

<<< ../declaration.ts#plain

:::

## 控件插槽: `itemSlots`

`slots` 扩展字段外层内容, `itemSlots` 则透传实际 Element Plus 控件的插槽, 例如输入框的 `prefix`、`suffix`, 或下拉框的 `header`

`itemSlots` 回调通常接收控件原有参数以及 `props`、`plain`; CheckboxGroup、RadioGroup 等选项控件还会提供当前选项 `option`; 具体可用插槽与额外参数见各组件页

`Group`、`DynamicGroup` 是容器组件, 使用专属的分组或数组插槽参数, 不套用普通字段的 `before`、`after`、`default` 规则; 分别参阅 [Group](../components/group.md#插槽) 和 [DynamicGroup](../components/dynamic-group.md#插槽)

::: tip 与 HForm 插槽的区别

本页的 `slots` 是"单个字段"的配置; `HForm` 的 `prepend`、默认插槽等属于"整个表单"的插槽, 见 [表单插槽](../guide/form.md#插槽)

:::
