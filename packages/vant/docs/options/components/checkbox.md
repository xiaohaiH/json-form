# Checkbox 复选框

通过 Vant Checkbox 与 Field 渲染单个勾选项

## 适用场景

使用 `t: 'checkbox'` 表示同意协议等布尔状态; 多选列表使用 [CheckboxGroup](./checkbox-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="checkbox-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([{ field: 'agree', t: 'checkbox', label: '同意协议', initialValue: false }]);
```

## Props

原生接口见 [Vant Checkbox](https://vant.pro/vant/#/zh-CN/checkbox), 以下说明封装层的配置方式

支持 [通用字段属性](../shares/share-props.md); `checkboxProps`、`checkboxOn`、`checkboxSlots` 分别传给底层 Checkbox 的属性、事件与插槽, 不使用 ElementPlus 的 `itemProps`

## 插槽

`checkboxSlots.default` 可提供文本, `checkboxSlots.icon` 可自定义图标; 参数包含 `{ props, plain }` 和 Vant 原生参数

## 进阶示例

```ts
import { defineOption } from '@xiaohaih/json-form-vant';
import { h } from 'vue';

const config = defineOption([
    { field: 'agree', t: 'checkbox', label: '协议', checkboxProps: { shape: 'square' }, checkboxSlots: { default: () => h('span', '我已阅读协议') } },
]);
```

## 注意事项

当前 Checkbox 模板仅转发 `checkboxSlots`, 不转发 Field 的通用 `slots`; 布尔值与多选数组不要混用; Field 的 `required` 标记不等于校验规则

## 相关文档

- [CheckboxGroup](./checkbox-group.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
