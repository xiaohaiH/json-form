# Radio 单选框

基于 Element UI `ElRadio`, 表示一个可选值

## 适用场景

只有一个独立单选项时使用; 多个互斥选项通常使用 [RadioGroup](./radio-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="ChoiceControlsSource" anchor-id="radio-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'category', t: 'radio', label: '类别', contentProps: { label: 'general' }, itemSlots: { default: { render: (h) => h('span', '普通类别') } } },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElRadio 属性](https://element.eleme.cn/#/zh-CN/component/radio)

| 属性               | 说明                                 |
| ------------------ | ------------------------------------ |
| contentProps.label | 当前单选项代表的值                   |
| type               | radio 或 button                      |
| cancelable         | 是否允许再次点击取消, 默认 undefined |

## 插槽

`itemSlots.default` 定义文字, 避免将显示文本误作选中值

## 进阶示例

追加 `cancelable: true` 后, 点击已选中的选项可以取消; 业务规则应允许对应空值

## 注意事项

字段顶层 label 是表单标签; 选中值放在 `contentProps.label`; 不使用 ElementPlus 新版的独立 value 写法

## 相关文档

- [RadioGroup](./radio-group.md)
- [通用字段插槽](../shares/share-slots.md)
