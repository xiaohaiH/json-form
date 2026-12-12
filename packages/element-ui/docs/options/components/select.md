# Select 下拉框

基于 Element UI `ElSelect`, 根据 options 自动创建选项

## 适用场景

部门、状态与字典选择; 树形路径使用 [Cascader](./cascader.md), 自由输入建议使用 [Autocomplete](./autocomplete.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SelectionControlsSource from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="SelectionControlsSource" anchor-id="select-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'department', t: 'select', label: '部门', placeholder: '请选择部门', options: [{ label: '研发部', value: 'dev' }, { label: '运营部', value: 'ops' }] },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElSelect 属性](https://element.eleme.cn/#/zh-CN/component/select)

| 属性                     | 默认值               | 说明                       |
| ------------------------ | -------------------- | -------------------------- |
| labelKey / valueKey      | label / value        | 文本与值的键名             |
| disabledKey              | disabled             | 单项禁用标志               |
| clearable / filterable   | true / true          | 清除按钮与筛选             |
| valueIsWhole             | undefined            | 直接使用整个选项对象作为值 |
| group / groupChildrenKey | undefined / children | 分组与子项属性             |
| filterMethod             | -                    | 自定义筛选函数             |

## 插槽

`itemSlots` 仅实现 `prefix`、`empty`, 参数额外包含 `filterValue` 和 `remoteMethod`; 不提供选项 default 透传插槽

## 进阶示例

多选设置 `multiple: true` 和 `initialValue: []`; 异步联动见 [省市区示例](/examples/index#省市区联动), 不需要更改库的内部 watch 链路

## 注意事项

对象值模式仍需稳定的 `valueKey`; 不将整个对象作为值时, 提交结果仅包含选项的值; 不支持 ElementPlus 的 select-v2 或新版 tag 插槽

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [Cascader](./cascader.md)
