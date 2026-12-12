# Input 输入框

基于 Element UI `ElInput`, 用于单行文本、密码或多行说明

## 适用场景

普通文本使用 `input`, 数字运算优先使用 [InputNumber](./input-number.md); 开始前了解 [HForm](../guide/form.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import FieldControlsSource from '../../vue-components/examples/field-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="FieldControlsSource" anchor-id="input-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', maxlength: 30 },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElInput 属性](https://element.eleme.cn/#/zh-CN/component/input)

| 属性         | 默认值    | 说明                                        |
| ------------ | --------- | ------------------------------------------- |
| clearable    | true      | 显示清除按钮                                |
| debounceTime | undefined | 值同步的防抖延迟, 单位 ms                   |
| type         | text      | 原生类型, 多行使用 textarea                 |
| autosize     | false     | textarea 自适应高度, 可配置 minRows/maxRows |
| contentProps | -         | 明确传给 ElInput 的冲突属性                 |

## 插槽

通过 `itemSlots` 透传 `prefix`、`suffix`、`prepend`、`append`; 字段级 `slots.default` 替换控件时需自行同步值; 详见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

将基础示例对应字段改为 `{ field: 'remark', t: 'input', type: 'textarea', label: '备注', placeholder: '请输入备注', autosize: { minRows: 2, maxRows: 4 } }`

## 注意事项

使用 `on: { input: callback, change: callback }` 监听 Vue 2 事件; 不使用 `modelValue` 或 `onUpdate:modelValue`; `debounceTime` 会延迟字段同步, 不能当成网络请求的取消机制

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [通用字段插槽](../shares/share-slots.md)
