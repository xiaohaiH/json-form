# 简介

`@xiaohaih/json-form-el` 用 JSON 配置创建 Element UI 表单; 面向现有 Vue 2 应用, 不与 `@xiaohaih/json-form-plus` 混用

## 使用前准备

本站示例基于 Vue 2.7.16 和 Element UI 2.15.14; Vue 2.7 内置 Composition API, 不需要额外安装 `@vue/composition-api`; 更早的 Vue 2 应用需要自行配置该插件并验证实际依赖版本

```bash
pnpm add @xiaohaih/json-form-el vue@2.7.16 element-ui@2.15.14
```

在应用入口引入 Element UI 样式, 保持项目已有的组件注册或按需引入方案:

```ts
import 'element-ui/lib/theme-chalk/index.css';
```

## 两个核心概念

- `HForm`: 接收表单数据和字段配置, 创建 `ElForm` 与具体控件
- `defineOption`: 帮助 TypeScript 推断配置类型, 不是另一套运行时表单引擎

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import BasicFormSource from '../../vue-components/examples/basic-form.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="BasicFormSource" anchor-id="introduction-basic-form-sfc-source" />

数组配置使用 `field` 指定提交字段; 表单数据通过 `:model="query"` 传入, Vue 2 下新增对象键请使用 `this.$set` 或在 `data()` 中预先声明

## 与 ElementPlus 的差异

- 使用 Vue 2 的 `value` / `input` 事件和 `on` 事件配置, 不是 `modelValue` / `update:modelValue`
- 单选、复选选项沿用 Element UI 2 的 `label` 值语义
- 日期格式使用 `yyyy-MM-dd`, 不使用 ElementPlus 的日期格式标记
- 动态分组需要显式注册, 见 [DynamicGroup](../components/dynamic-group.md)
- 不提供 `select-v2`、`input-otp`、`input-tag`、`mention`、`segmented` 等 ElementPlus 专属控件

## 接下来做什么

- [快速上手](./quick-start.md): 跑通校验、提交和重置
- [HForm](./form.md): 明确数据模式与公开方法
- [通用字段属性](../shares/share-props.md): 默认值、联动和数据源
- [示例汇总](/examples/index): 查看全部可编辑示例
