# Checkbox 复选框

`Checkbox` 组件是一个基于 Element Plus 复选框的封装组件, 用于布尔值的选择

## 适用场景

用于单个开关式勾选, 例如"同意协议"或"订阅通知"; 需要从多个选项中选中一个或多个时, 使用 [RadioGroup](./radio-group.md)、[CheckboxGroup](./checkbox-group.md) 或 [Select](./select.md); 开始前请先了解 [HForm](../guide/form.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="checkbox-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'agree',
        t: 'checkbox',
        label: '同意协议',
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElCheckbox 自带的 Props](https://element-plus.org/zh-CN/component/checkbox.html#checkbox-attributes)

### type

- 类型: `'checkbox' | 'button'`
- 默认: `'checkbox'`

显示为普通复选框或按钮样式; 单个复选框使用 `type: 'button'` 时, 样式能力受 Element Plus 单个 `ElCheckboxButton` 的限制

## 插槽

- 插槽项请参考 [`ElCheckbox.slots`](https://element-plus.org/zh-CN/component/checkbox.html#checkbox-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'sex',
        t: 'checkbox',
        label: '同意协议',
        itemSlots: {
            default: () => h('div', '我已阅读并同意《用户协议》和《隐私政策》'),
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础复选框

```ts
defineOption([
    {
        field: 'newsletter',
        t: 'checkbox',
        label: '订阅 newsletter',
        initialValue: true,
    },
]);
```

### 带说明文字 + 禁用状态 + 中间状态

```ts
defineOption([
    {
        field: 'terms',
        t: 'checkbox',
        label: '我已阅读并同意',
        contentProps: {
            label: '我已阅读并同意"用户协议"和"隐私政策"',
        },
    },
    {
        field: 'feature',
        t: 'checkbox',
        label: '禁用选项',
        disabled: true,
    },
    {
        field: 'selectAll',
        t: 'checkbox',
        label: '全选',
        indeterminate: true,
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElCheckbox` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
