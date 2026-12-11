# 实现原理

本页解释 json-form-plus 如何把字段配置转换为可交互的 Element Plus 表单; 它面向已经能使用 `HForm` 和 `defineOption` 的开发者; 日常业务仍以 [快速上手](./quick-start.md) 和 [HForm](./form.md) 为主

## 一张图理解数据流

```text
config + model / backfill
            │
            ▼
        HForm 容器
            │  解析配置、维护表单级状态
            ▼
       useWrapper
            │  提供 query、字段注册、搜索和重置能力
            ▼
      字段组件(input、select ...)
            │  将字段配置转为单字段状态
            ▼
        usePlain
            │
            ├── checked  ⇄  query[field]
            ├── options / getOptions → finalOption
            └── depend / hooks / validator
```

`HForm` 是协调者; 每个字段组件负责自己的渲染; `useWrapper` 与 `usePlain` 分别管理表单级和字段级状态; 它们共享同一份 `query`, 因此一次输入可以被依赖字段、校验和提交流程感知

## 从配置到字段

下面的数组配置会生成两个字段组件; 数组写法显式声明 `field`, 也是推荐形式

```vue
<template>
    <HForm :config="config" :model="model" />
</template>

<script setup>
import { defineOption, HForm } from '@xiaohaih/json-form-plus';
import { reactive } from 'vue';

const model = reactive({ name: '', role: 'member' });
const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
    },
    {
        field: 'role',
        t: 'select',
        label: '角色',
        options: [
            { label: '普通成员', value: 'member' },
            { label: '管理员', value: 'admin' },
        ],
    },
]);
</script>
```

`t` 决定要渲染的内置字段组件; 字段组件会读取通用字段属性和控件专属属性, 再交给对应的 Element Plus 控件

::: details 配置在运行时关注的核心结构

```ts
interface FieldConfig {
    field: string;
    t: string;
    initialValue?: unknown | ((context: { query: Record<string, unknown> }) => unknown);
    defaultValue?: unknown | ((context: { query: Record<string, unknown> }) => unknown);
    options?: unknown[];
    getOptions?: (callback: (options: unknown[]) => void, query: Record<string, unknown>) => void | Promise<void>;
}
```

实际可用属性会随 `t` 推导; 请以对应组件的类型提示为准

:::

## `model`、`backfill` 与 `query`

`useWrapper` 创建 `query` 作为表单内部的响应式数据:

- 使用 `model` 时, `query` 与外部对象同步, 适合新增和编辑表单; 字段变化不会自动触发 `@search`
- 使用 `backfill` 时, `query` 保存内部编辑状态; 调用 `search()` 后才通过 `@search` 把当前表单数据的浅拷贝交给外部, 适合筛选表单
- `realtime` 只作用于 `backfill` 流程: 字段变化后会自动执行搜索流程

```text
用户输入
   │
   ▼
plain.checked
   │
   ▼
query[field]
   │
   ├── model: 同步给外部对象
   └── backfill: 等待 search() / realtime 后通过 @search 输出
```

## 字段状态、默认值与联动

`usePlain` 为每个字段创建 `checked`: 它是字段值和 `query[field]` 之间的双向桥梁; 设置 `fields` 时, 一个控件会按数组顺序读写多个字段

初始化时, `initialValue` 的优先级高于 `defaultValue`; 重置时优先回到 `initialValue`, 没有时再使用 `defaultValue`; 字段注册到容器后, 容器可以统一重置全部字段

联动在字段级发生:

```text
province 变化
   │
   ▼
city 的 depend / dependFields 监听到变化
   │
   ├── 默认重置 city 的值
   └── optionsDepend: true 时, 重新执行 city.getOptions()
```

不要在 `dependChange` 钩子中重复重置或重复请求数据源; 这些是 `depend` 和 `optionsDepend` 已经提供的默认行为; 钩子更适合补充业务状态或埋点, 详见 [通用字段属性](../shares/share-props.md#字段钩子-hooks)

## 数据源如何生效

字段可同时声明静态 `options` 和动态 `getOptions`:

```text
options ────────────────┐
                         ├── finalOption ──► Element Plus 控件
getOptions → remoteOption┘
```

`getOptions` 通过 `callback` 返回的数据会写入 `remoteOption`; 当远程数据非空时, 字段使用它作为最终数据源; 调用期间 `loading` 为 `true`, 可供控件展示加载状态

## 校验、搜索与重置

调用 `HForm` 暴露的 `search()` 时, 容器会依次收集字段级 `validator`, 再执行表单级 `validator`:

```text
search()
   │
   ▼
字段 validator
   │  失败: toast(message), 停止
   ▼
表单 validator
   │  失败: toast(message), 停止
   ▼
@search(getQuery())
```

这与 Element Plus 的 `validate()` 不同: `validate()` 处理 `ElForm` / `rules` 校验; `search()` 处理 json-form 的查询与提交流程; 需要两者时, 通常先 `await validate()`, 再调用 `search()` 或读取 `getQuery()`

## 何时查看进阶 API

如果你只是配置现有控件, 停留在 `HForm`、字段配置和 slots 即可; 以下情况再阅读 [进阶组合式 API](../advanced/composables.md):

- 编写新的 UI 适配器或自定义字段控件;
- 需要把字段状态接入非 Element Plus 组件;
- 需要实现自己的表单容器或数据协调逻辑
