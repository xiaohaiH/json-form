# Checkbox 复选框

基于 Element UI `ElCheckbox`, 用于单项勾选

## 适用场景

同意协议或布尔状态; 多个可选值使用 [CheckboxGroup](./checkbox-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="ChoiceControlsSource" anchor-id="checkbox-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'agree', t: 'checkbox', label: '同意协议', contentProps: { label: '我已阅读并同意' }, initialValue: false },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElCheckbox 属性](https://element.eleme.cn/#/zh-CN/component/checkbox)

| 属性                   | 说明                                       |
| ---------------------- | ------------------------------------------ |
| type                   | checkbox 或 button, 未配置时使用普通复选框 |
| contentProps.label     | 控件文字, 避免与 FormItem 标签冲突         |
| trueLabel / falseLabel | 原生自定义选中与未选中值                   |
| indeterminate          | 半选展示, 不自动实现全选算法               |

## 插槽

`itemSlots.default` 自定义文字; 使用 Vue 2 组件选项对象, 见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

通过 `contentProps: { trueLabel: 'yes', falseLabel: 'no' }` 自定义值时, 同步调整数据初始值和业务规则

## 注意事项

单个复选框与组内选项的值语义不同; 不直接套用 ElementPlus 新版 `value` 属性替代 Element UI 的 label 语义

## 相关文档

- [CheckboxGroup](./checkbox-group.md)
- [HForm](../guide/form.md)
