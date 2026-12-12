# 快速上手

先完成 [安装与样式引入](./introduction.md), 再将以下 SFC 放入 Vue 2.7 应用

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import QuickStartSource from '../../vue-components/examples/quick-start.vue?raw';
</script>

## 完整示例

<SfcPlayground :source="QuickStartSource" anchor-id="quick-start-sfc-source" />

1. 未填写时点击提交, 验证姓名与部门的校验提示
2. 填写后提交, 仅展示成功状态, 不发送请求
3. 点击重置, 恢复字段初始值并清理校验提示

## 配置如何对应表单数据

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' },
]);
```

`field: 'name'` 对应 `query.name`; `t: 'input'` 对应封装后的 `HInput`; 配置对象中的控件属性采用 camelCase, 模板绑定采用 kebab-case

## 提交与重置

在 Options API 方法中通过 `this.$refs.form.validate()` 调用 Element UI 校验; 不传回调时返回 Promise, 校验失败时应捕获拒绝, 不继续处理提交

`HForm` 不会自动渲染操作按钮, 使用默认插槽自行添加; 重置用 `reset()`, 清理提示用 `clearValidate()`; 需要程序化搜索时再调用 `search()`, 不将普通提交与自动搜索混为一谈

## Vue 2 注意事项

- 使用 `:model`, 不使用 `v-model:model`
- 用 `data()` 声明字段, 更新新属性使用 `this.$set`
- Vue 2 渲染函数的事件写在 `on: { input: ... }`, 组件属性写在 `props` 内
- 在线示例只编译普通 JavaScript SFC; 本地应用可以沿用其已有的 TypeScript 或 JSX 构建链路

## 相关文档

- [HForm](./form.md)
- [通用字段属性](../shares/share-props.md)
- [通用字段插槽](../shares/share-slots.md)
