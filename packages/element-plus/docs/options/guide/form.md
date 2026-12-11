# HForm 表单组件

`HForm` 根据 `config` 自动创建 `ElForm` 和字段控件, 并支持 `ElForm` 的属性和校验方法

首次使用请先阅读 [快速上手](./quick-start.md)

## 基本用法

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import BasicFormSource from '../../vue-components/examples/basic-form.vue?raw';
import FormSlotsSource from '../../vue-components/examples/form-slots.vue?raw';
</script>

### 预览

<SfcPlayground :source="BasicFormSource" anchor-id="form-basic-sfc-source" />

## 数据传递方式

### model

`model` 适合新增、编辑等需要与外部状态持续同步的场景; 字段值会直接写入传入的对象; 使用 `ref` 时, 提交时读取 `model.value`

传入 `model` 时, 不会因为 `realtime` 或 `@search` 自动触发搜索事件

选择一个字段后异步回填多个字段的完整用法见 [选择人员后回填整张表单](./business-scenarios.md#选择人员后回填整张表单); 示例使用 `Object.assign` 更新同一个 `model`, 包含旧请求取消、错误重试和清空处理

### backfill

`backfill` 适合筛选表单: 外部传入已有的筛选条件, 将它们显示到表单中, 这一过程称为"回填"; 用户修改条件后, 调用 `HForm` 的搜索逻辑才把结果通过 `@search` 交给外部

设置 `realtime` 后, 用户修改字段会自动触发 `@search`; 如果只需要普通的双向数据同步, 请使用 `model`

## Props

除了 [ElForm 自带的 Props](https://element-plus.org/zh-CN/component/form.html#form-attributes) 外, `HForm` 组件还支持以下特定属性:

### config

- 类型: `Array | Function | object`
- 默认: `-`

给表单提供的字段配置; 建议通过 `@xiaohaih/json-form-plus` 导出的 `defineOption` 生成

支持数组、函数和对象三种写法; 推荐使用数组形式: 每项显式声明 `field`, 便于组合和复用配置, 也能获得更稳定的 TypeScript 类型推断

::: details 数组形式(推荐){open}

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
        rules: [{ required: true, message: '不能为空' }],
    },
    {
        field: 'age',
        t: 'input-number',
        label: '年龄',
        placeholder: '请输入',
    },
]);
```

:::

::: details 函数形式

当配置需要根据当前表单数据动态变化时, 传入一个返回配置的函数; 函数参数中的 `query` 是当前表单数据

```ts
const config = defineOption(({ query }) => [
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
    },
    {
        field: 'age',
        t: 'input-number',
        label: '年龄',
        disabled: !query.name,
    },
]);
```

:::

::: details 对象形式(不推荐)

对象的键会自动作为字段名, 因此不需要重复声明 `field`; 当字段固定且配置较短时可以使用, 在深层配置中使用对象方式会导致声明推断失败

```ts
const config = defineOption({
    name: {
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
    },
    age: {
        t: 'input-number',
        label: '年龄',
    },
});
```

:::

### model

- 类型: `object`
- 默认: `-`

与外部同步的表单数据对象; 字段变化会直接写入该对象; 适合新增或编辑表单

### backfill

- 类型: `object`
- 默认: `-`

筛选表单的初始或回填数据; 配合 `@search` 使用; 与 `model` 只需传入其中一个

### realtime

- 类型: `boolean`
- 默认: `-`

是否在字段发生变化后实时触发搜索事件; 仅在使用 `backfill` 时生效

### validator

- 类型: `(query: Record<string, unknown>) => unknown | Promise<unknown>`
- 默认: `-`

搜索事件触发时调用的校验函数(`HForm.search` 方法执行时才触发该校验), 返回值为真且是字符串时会执行 `toast` 方法, 优先调用配置项中的 `validator`, 全部通过后才会调用此方法

::: warning 提示
该方法与 `ElForm.validate`, `ElForm.rules` 是有区别的, 前者是 `HForm` 针对 `query` 进行处理后产生反馈提示, 后者是 `ElForm` 提供的校验
:::

### toast

- 类型: `(msg: string) => void`
- 默认: `-`

`validator` 校验失败时, 产生的提示语

### readonly

- 类型: `boolean`
- 默认: `-`

表单级只读(类似 `Select` 之类没有只读的, 自动改为禁用), `custom-render` 内的组件需要自己主动实现(通过读取 `plain.globalReadonly` 属性读取)

### disabled

- 类型: `boolean`
- 默认: `-`

表单级禁用, `custom-render` 内的组件需要自己主动实现(通过读取 `plain.globalDisabled` 属性读取)

## 暴露方法与状态

### formRef

- `ElForm` 的 `ref` 引用

### config

- `config` 当前表单数据配置(如果是函数, 则是其返回值)

### reset

- 重置表单, 注意: 不要调用 `ElForm.resetFields`

### validate

- 校验表单, 参考 `ElForm.validate`

### validateField

- 校验表单字段, 参考 `ElForm.validateField`

### clearValidate

- 清空校验结果, 参考 `ElForm.clearValidate`

### scrollToField

- 滚动到指定的字段, 参考 `ElForm.scrollToField`

### getField

- 获取字段的 context, 参考 `ElForm.getField`

### search

- 类型: `() => Promise<void>`

触发表单的搜索流程: 先执行各字段和表单级 `validator`, 校验通过后调用 `@search`; 通常用于 `backfill` 筛选表单

### validateToast

- 类型: `() => string | void | Promise<string | void>`

只执行各字段和表单级 `validator`, 并返回校验失败信息; 不会调用 `@search`; 需要自定义搜索流程时可使用

### query

- 类型: `Ref<Record<string, unknown>>`

当前表单的响应式数据; 传入 `model` 时, 它与 `model` 指向同一份数据; 传入 `backfill` 时, 它保存表单内部编辑后的数据

### getQuery

- 类型: `() => Record<string, unknown>`

获取当前表单数据的浅拷贝, 适合提交或搜索前读取; 返回的是一个新对象, 但其中的嵌套对象和数组仍与 `query` 共用引用, 修改这些嵌套内容仍会影响表单数据

### wrapperInstance

- 类型: `ProvideValue`

提供给内部表单项和插槽的上下文对象, 包含 `readonly`、`disabled`、`realtime`、`formRef`、`options`、`search`、`reset`、`register` 和事件监听器等信息

其中 `register`、`beforeUpdateQueryValue`、`afterUpdateQueryValue` 与事件监听器用于组件内部协作; 业务代码如需读写表单数据, 应优先使用 `query`、`getQuery`、`search` 和 `reset`

## 插槽

`HForm` 支持 `prepend` 和默认插槽; 两者都会接收相同的插槽参数:

- `props`: 当前 `HForm` 的 Props
- `wrapper`: `useWrapper` 的返回值, 可通过 `query` 读取表单数据

`wrapper` 中的 `register`、事件监听器等字段用于组件内部协作, 不建议在业务插槽中使用

### prepend

- 渲染在所有配置项之前, 适合放置筛选说明、提示信息或表单顶部工具栏

### default

- 渲染在所有配置项之后, 适合放置提交、搜索、重置等操作按钮

## 插槽示例

下面示例同时使用两个插槽: 顶部显示当前表单数据, 底部提供搜索按钮

插槽示例同样可以直接编辑, 方便验证模板、事件和 `wrapper` 参数

`wrapper.search()` 会执行字段与表单级的 `validator`; 校验通过后才调用 `@search`; 需要清除 Element Plus 的校验状态时, 请通过 `HForm` 的组件引用调用 `reset()`, 不要只调用 `wrapper.reset()`

### 预览

<SfcPlayground :source="FormSlotsSource" anchor-id="form-slots-sfc-source" />

## 注意事项

1. 支持 `ElForm` 组件所有的 `Props`
2. 不要调用 `ElForm` 的 `resetFields` 方法, 应调用 `HForm` 组件的 `reset` 方法
