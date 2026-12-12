# CheckboxGroup 复选框组

从选项列表中选取多个值, 提交值为数组

## 适用场景

使用 `t: 'checkbox-group'` 表示兴趣、标签等多选项; 单个布尔状态使用 [Checkbox](./checkbox.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="checkbox-group-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'tags', t: 'checkbox-group', label: '兴趣', initialValue: [], options: [{ label: '阅读', value: 'reading' }] },
]);
```

## Props

原生接口见 [Vant CheckboxGroup](https://vant.pro/vant/#/zh-CN/checkbox), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                                    | 默认值或说明                            |
| --------------------------------------- | --------------------------------------- |
| `labelKey`、`valueKey`                  | 默认 `label`、`value`                   |
| `checkboxGroupProps`、`checkboxGroupOn` | 分组属性与事件, 例如 `max`、`direction` |
| `checkboxProps`、`checkboxOn`           | 每个 Checkbox 的属性与事件              |
| `options`、`getOptions`                 | 静态或异步选项                          |

## 插槽

Field 使用 `slots`; 每个选项使用 `checkboxSlots`, 回调另含当前选项 `item`; 透传插槽说明见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

设置 `checkboxGroupProps: { max: 2, direction: 'horizontal' }` 限制数量并横向排列; 自定义键名通过 `labelKey`、`valueKey` 配置

## 注意事项

初始值使用数组; 单个选项的禁用状态不能照搬 ElementPlus 的 `disabledKey`, 本适配层未提供该属性

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [Checkbox](./checkbox.md)
- [示例汇总](/examples/index)
