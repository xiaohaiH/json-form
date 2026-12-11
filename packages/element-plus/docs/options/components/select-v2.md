# SelectV2 虚拟列表下拉框

`SelectV2` 组件是一个基于 Element Plus 虚拟列表下拉框的封装组件, 支持大数据量的高效渲染

## 适用场景

选项数量较大、普通下拉列表滚动卡顿时使用虚拟列表选择器; 普通数量的选项优先使用 [Select](./select.md), 其分组和插槽能力更直观

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SelectionControlsSource from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="SelectionControlsSource" anchor-id="select-v2-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'users',
        t: 'select-v2',
        label: '用户',
        options: [
            { label: '用户1', value: 'user1' },
            { label: '用户2', value: 'user2' },
        ],
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElSelectV2 自带的 Props](https://element-plus.org/zh-CN/component/select-v2.html#attributes) 外, `SelectV2` 组件还支持以下特定属性:

### filterable

- 类型: `boolean`
- 默认: `true`

是否可过滤

### clearable

- 类型: `boolean`
- 默认: `true`

是否可清除

### filterMethod

- 类型: `(val: string, option: T) => boolean`
- 默认: `-`

过滤方法(第一项是搜索值, 第二项是筛选数据, 过滤掉返回 `false` 的数据)

## 插槽

- 插槽项请参考 [`ElSelectV2.slots`](https://element-plus.org/zh-CN/component/select-v2.html#slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'items',
        t: 'select-v2',
        label: '项目',
        options: Array.from({ length: 10000 }, (_, i) => ({
            label: `项目 ${i + 1}`,
            value: `item_${i + 1}`,
        })),
        itemSlots: {
            header: () => h('div', '请选择项目'),
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础虚拟列表下拉框 + 过滤

```ts
defineOption([
    {
        field: 'items',
        t: 'select-v2',
        label: '项目',
        options: Array.from({ length: 10000 }, (_, i) => ({
            label: `项目 ${i + 1}`,
            value: `item_${i + 1}`,
        })),
    },
]);
```

### 远程数据 + 远程搜索数据

`searchUsers` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`, 每个选项包含 `label` 和 `value`; 本例对 `value` 调用字符串方法, 因此使用 `string`

```ts
defineOption([
    {
        field: 'users',
        t: 'select-v2',
        label: '用户',
        multiple: true,
        placeholder: '请选择',
        // 第一项是搜索值, 第二项是筛选数据, 过滤掉返回 false 的数据
        filterMethod: (val, option) => {
            return option.label.toLowerCase().includes(val.toLowerCase()) || option.value.toLowerCase().includes(val.toLowerCase());
        },
        async getOptions(callback, query) {
            const users = await searchUsers<{ label: string; value: string }[]>();
            callback(users);
        },
    },
    {
        field: 'tags',
        t: 'select-v2',
        label: '标签',
        placeholder: '请选择',
        // 开启远程搜索
        remote: true,
        multiple: true,
        async getOptions(callback, query, { filterValue }) {
            // filterValue 为远程搜索的值
            if (!filterValue) return callback([]);
            const users = await searchUsers<{ label: string; value: string }[]>(filterValue);
            callback(users);
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElSelectV2` 组件所有的 `Props`
3. `filterMethod` 和 `remoteMethod` 进行过调整, 示例请参考 [远程数据 + 远程搜索数据](#远程数据-远程搜索数据)

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
