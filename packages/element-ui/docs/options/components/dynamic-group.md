# DynamicGroup 动态分组

`HDynamicGroup` 按字段数组创建多行子字段; 当前 ElementUI 适配包需要显式注册

## 适用场景

订单明细、联系人列表或可增删条目; 单纯布局用 [Group](./group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import NestedGroupsSource from '../../vue-components/examples/nested-groups.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="NestedGroupsSource" anchor-id="dynamic-group-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption, HDynamicGroup, registerComponent } from '@xiaohaih/json-form-el';

registerComponent('dynamic-group', HDynamicGroup);

const config = defineOption([
    {
        field: 'items',
        t: 'dynamic-group',
        uniqueKey: 'id',
        initialValue: [{ id: 'row-1', name: '' }],
        config: [{ field: 'name', t: 'input', label: '商品名称', placeholder: '请输入商品名称' }],
    },
]);
```

:::

## Props

| 属性         | 默认值或说明             |
| ------------ | ------------------------ |
| field        | 对应数组路径             |
| config       | 每行子字段, 也可为函数   |
| uniqueKey    | 行数据中的稳定唯一标识键 |
| tag          | 外层容器, 默认 div       |
| contentProps | 每行容器的 class/style   |
| slots        | 整组 prepend/append      |
| itemSlots    | 每行 prepend/append      |

函数形式的 config 接收 `{ item, index, checked, query, plain }`; 子字段最终路径为 `items.0.name` 等, 不手工把当前下标拼入原始子字段 field

## 插槽

`itemSlots.prepend` 与 `itemSlots.append` 提供 query、checked、index、plain; 使用声明 props 的 Vue 2 组件对象, 如完整示例中的删除按钮; 不将返回 VNode 的 Vue 3 函数直接作为组件

## 进阶示例

新增行使用数组 push 或整体替换, 删除使用 splice 或 `plain.change(nextRows)`; 每行分配稳定且唯一 id, 删除后不复用已删除行的 id

## 注意事项

当前控件映射不会自动注册 dynamic-group, 省略注册会提示找不到组件; 不为文档示例修改内部映射; `uniqueKey` 指向业务行数据, 不是固定数组下标

## 相关文档

- [Group](./group.md)
- [全部示例](/examples/index#嵌套与动态分组)
