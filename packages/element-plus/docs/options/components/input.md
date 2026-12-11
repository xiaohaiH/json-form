# Input 输入框

`Input` 组件是一个基于 Element Plus 输入框的封装组件, 提供了统一的配置接口和增强功能

## 适用场景

用于姓名、标题、说明等自由文本; 设置 `type: 'textarea'` 可输入多行内容; 需要限制为数字、标签、验证码或候选建议时, 分别使用 InputNumber、InputTag、InputOtp 和 Autocomplete

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import FieldControlsSource from '../../vue-components/examples/field-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="FieldControlsSource" anchor-id="input-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'username',
        t: 'input',
        label: '用户名',
        placeholder: '请输入用户名',
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElInput 自带的 Props](https://element-plus.org/zh-CN/component/input.html#attributes) 外, `Input` 组件还支持以下特定属性:

### debounceTime

- 类型: `number`
- 默认: `-`

输入变化后触发搜索的防抖等待时间, 单位为毫秒

### clearable

- 类型: `boolean`
- 默认: `true`

是否显示清除按钮

## 插槽

- 插槽项请参考 [`ElInput.slots`](https://element-plus.org/zh-CN/component/input.html#slots)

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

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础输入框 + 文本域

```ts
defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
    },
    {
        field: 'textarea',
        t: 'input',
        label: '说明',
        type: 'textarea',
        placeholder: '请输入说明',
    },
]);
```

### 带前缀后缀

```ts
defineOption([
    {
        field: 'prefix',
        t: 'input',
        label: '价格',
        placeholder: '请输入价格',
        itemSlots: {
            prefix: '¥',
            suffix: '元',
        },
    },
    {
        field: 'domain',
        t: 'input',
        label: '域名',
        placeholder: '请输入域名',
        itemSlots: {
            prepend: 'https://',
            append: '.com',
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElInput` 组件所有的 `Props`
3. 可以通过 `debounceTime` 设置防抖等待时间, 避免频繁触发搜索

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
