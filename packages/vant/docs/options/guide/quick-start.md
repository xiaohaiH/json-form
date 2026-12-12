# 快速上手

先完成 [安装与样式引入](./introduction.md), 再将下面的完整 SFC 复制到 Vue 3 项目; 不依赖全局组件注册或真实接口

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/quick-start.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="quick-start-sfc-source" />

## 数据与配置

使用 `:model="model"` 传递响应式对象, `:config="config"` 传递 `defineOption` 配置; 输入改变会更新同一个对象, 不需要监听 `update:modelValue`

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' },
]);
```

## 校验与提交

- `rules` 写在字段配置上, 对应 Vant `FieldRule[]`
- `VanButton` 使用 `native-type="submit"` 时, 由 Vant 完成校验后触发 `HForm` 的 `submit`
- 手动校验应使用 `await formRef.value.validate()`, 成功时 Promise 完成且无布尔返回值, 失败时拒绝; 不要用 `if (await validate())` 判断成功
- 非提交按钮显式设置 `native-type="button"`, 避免误触发表单提交

## 重置

调用 `formRef.value.reset()` 将字段恢复到 `initialValue` 或 `defaultValue`, 并清除校验提示; 需要默认内容时显式设置初始值, 不要假定会回到组件挂载前的任意外部数据

## 动态属性

`defineOption` 也支持函数配置, 按当前 `query` 计算禁用、隐藏或占位文案; 函数应只产生配置, 不在里面发送请求

```ts
const config = defineOption(({ query }) => [
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' },
    { field: 'note', t: 'input', label: '备注', placeholder: '先填写姓名', disabled: !query.name },
]);
```

## 相关文档

- [HForm](./form.md): 方法、事件和插槽
- [通用字段插槽](../shares/share-slots.md): 自定义输入与透传插槽
- [示例汇总](/examples/index): 联动、人员回填和分组
