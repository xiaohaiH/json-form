# 简介

`@xiaohaih/json-form-plus` 用 JSON 配置渲染 Element Plus 表单; 你只需要描述字段类型、标签和组件属性, `HForm` 会创建对应的 Element Plus 表单项

这份文档面向已经在使用 Vue 3 的应用开发者; 第一次使用时, 建议按"安装 → [快速上手](./quick-start.md) → [HForm](./form.md) → 配置项"的顺序阅读

## 使用前准备

项目需要 Vue 3 和 Element Plus; `@xiaohaih/json-form-plus` 不会替你安装或引入它们

```bash
pnpm add @xiaohaih/json-form-plus vue element-plus
```

在应用入口(通常是 `src/main.ts`)引入 Element Plus 的样式:

```ts
import 'element-plus/dist/index.css';
```

如果项目已经按需引入 Element Plus, 请保持现有的按需引入和样式配置即可

## 两个核心概念

- `HForm`: 表单容器, 接收表单数据和字段配置, 渲染为 `ElForm` 与对应的 Element Plus 组件
- `defineOption`: 帮助 TypeScript 推断配置类型的函数

最常用的配置是数组形式:

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import BasicFormSource from '../../vue-components/examples/basic-form.vue?raw';
</script>

### 预览

<SfcPlayground :source="BasicFormSource" anchor-id="basic-form-sfc-source" />

上例会渲染一个 `ElInput`, 输入值保存到表单数据的 `name` 字段; `t` 用来指定要渲染的组件; 可用值和各自的属性请从左侧"配置项"继续查阅

点击"编辑代码"可编辑完整 Vue SFC; 输入可运行的 JavaScript SFC 后, 上方预览会立即更新

## 接下来做什么

- 想先跑通一个可提交、可校验的表单: 阅读 [快速上手](./quick-start.md)
- 想了解 `HForm` 的数据传递、校验和重置: 阅读 [HForm](./form.md)
- 想查某个输入控件的专属属性: 在"配置项"中选择对应控件

## 通过 CDN 使用

CDN 方式适合快速试用, 不建议作为生产项目的默认集成方式; 浏览器环境需使用 `0.1.11` 或更高版本

```html
<script src="//unpkg.com/@xiaohaih/json-form-plus@latest"></script>

<script>
    const { HForm, defineOption } = JSONForm;

    const config = defineOption([
        {
            field: 'age',
            t: 'input-number',
            label: '年龄',
        },
    ]);
</script>
```
