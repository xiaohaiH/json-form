# RadioGroup 单选框组

基于 Element UI `ElRadioGroup`, 从多个互斥选项中选择一个

## 适用场景

状态、优先级或类别; 多选使用 [CheckboxGroup](./checkbox-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="ChoiceControlsSource" anchor-id="radio-group-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'priority', t: 'radio-group', label: '优先级', options: [{ label: '普通', value: 'normal' }, { label: '优先', value: 'priority' }], cancelable: true },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElRadioGroup 属性](https://element.eleme.cn/#/zh-CN/component/radio)

| 属性        | 默认值    | 说明                    |
| ----------- | --------- | ----------------------- |
| labelKey    | label     | 显示文本                |
| valueKey    | value     | 当前选项值              |
| disabledKey | disabled  | 选项禁用标志            |
| type        | 普通样式  | 设置 button 使用按钮组  |
| cancelable  | undefined | 允许再次点击取消        |
| itemProps   | -         | 传给单个 ElRadio 的属性 |

## 插槽

`itemSlots.default` 自定义选项文字, 通过组件 props 接收当前 option 与键名

## 进阶示例

将 `type` 改为 `button` 切换按钮组; 初始值类型必须与 options 中的 value 一致

## 注意事项

取消选择后值按字段空值规则归一化, 不保证保留空字符串; 数字选项不要与字符串初始值混用

## 相关文档

- [Radio](./radio.md)
- [通用字段属性](../shares/share-props.md)
