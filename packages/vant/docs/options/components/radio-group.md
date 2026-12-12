# RadioGroup 单选框组

将 Vant RadioGroup 与选项列表组合成一个表单字段

## 适用场景

常规单选表单优先使用 `t: 'radio-group'`, 例如配送方式、性别和状态; 不需要手动维护 Vant RadioGroup 上下文

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="radio-group-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'delivery', t: 'radio-group', label: '配送', options: [{ label: '快递', value: 'express' }, { label: '自提', value: 'pickup' }] },
]);
```

## Props

原生接口见 [Vant RadioGroup](https://vant.pro/vant/#/zh-CN/radio), 字段通用配置见 [通用字段属性](../shares/share-props.md)

| 属性                              | 说明                                                   |
| --------------------------------- | ------------------------------------------------------ |
| `labelKey`、`valueKey`            | 默认 `label`、`value`                                  |
| `radioGroupProps`、`radioGroupOn` | 底层 RadioGroup 的属性与事件                           |
| `radioProps`、`radioOn`           | 每个 Radio 的属性与事件                                |
| `cancelable`                      | 适配层的可取消选择声明, 当前具体行为以底层事件支持为准 |

## 插槽

Field 使用 `slots`; 单个选项使用 `radioSlots`, 参数附加 `item`; 不存在统一的 `itemSlots` 配置

## 进阶示例

使用 `radioGroupProps: { direction: 'horizontal' }` 横向排列; 选项为 `{ name, id }` 时显式设置 `labelKey: 'name'` 与 `valueKey: 'id'`

## 注意事项

值为单个标识, 不是数组; 选项与 Picker 的 `{ text, value }` 结构不同

## 相关文档

- [Radio](./radio.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
