# CheckboxGroup 复选框组

基于 Element UI `ElCheckboxGroup`, 将选中项写入数组

## 适用场景

通知渠道、权限或兴趣多选; 单项状态使用 [Checkbox](./checkbox.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="ChoiceControlsSource" anchor-id="checkbox-group-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'channels', t: 'checkbox-group', label: '通知渠道', initialValue: [], options: [{ label: '站内信', value: 'inbox' }, { label: '短信', value: 'sms' }] },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElCheckboxGroup 属性](https://element.eleme.cn/#/zh-CN/component/checkbox)

| 属性        | 默认值   | 说明                   |
| ----------- | -------- | ---------------------- |
| type        | checkbox | checkbox 或 button     |
| labelKey    | label    | 选项显示文本           |
| valueKey    | value    | 写入数组的选项值       |
| disabledKey | disabled | 选项禁用标志           |
| itemProps   | -        | 单个 ElCheckbox 的属性 |

## 插槽

`itemSlots.default` 为每个选项提供自定义内容, 参数包含 `option`、`labelKey`、`valueKey`; 使用组件 props 接收, 见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

按钮组使用 `type: 'button'`; 自定义后端键时同时设置 `labelKey` 和 `valueKey`, 不手工修改选择结果

## 注意事项

字段值应为数组; `valueKey` 是适配层的选项映射, 内部依旧按 Element UI 2 的 label 语义创建选项

## 相关文档

- [Checkbox](./checkbox.md)
- [通用字段属性](../shares/share-props.md)
