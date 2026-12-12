# 进阶组合式 API

普通业务表单优先使用 `HForm` 与 `defineOption`; 只有开发自定义字段或适配器时, 才需要直接使用 core 的 `usePlain` 和 `useWrapper`

## 职责边界

- core 管理数据、依赖、字段注册与搜索, 不依赖 Vant
- Vant 适配层负责 Field、弹窗、控件事件和透传插槽
- 示例负责本地模拟请求、取消、回填策略与业务校验

不要把仅一个页面使用的业务函数, 为测试导入或假想复用抽成公共模块

## usePlain

```ts
import { usePlain } from '@xiaohaih/json-form-core';

// 在组件 setup 中调用, props 应符合 core 的字段契约
const plain = usePlain(props);
```

常用成员:

| 成员                               | 用途                               |
| ---------------------------------- | ---------------------------------- |
| `checked`                          | 字段当前值, Ref 或 ComputedRef     |
| `change(value)`                    | 更新值并参与 core 搜索流程         |
| `finalOption`                      | 最终展示的数据源                   |
| `loading`                          | 获取选项的状态                     |
| `getOptions(trigger?, context?)`   | 主动重新获取选项                   |
| `reset()`                          | 恢复初始值或默认值                 |
| `globalDisabled`、`globalReadonly` | 表单级状态, 自定义控件需要主动应用 |

这些成员在已有字段插槽中已通过 `plain` 提供, 不必为使用它们重新实现一个字段组件

## useWrapper

```ts
import { useWrapper } from '@xiaohaih/json-form-core';

// formRef 是底层表单实例的响应式引用
const wrapper = useWrapper(props, { formRef });
```

`query` 是内部响应式数据引用, `getQuery()` 返回查询对象副本; `reset()` 协调注册字段重置; `search()` 运行 core 搜索流程; `wrapperInstance` 通过 provider/inject 提供字段注册和数据同步能力

这不是简单替换 `VanForm` 的快捷方式; 自定义容器必须保留注册、注销、重置和校验契约

## 不建议依赖的细节

不要依赖内部 watcher 数量、请求回调顺序、私有变量名称或特定 DOM 结构; 不为给测试直接调用而导出局部函数或改变公共 API

## 相关文档

- [实现原理](../guide/implementation.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
