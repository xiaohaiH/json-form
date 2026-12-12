# Rate 评分

基于 Element UI `ElRate`, 用于数字评分

## 适用场景

评价、满意度或只读展示; 任意比例值使用 [Slider](./slider.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="ChoiceControlsSource" anchor-id="rate-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'score', t: 'rate', label: '评分', initialValue: 0, allowHalf: true },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElRate 属性](https://element.eleme.cn/#/zh-CN/component/rate)

| 属性                 | 默认值或说明             |
| -------------------- | ------------------------ |
| max                  | 原生 5                   |
| allowHalf            | 原生 false, 是否允许半选 |
| showText / showScore | 显示文字或分数           |
| disabled             | 只展示现有值, 不允许修改 |

## 插槽

当前没有实现 `itemSlots` 透传入口, 使用字段 `slots` 添加自定义说明

## 进阶示例

只读展示设置 `disabled: true`、`showScore: true`, 并提供数值初始值

## 注意事项

不提供 ElementPlus 新版的评分清空扩展; 无评分与 0 分是否视为同一状态由业务约定决定

## 相关文档

- [Slider](./slider.md)
- [通用字段属性](../shares/share-props.md)
