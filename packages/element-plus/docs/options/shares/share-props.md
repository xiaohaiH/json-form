# 通用字段属性 (Props)

本页介绍各类字段通用的配置, 例如默认值、选项数据和字段联动; 这些属性写在每个字段自己的配置对象中, 并不表示在字段之间共享数据

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SharedPropsSource from '../../vue-components/examples/shared-props.vue?raw';
</script>

<SfcPlayground :source="SharedPropsSource" anchor-id="shared-props-sfc-source" />

## 最常用的配置

| 属性           | 类型            | 作用                                                           |
| -------------- | --------------- | -------------------------------------------------------------- |
| `field`        | `string`        | 字段名; 使用数组配置时必填; 对象配置会自动使用对象键           |
| `options`      | `unknown[]`     | 下拉、多选等控件的数据源, 默认值为 `[]`                        |
| `getOptions`   | `Function`      | 下拉、多选等控件的远程数据源                                   |
| `initialValue` | 值或 `() => 值` | 初始化和重置时优先使用的值, 可被清空                           |
| `defaultValue` | 值或 `() => 值` | 字段为空时填入的默认值; 重置时未设置 `initialValue` 则使用此值 |

```ts
defineOption([
    {
        field: 'status',
        t: 'select',
        label: '状态',
        initialValue: 'enabled',
        options: [
            { label: '启用', value: 'enabled' },
            { label: '停用', value: 'disabled' },
        ],
    },
]);
```

## 异步数据源: `getOptions`

`getOptions` 用于按需提供下拉等控件的数据; 函数名是复数形式; 请在函数内调用 `callback` 交回选项

`fetchRoleOptions` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`, 每个角色包含 `label` 和 `value`

```ts
defineOption([
    {
        field: 'role',
        t: 'select',
        label: '角色',
        async getOptions(callback, query, { filterValue }) {
            const options = await fetchRoleOptions<{ label: string; value: string }[]>({ query, filterValue });
            callback(options);
        },
    },
]);
```

参数含义如下:

- `callback(options)`: 把新选项交给组件; 普通函数必须调用它, 否则加载状态不会结束
- `query`: 当前表单的字段值
- 第三个参数: 包含 `filterValue`、触发来源 `trigger`、全部字段的数据源 `options`, 以及 `change`、`search` 等辅助方法

## 一个控件对应多个字段: `fields`

`fields` 的优先级高于 `field`; 它适用于日期范围等一个控件需要提交多个值的场景; 数组顺序必须与控件返回值的顺序一致

```ts
defineOption([
    {
        field: 'dateRange',
        fields: ['beginDate', 'endDate'],
        t: 'date-picker',
        type: 'daterange',
        label: '日期范围',
        defaultValue: ['2026-01-01', '2026-01-31'],
    },
]);
```

提交时, 该字段会生成 `beginDate` 和 `endDate`, 而不是 `dateRange`

`fields` 用于将控件返回的数组按顺序拆分到多个字段; 如果希望选择某个人后查询资料并填入姓名、部门等字段, 见 [选择人员后回填整张表单](../guide/business-scenarios.md#选择人员后回填整张表单), 直接更新 `model` 即可

## 字段联动: `depend`, `dependFields`

为字段设置 `depend: true` 和 `dependFields` 后, 依赖字段变化时会重置当前字段; `resetByDependValueChange` 默认为 `true`, 可用于关闭这一行为

完整可运行示例见 [省市区联动](../guide/business-scenarios.md#省市区联动), 包含三级依赖、异步选项、禁用状态、旧请求处理和提交校验

```ts
defineOption([
    {
        field: 'province',
        t: 'select',
        label: '省份',
        options: provinceOptions,
    },
    {
        field: 'city',
        t: 'select',
        label: '城市',
        depend: true,
        dependFields: 'province',
    },
]);
```

当城市的数据源是取自省份的数据源时, 需添加 `optionsDepend: true`; 它会在依赖字段(省份)的数据源变化后重新执行当前字段的 `getOptions`; `optionsDependFields` 未设置时沿用 `dependFields`

## 控件属性: `contentProps`

普通控件属性可直接写在字段配置中; 与 `ElFormItem` 同名的属性默认作用于表单项, 需要传给实际控件时放入 `contentProps`

例如单个复选框的 `label` 与表单项标签同名, 可分别配置:

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

const config = defineOption([
    {
        field: 'agreed',
        t: 'checkbox',
        label: '用户协议',
        contentProps: { label: '我已阅读并同意协议' },
    },
]);
```

