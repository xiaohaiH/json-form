# 简介

`@xiaohaih/json-form-vant` 使用 JSON 配置创建 Vant 表单; 你提供字段类型、标签、数据源和校验规则, `HForm` 负责渲染字段与管理表单数据

## 使用前准备

本文档的交互预览使用 Vue 3 和 Vant 4; 包的 Vant 3 兼容项会单独标注, 不代表所有 Vant 4 组件都能在 Vant 3 中运行

```bash
pnpm add @xiaohaih/json-form-vant vue vant
```

在应用入口引入 Vant 样式; 已配置按需样式加载的项目沿用原配置即可

```ts
import 'vant/lib/index.css';
```

## 两个核心概念

- `HForm`: 接收 `:model` 和 `:config`, 创建 Vant Form 及字段组件
- `defineOption`: 辅助 TypeScript 推断配置, 不替代响应式状态管理

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/basic-form.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="introduction-sfc-source" />

字段用 `field: 'name'` 对应 `model.name`, 用 `t: 'input'` 选择输入框; 数组配置是本指南的首选写法; 请勿将 `HForm` 写成默认 `v-model`, 它使用 `model` 而非 `modelValue` 属性

## 在线预览说明

点击"编辑代码"可修改完整 JavaScript Vue SFC, 支持 `vue`、`vant` 和 `@xiaohaih/json-form-vant` 三个模块; 预览在独立 iframe 中运行, 支持重置和主题同步

示例的布局类由 UnoCSS 提供; 非 UnoCSS 项目复制后需替换为等效样式, 不影响字段本身的 Vant 功能

文档构建会优先嵌入本地 `dist/index.umd.js`; 没有产物时回退至 CDN 上的已发布版本; 本地验证最新实现前先运行 `pnpm build:vant`, 再启动文档; Vue、Vant 和 UnoCSS 的预览依赖仍需网络访问

## 接下来做什么

- [快速上手](./quick-start.md): 提交、校验与重置
- [HForm](./form.md): 表单接口与事件
- [通用字段属性](../shares/share-props.md): 初始值、联动与数据源
- [示例汇总](/examples/index): 全部可编辑示例
