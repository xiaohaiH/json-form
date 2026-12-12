# 实现原理

本页说明 ElementUI 适配包已实现的数据流, 不要求业务代码依赖内部组件结构

## 从配置到控件

```text
HForm 接收 model 或 backfill
  → core useWrapper 管理 query、字段注册和搜索
  → HGroup 将 config 转为字段列表
  → 根据 t 查找 ElementUI 适配组件
  → usePlain 管理字段值、依赖和选项
  → ElFormItem + Element UI 控件渲染
```

数组配置通过 `field` 指定路径; 对象配置将对象键写入 field; 未提供字段的 Group 只负责布局, 不会自动把数组下标作为提交字段

## Vue 2 响应式

`model` 指向业务响应式对象; 字段通过 `plain.change()` 参与值同步; 对新属性使用 `this.$set`, 数组使用 `splice` 或整体替换, 不依赖 Vue 3 Proxy 行为

深层路径、别名和多字段的处理属于 core 契约, 自定义控件优先复用 `usePlain`, 不再复制一套状态同步逻辑

## 数据源与依赖

`options` 提供静态选项; `getOptions(callback, query, option)` 提供异步选项, 通过 callback 写入结果; `dependFields` 用于清理失效值, `optionsDependFields` 用于刷新选项

选项与值是两条不同的数据流, 不应仅更新下拉候选却保留已失效的选中值; 网络请求的取消和竞态处理保留在业务代码中

## 校验与提交

ElForm 的 `rules` 校验由 `HForm.validate()` 调用; core 的 `search()` 则处理字段 validator、容器 validator 和查询数据整理; 正常提交应显式校验, 通过后才发送请求

重置通过 core 逆序处理已注册字段, 适配层再清理 Element UI 校验提示; 不用直接修改 DOM 或重新挂载整个表单来模拟重置

## 插槽与扩展

Vue 2 插槽渲染使用组件选项对象与 `render(h)`; `h` 的第二个参数区分 `props`、`attrs` 和 `on`; 具体可用的透传插槽由组件模板决定, 不是直接复制 ElementPlus 的插槽清单

动态分组已导出 `HDynamicGroup`, 但当前内部控件映射没有自动注册该名称, 使用前显式调用 `registerComponent('dynamic-group', HDynamicGroup)`

## 文档预览的版本隔离

VitePress 使用 Vue 3 渲染文档; Vue 2.7、Element UI 与 json-form-el 仅在 sandbox iframe 内运行; 优先预览本站构建时读取的工作区 UMD 产物, 没有产物时回退至已发布版本; 构建或启动文档前执行 `pnpm build:el`, 组件源码更新后需重启文档服务以读取新产物

不将 Vue 2 组件直接导入 VitePress 页面, 不为文档预览修改 core 或适配组件

## 相关文档

- [组合式 API](../advanced/composables.md)
- [通用字段属性](../shares/share-props.md)
- [通用字段插槽](../shares/share-slots.md)
