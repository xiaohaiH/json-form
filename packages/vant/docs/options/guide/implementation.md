# 实现原理

本文解释当前实现如何把 JSON 配置转换为 Vant 表单, 帮助排查值同步、数据源和校验问题; 不是新增 API

## 配置到组件

```text
HForm(:model, :config)
  ├─ useWrapper: 数据模式、字段注册、搜索与重置
  └─ HGroup: 将数组、对象或函数配置转换成渲染列表
      ├─ input → HInput → VanField
      ├─ picker → HPicker → VanField + VanPopup + VanPicker
      └─ dynamic-group → 多行字段 → usePlain
```

`defineOption` 主要提供类型推断; 依赖当前表单值的配置用函数形式, 不需要手动按字段更新配置列表

## 数据模式

- `model`: 直接更新外部响应式对象, 适合编辑表单; 使用 `:model`, 不是默认 `v-model`
- `backfill`: core 内部持有查询数据, 支持回填变化和实时搜索
- `query`: 字段配置函数中拿到的当前数据, 不是新的独立副本

不要同时传递 `model` 与 `backfill` 期望双向同步两套对象

## 字段状态

每个普通字段通过 `usePlain` 管理 `checked`、空值、默认值、联动和选项; 控件交互最终调用 `plain.change` 或更新 `checked`

`initialValue` 优先于 `defaultValue`; 重置不是简单把字段全部赋空; 纯布局 `group` 不应该靠伪造字段或数组下标保存值

## 选项与异步

`finalOption` 优先采用异步结果, 其次采用静态 `options`; 依赖变化可以清空字段并重新请求选项

请求取消、响应乱序和业务回填覆盖仍应由业务示例显式处理; 不要认为 `getOptions` 或配置函数等同于完整的请求管理器; [省市区联动示例](/examples/index#省市区联动) 对延迟回调增加序号和上级值校验

## 两条校验流程

Vant 原生表单提交和 core 搜索不是同一流程

- `VanButton native-type="submit"` → Vant Field `rules` → 校验成功 → `HForm submit`
- core `search()` → 字段注册的 core 校验及表单 `validator` → `search` 事件

`HForm.validate()` 是 Vant Form 的方法代理, 成功返回 `Promise<void>`, 不能根据其返回值是否为真判断成功

## 继续阅读

- [HForm](./form.md)
- [通用字段属性](../shares/share-props.md)
- [进阶组合式 API](../advanced/composables.md)