此时表单项标签为"用户协议", 复选框旁的文本为"我已阅读并同意协议"; 具体支持的控件属性见各组件页及 Element Plus 文档; `CustomRender` 的控件属性由 `render` 自行绑定

## 其他常用属性

| 属性        | 类型                                     | 说明                                                             |
| ----------- | ---------------------------------------- | ---------------------------------------------------------------- |
| `hide`      | `boolean`                                | 是否隐藏当前字段                                                 |
| `validator` | `(query) => unknown \| Promise<unknown>` | 表单搜索时执行的自定义校验; 返回非空字符串时会作为提示信息       |
| `hooks`     | `Hooks`                                  | 字段生命周期与联动钩子; 用于复杂逻辑, 建议先完成基础配置后再使用 |

## 字段钩子: `hooks`

当"字段值变化后还要执行额外逻辑"时使用 `hooks`; 它是 json-form 的字段钩子, 不是 Vue 组件生命周期; 普通表单只需 `field`、`options`、`rules` 等配置, 不必声明它

| 钩子                  | 触发时机                                     | 常见用途                                              |
| --------------------- | -------------------------------------------- | ----------------------------------------------------- |
| `created`             | 字段内部状态准备完成后                       | 读取初始值、订阅字段的重置事件、监听 `vue` 的生命周期 |
| `dependChange`        | `depend: true` 的依赖字段值变化后            | 记录或补充依赖变化后的业务逻辑                        |
| `optionsDependChange` | `optionsDepend: true` 的依赖字段数据源变化后 | 在触发当前字段数据源重新请求时补充处理                |
| `backfillChange`      | 外部传入的 `backfill` 发生变化后             | 根据回填数据同步额外状态                              |

所有钩子都能获得当前字段的 `props` 和 `plain`; 其中 `plain.checked.value` 是当前字段值, `plain.change(value)` 可以主动更新字段; `created` 还会额外提供 `wrapper`, 以及 `on`(监听事件)、`off`(注销事件)、`clear`(清空所有监听事件), 当前只支持监听 `reset` 事件

::: details 查看 `hooks` 类型声明

下面是面向使用者的精简签名; `PlainReturnValue` 代表字段状态对象, 除这里展示的成员外, 还包含 `reset`、`getOptions` 等方法; 以编辑器实际推导出的类型为准

```ts
interface HookContext {
    props: Record<string, unknown>;
    plain: PlainReturnValue;
}

interface Hooks {
    created?: (context: HookContext & {
        wrapper: unknown;
        on: (type: 'reset', listener: () => void) => () => void;
        off: (type: 'reset', listener?: () => void) => void;
        clear: () => void;
    }) => void;
    dependChange?: (context: HookContext) => void;
    optionsDependChange?: (context: HookContext) => void;
    backfillChange?: (
        backfill: Record<string, unknown>,
        oldBackfill: Record<string, unknown>,
        context: HookContext,
    ) => void;
}
```

:::

下面以省市联动为例: 城市字段在省份变化时重新获取数据源, 同时通过钩子记录关键状态

`provinceOptions` 为业务提供的省份选项数组; `getCityOptions` 为需自行实现的同步业务函数, 根据省份返回城市选项数组, 以下泛型表示返回数据类型; 两者的选项均包含 `label` 和 `value`

```ts
defineOption([
    {
        field: 'province',
        t: 'select',
        label: '省份',
        options: provinceOptions,
    },
    {
        field: 'city',
        t: 'select',
        label: '城市',
        depend: true,
        dependFields: 'province',
        optionsDepend: true,
        getOptions(callback, query) {
            callback(getCityOptions<{ label: string; value: string }[]>(query.province));
        },
        hooks: {
            created({ props, plain, on }) {
                console.warn(`${props.field} 初始值: `, plain.checked.value);
                on('reset', () => console.warn(`${props.field} 已重置`));
            },
            dependChange({ props, plain }) {
                console.warn('省份已变更为: ', props.query.province);
                console.warn('城市当前值: ', plain.checked.value);
            },
            optionsDependChange({ props }) {
                console.warn('将按省份重新获取城市: ', props.query.province);
            },
            backfillChange(backfill, oldBackfill, { props }) {
                console.warn(`${props.field} 回填已变化: `, { backfill, oldBackfill });
            },
        },
    },
]);
```

::: warning

不要在 `dependChange` 中重复调用字段的重置或数据源请求逻辑: `depend` 和 `optionsDepend` 已分别负责这些默认行为; 钩子更适合补充业务状态、埋点或特殊的派生逻辑

:::

::: tip

组件本身的属性也可以直接写进字段配置, 例如 `placeholder`、`clearable`、`multiple`; 控件专属属性请查看左侧对应的组件文档

:::
