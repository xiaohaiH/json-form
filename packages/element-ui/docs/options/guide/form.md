# HForm 表单容器

`HForm` 基于 `ElForm` 创建字段, 复用 core 的数据管理、校验、搜索和重置能力

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import FormSlotsSource from '../../vue-components/examples/form-slots.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="FormSlotsSource" anchor-id="form-slots-sfc-source" />

## Props

除 [ElForm 原生属性](https://element.eleme.cn/#/zh-CN/component/form) 外, 常用属性如下:

| 属性              | 类型             | 默认值    | 说明                                                      |
| ----------------- | ---------------- | --------- | --------------------------------------------------------- |
| config            | 数组、对象或函数 | -         | 字段配置, 函数接收 `{ query, wrapper, formRef }`          |
| model             | 对象             | -         | 直接绑定外部表单数据, 使用 `:model` 传递                  |
| backfill          | 对象             | -         | 将数据回填到内部 query, 通过搜索事件取得整理后的结果      |
| shallowWatchModel | boolean          | false     | 浅监听 model, 用于批量回填时避免逐项触发依赖重置          |
| realtime          | boolean          | undefined | backfill 模式下控制是否实时触发搜索                       |
| readonly          | boolean          | undefined | 表单级只读状态                                            |
| disabled          | boolean          | undefined | 表单级禁用状态                                            |
| validator         | 函数             | undefined | core 搜索校验流程中的自定义校验, 不能替代 ElForm 的 rules |
| toast             | 函数             | undefined | core 校验失败时的提示处理                                 |

`datum` 是旧配置别名, 新代码使用 `config`; 不要同时提供互相冲突的 `model` 和 `backfill`

## 数据模式

### model

输入直接同步到外部响应式对象; 优先用于填写与提交表单; 本站示例均使用此模式, 通过 `validate()` 显式执行 ElForm 校验

### backfill

core 维护内部 query 并同步回填; `search()` 完成 core 校验流程后发出 `search` 事件, `getQuery()` 返回整理后的查询对象; 只有该模式才结合 `realtime` 讨论自动搜索

## 事件

| 事件           | 参数                           | 说明                                                      |
| -------------- | ------------------------------ | --------------------------------------------------------- |
| search         | query                          | core 搜索流程完成后的查询结果                             |
| backfillChange | backfill、oldBackfill、wrapper | 当前实现按 camelCase 读取此监听器, 回填数据发生变化时调用 |
| validate       | Element UI 原始参数            | 由 ElForm 触发的字段校验事件                              |

字段控件事件放在配置项的 `on` 中; 不使用 ElementPlus 风格的 `onChange` 顶层属性来替代 Vue 2 事件配置; 当前实现没有对外发出 `reset` 或 `field-change` Vue 事件, 重置后的业务操作放在调用 `reset()` 的方法中

## 插槽

- `prepend`: 字段前内容
- 默认插槽: 字段后内容, 常用于提交和重置按钮

两者均提供 `{ props, wrapper }`; 这是表单插槽, 与字段的 `slots`、`itemSlots` 不同

## 暴露方法

| 方法                            | 用途                                         |
| ------------------------------- | -------------------------------------------- |
| validate(callback?)             | 调用 ElForm 全表校验, 不传回调时返回 Promise |
| validateField(props, callback?) | 校验指定 ElForm 字段                         |
| clearValidate(props?)           | 清理校验提示                                 |
| reset()                         | 通过 core 重置表单字段                       |
| search()                        | 触发 core 搜索流程                           |
| getQuery()                      | 读取整理后的查询数据                         |

不要把 `validate()` 与 `search()` 视为同一套校验; 原生 `rules` 校验应显式调用 `validate()`, 业务提交自行处理成功与失败; `reset()` 也不等同于只调用 `ElForm.resetFields()`

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [通用字段插槽](../shares/share-slots.md)
- [实现原理](./implementation.md)
