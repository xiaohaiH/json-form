# Group 布局分组

`HGroup` 将一组字段渲染到指定容器中, 不自动创建分区标题或外框

## 适用场景

列布局、订单与资料分组; 需要增删数组行时使用 [DynamicGroup](./dynamic-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import NestedGroupsSource from '../../vue-components/examples/nested-groups.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="NestedGroupsSource" anchor-id="group-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    {
        t: 'group',
        tag: 'div',
        class: 'personal-fields',
        config: [{ field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' }],
    },
]);
```

:::

## Props

| 属性   | 默认值或说明                    |
| ------ | ------------------------------- |
| config | 子字段数组、对象或函数          |
| tag    | 渲染容器, 默认 div              |
| slots  | 分组的 prepend、default、append |
| class  | 传给容器的布局类                |

分组配置函数接收 query、wrapper 等上下文; 子字段仍读取根 query 的各自 field, 不因父级 group 的 field 自动增加路径前缀

## 插槽

`prepend`、`append` 位于分组前后, `default` 取代内部字段渲染; 建议提供声明接收 `query`、`config` 或 `wrapper` 的 Vue 2 组件对象, 不返回 Vue 3 VNode; 具体参数以相应插槽模板为准

## 进阶示例

[人员资料布局](/examples/index#人员资料布局) 通过两个无字段 Group 组合左侧资料与右侧头像; 布局 CSS 只作用于示例容器, 不修改库组件

## 注意事项

只做布局时不需要 field; 不会把数组下标自动写成提交字段; 不提供 ElementPlus 布局组件专属属性

## 相关文档

- [DynamicGroup](./dynamic-group.md)
- [通用字段属性](../shares/share-props.md)
