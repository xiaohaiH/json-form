# Switch 开关

`Switch` 组件是一个基于 Element Plus 开关的封装组件, 用于布尔值的切换

## 适用场景

用于立即生效的开/关状态, 例如启用通知、公开设置; 需要提交前确认的单个勾选项时, 使用 [Checkbox](./checkbox.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="switch-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'enabled',
        t: 'switch',
        label: '启用状态',
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElSwitch 自带的 Props](https://element-plus.org/zh-CN/component/switch.html#attributes)

## 插槽

- 插槽项请参考 [`ElSwitch.slots`](https://element-plus.org/zh-CN/component/switch.html#switch-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'notification',
        t: 'switch',
        label: '通知',
        activeText: '开启',
        inactiveText: '关闭',
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入; `View` 和 `Hide` 图标从 `@element-plus/icons-vue` 导入

### 基础开关 + 带文字说明 + 带图标

```ts
defineOption([
    {
        field: 'status',
        t: 'switch',
        label: '状态',
        defaultValue: true,
    },
    {
        field: 'notification',
        t: 'switch',
        label: '通知',
        activeText: '开启',
        inactiveText: '关闭',
    },
    {
        field: 'wifi',
        t: 'switch',
        label: 'WiFi',
        activeActionIcon: View,
        inactiveActionIcon: Hide,
    },
]);
```

### 禁用状态 + 自定义颜色

```ts
defineOption([
    {
        field: 'feature',
        t: 'switch',
        label: '功能',
        disabled: true
    },
    {
        field: 'theme',
        t: 'switch',
        label: '主题',
        activeColor: '#13ce66',
        inactiveColor: '#ff4949',
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElSwitch` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
