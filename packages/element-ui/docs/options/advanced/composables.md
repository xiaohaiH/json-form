# 组合式 API

面向自定义字段、容器或 UI 适配器开发; 普通业务表单优先使用 [HForm](../guide/form.md), 不必直接调用核心钩子

## 职责边界

- `usePlain`: 管理单个字段的值、选项、默认值、依赖与注册
- `useWrapper`: 管理整个表单的 query、搜索、校验和重置
- ElementUI 适配层: 将状态映射到 Vue 2 的 `value` / `input`, 创建 ElFormItem 并处理原生校验

core 不依赖 Element UI

## usePlain

```ts
import { usePlain } from '@xiaohaih/json-form-core';

// 在自定义字段的 setup 中调用, props 应沿用 core 的字段属性定义
const plain = usePlain(props);
plain.change('新值');
plain.getOptions('other');
```

片段展示调用位置与核心方法, 不是可独立执行的完整组件; 完整字段还需要正确的 props 定义、父级表单上下文和渲染逻辑

| 成员                         | 用途               |
| ---------------------------- | ------------------ |
| checked.value                | 当前字段值         |
| loading.value                | 异步选项加载状态   |
| finalOption.value            | 最终选项           |
| change(value)                | 同步字段值         |
| getOptions(trigger, option?) | 更新远程选项       |
| reset()                      | 恢复初始值或默认值 |
| search()                     | 触发容器搜索       |
| globalDisabled.value         | 表单级禁用状态     |
| globalReadonly.value         | 表单级只读状态     |

不要在子组件中直接维护另一份 query 副本, 也不要绕开字段注册再手写搜索与重置链路

## useWrapper

```ts
import { useWrapper } from '@xiaohaih/json-form-core';

// 自定义容器的 setup 中调用, props 应沿用 core 的容器属性定义
const wrapper = useWrapper(props, {
    onSearch(query) {
        console.warn('查询数据', query);
    },
});
```

`query` 是响应式引用, 方法通过 `getQuery()` 获取整理后的数据; `search()` 执行 core validator 流程, 不自动替代任意 UI 框架的原生 rules 校验

## Vue 2 适配注意事项

- Vue 2.7 内置 Composition API, 组件可从 Vue 或 vue-demi 获取对应 API, 但不能同时加载另一套 Vue 3 运行时
- 渲染函数用 `h(Component, { props: {}, on: {} })`, 不使用 Vue 3 扁平事件 props
- 动态新增属性与数组更新遵循 Vue 2 响应式约束
- 扩展类型通过公开的 `registerComponent` 注册, 不修改内部组件映射对象

## 不建议依赖的细节

不要绑定到内部 watch 数量、组件 DOM 层级、私有 Ref 名称或内部字段注册数组; 测试自定义扩展时断言用户可观察行为, 不仅为测试导入而抽取局部业务函数

## 相关文档

- [实现原理](../guide/implementation.md)
- [通用字段插槽](../shares/share-slots.md)
- [全部示例](/examples/index)
