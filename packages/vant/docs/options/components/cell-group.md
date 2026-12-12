# CellGroup 单元格分组

在 Group 配置外层使用 Vant CellGroup 包装, 不改变数据写入路径

## 适用场景

使用 `t: 'cell-group'` 对移动端表单字段进行视觉分组; 不需要分组外观时使用普通 Group

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/nested-groups.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="cell-group-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { t: 'cell-group', title: '个人信息', inset: true, config: [{ field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' }] },
]);
```

## Props

原生接口见 [Vant CellGroup](https://vant.pro/vant/#/zh-CN/cell#cellgroup-props)

除 `config` 和分组能力外, `title`、`inset`、`border` 等 Vant CellGroup 属性直接写在配置项上; 不是 `cellGroupProps` 包装对象

## 插槽

`slots.title` 可提供自定义标题, 参数包含 `query`、`wrapper`; 同时支持分组 `prepend`、`append` 插槽; 不使用通用字段的 `slots.input`

## 进阶示例

`config` 可用函数根据当前数据产生字段; 标题等静态外观不需要虚构 `field` 或新增数据对象

## 注意事项

CellGroup 只负责外观和布局, 不自动创建嵌套字段, 不独立执行校验; 整组条件显示由配置函数决定

## 相关文档

- [Group](./group.md)
- [DynamicGroup](./dynamic-group.md)
- [示例汇总](/examples/index)
