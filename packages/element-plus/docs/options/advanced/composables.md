# 进阶组合式 API

`usePlain` 与 `useWrapper` 由 `@xiaohaih/json-form-core` 导出, 是 json-form 的底层组合式 API; 内置 Element Plus 字段和 `HForm` 正是基于它们实现的

它们适合编写控件适配器、表单容器或复杂自定义字段; 普通业务表单应优先使用 `HForm`、配置项和 slots; 先阅读 [实现原理](../guide/implementation.md) 有助于理解本页

## 职责边界

| API          | 管理范围 | 核心职责                                                  |
| ------------ | -------- | --------------------------------------------------------- |
| `usePlain`   | 单个字段 | 字段值、默认值、依赖、选项数据源、字段校验与字段级状态    |
| `useWrapper` | 整个表单 | `query`、字段注册、字段数据源汇总、搜索、重置与上下文注入 |

```text
useWrapper
    │ provide 表单上下文
    ▼
usePlain(每个字段各一份)
    │ register 字段能力
    ▼
useWrapper.child / query / options
```

`useWrapper` 在创建时会提供表单上下文; 同一表单中的 `usePlain` 会自动取得该上下文并注册自身; 两者都应在组件的同步 `setup()` 中调用, 以便 Vue 自动清理监听和注册关系

## `usePlain`: 管理字段状态

`usePlain` 接收字段 props(至少包含 `field` 与 `query`), 返回字段状态和操作方法; 内置控件通常将 `plain.checked` 直接绑定到 Element Plus 组件

```ts
import { usePlain } from '@xiaohaih/json-form-core';

const plain = usePlain(props);

// 与 query[field] 双向同步
plain.checked.value = 'member';

// 获取动态选项; 通常由初始化、联动或控件交互自动触发
await plain.getOptions('other');

// 当前控件应渲染的选项: 远程数据优先, 随后是静态 options
const options = plain.finalOption.value;
```

### 最常用的返回值

| 成员                                | 类型              | 用途                                            |
| ----------------------------------- | ----------------- | ----------------------------------------------- |
| `checked`                           | 可写 Computed Ref | 绑定当前字段值; `fields` 场景下值为数组         |
| `finalOption`                       | Computed Ref      | 控件应使用的数据源, 已处理静态与远程选项优先级  |
| `loading`                           | Ref               | 动态数据源的加载状态                            |
| `getOptions`                        | 函数              | 主动刷新动态数据源                              |
| `change`                            | 函数              | 更新字段值, 并遵循容器的实时搜索策略            |
| `search`                            | 函数              | 直接触发表单搜索流程                            |
| `reset`                             | 函数              | 按 `initialValue` / `defaultValue` 重置当前字段 |
| `globalReadonly` / `globalDisabled` | Ref               | 读取表单级只读与禁用状态                        |

::: details `usePlain` 的精简类型

```ts
interface PlainExpose {
    checked: { value: unknown };
    finalOption: { value: unknown[] };
    loading: { value: boolean };
    getOptions: (trigger: 'initial' | 'depend' | 'other') => Promise<void>;
    change: (value: unknown) => void;
    search: () => void;
    reset: (query?: Record<string, unknown>) => void;
    globalReadonly: { value: boolean };
    globalDisabled: { value: boolean };
}
```

完整泛型、远程选项回调参数和字段 hooks 由 `@xiaohaih/json-form-core` 的类型导出; 使用时优先让 TypeScript 从 `props` 推导

:::

### 自定义字段的最小结构

自定义字段应复用传入的字段 props, 而不是复制一份独立的 `query`; 以下示意把字段状态连接到一个输入控件:

```vue
<template>
    <ElInput
        v-model="plain.checked.value"
        :disabled="plain.globalDisabled.value"
        :readonly="plain.globalReadonly.value"
    />
</template>

<script setup lang="ts">
import { usePlain } from '@xiaohaih/json-form-core';

const props = defineProps<FieldProps>();
const plain = usePlain(props);
</script>
```

`FieldProps` 应复用你的字段组件 props 类型, 其中必须包含 json-form 的通用字段属性; 需要完整替换字段结构时, 优先查看 [`custom-render`](../components/custom-render.md), 而不是自行实现字段的属性绑定、事件处理和注册逻辑

## `useWrapper`: 管理表单状态

`useWrapper` 接收表单级 props, 维护内部 `query`, 并自动把上下文提供给子字段; `HForm` 适配器会基于它实现 Element Plus 的表单实例和公开方法

```ts
import { useWrapper } from '@xiaohaih/json-form-core';

const wrapper = useWrapper(props, { formRef });

// 读取当前表单数据的浅拷贝, 不直接修改内部 query
const query = wrapper.getQuery();

// 执行字段 validator 与表单 validator; 通过后触发 onSearch
await wrapper.search();

// 逆序重置已注册字段
wrapper.reset();
```

### 最常用的返回值

| 成员              | 用途                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| `query`           | 表单内部响应式数据; `model` 模式下与外部对象同步; `backfill` 模式下用于编辑筛选条件并输出搜索数据 |
| `getQuery()`      | 返回当前数据的浅拷贝; 嵌套对象和数组仍共用引用                                                    |
| `search()`        | 运行 json-form 校验并触发 `onSearch`                                                              |
| `reset()`         | 逆序重置所有已注册字段, 保证动态字段的父子重置顺序                                                |
| `validateToast()` | 只运行 json-form 的自定义校验并返回失败消息, 不触发搜索                                           |
| `child`           | 已注册字段的内部能力集合, 仅用于容器/适配器实现                                                   |
| `wrapperInstance` | 提供给字段的上下文, 包含注册、搜索与数据源协调能力                                                |

::: details `useWrapper` 的精简类型

```ts
interface WrapperExpose {
    query: { value: Record<string, unknown> };
    getQuery: () => Record<string, unknown>;
    search: () => Promise<void>;
    reset: (target?: Record<string, unknown>) => void;
    validateToast: () => string | void | Promise<string | void>;
    child: unknown[];
    wrapperInstance: unknown;
}
```

`wrapperInstance` 的注册与同步方法用于框架协调; 业务代码不应绕过字段配置直接修改其中的 `options` 或调用更新前后的内部方法

:::

## 典型扩展场景

| 场景                           | 建议入口                                                                                              |
| ------------------------------ | ----------------------------------------------------------------------------------------------------- |
| 用新的视觉控件替换现有输入控件 | 在自定义字段中使用 `usePlain`, 绑定 `checked`、`finalOption` 与全局禁用状态                           |
| 为字段实现远程搜索、级联数据源 | 使用配置中的 `getOptions`、`depend`、`optionsDepend`; 只有需要控件级交互时才调用 `plain.getOptions()` |
| 为另一套 UI 库实现整套表单适配 | 以 `useWrapper` 构建容器, 再让每个字段组件使用 `usePlain`                                             |
| 改写单个字段布局               | 先使用 `slots` 或 `custom-render`; 只有现有属性、事件和插槽无法满足需求时再实现字段组件               |

## 不建议依赖的细节

- 不要直接修改 `wrapperInstance.options`、`child` 或字段注册列表; 它们用于容器协调
- 不要在业务页手动拼装字段注册流程; 使用 `HForm` 可以获得正确的挂载、卸载与动态字段处理
- 不要把 `usePlain` 返回对象跨组件长期缓存; 字段卸载后其中的监听与注册关系会被清理

需要回到常规使用方式时, 请继续阅读 [HForm](../guide/form.md)、[通用字段属性](../shares/share-props.md) 与 [通用字段插槽](../shares/share-slots.md)
