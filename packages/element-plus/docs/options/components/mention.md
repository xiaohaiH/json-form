# Mention 提及框

`Mention` 组件是一个基于 Element Plus 提及框的封装组件, 支持 `@` 提及功能和自动完成

## 适用场景

用于评论、公告等富文本前的普通文本输入中插入 `@用户` 等提及内容; 只需输入并选择一项候选值时, 使用 [Autocomplete](./autocomplete.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import FieldControlsSource from '../../vue-components/examples/field-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="FieldControlsSource" anchor-id="mention-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'content',
        t: 'mention',
        label: '内容',
        placeholder: '请输入内容,使用 @ 提及用户',
        options: [{ label: '老A', value: '老A' }, { label: '老B', value: '老B' }],
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElMention 等相关组件的 Props](https://element-plus.org/zh-CN/component/mention.html#%E5%B1%9E%E6%80%A7) 外, `Mention` 组件还支持以下特定属性:

### clearable

- 类型: `boolean`
- 默认: `true`

是否显示清除按钮

### realtime

- 类型: `boolean`
- 默认: `true`

表单开启 `realtime` 时, 是否允许该字段立即触发表单搜索; 设为 `false` 可配合 `waitTime` 延后触发

### waitTime

- 类型: `number`
- 默认: `300`

实时搜索的防抖等待时间, 单位为毫秒

## 插槽

- 插槽项请参考 [`ElMention.slots`](https://element-plus.org/zh-CN/component/mention.html#slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'mention',
        t: 'mention',
        label: '用户',
        itemSlots: {
            header: () => h('div', '用户名称'),
        },
        options: [{ label: '老A', value: '老A' }, { label: '老B', value: '老B' }],
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础提及框 + 自定义触发字符

```ts
defineOption([
    {
        field: 'comment',
        t: 'mention',
        label: '评论',
        placeholder: '请输入评论,使用 @ 提及用户',
        options: [
            { label: '张三', value: 'zhangsan' },
            { label: '李四', value: 'lisi' },
            { label: '王五', value: 'wangwu' },
        ],
    },
    {
        field: 'content',
        t: 'mention',
        label: '内容',
        placeholder: '请输入内容,使用 # 提及话题',
        prefix: '#',
        options: [
            { label: 'Vue', value: 'vue' },
            { label: 'React', value: 'react' },
            { label: 'Angular', value: 'angular' },
        ],
    },
]);
```

### 远程搜索

`searchUsers` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`; `label` 为候选显示文本, `value` 为插入输入框的文本

```ts
defineOption([
    {
        field: 'message',
        t: 'mention',
        label: '消息',
        placeholder: '请输入消息,使用 @ 搜索用户',
        async getOptions(callback, query) {
            const users = await searchUsers<{ label: string; value: string }[]>();
            callback(users);
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElMention` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
