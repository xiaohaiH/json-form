# Cascader 级联选择

基于 Element UI `ElCascader`, 从树形选项中选择路径

## 适用场景

省市区、组织层级或分类路径; 多个独立下拉框的异步联动见 [联动示例](/examples/index#省市区联动)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SelectionControlsSource from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="SelectionControlsSource" anchor-id="cascader-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'region', t: 'cascader', label: '地区', placeholder: '请选择地区', initialValue: [], options: [{ label: '浙江省', value: 'zhejiang', children: [{ label: '杭州市', value: 'hangzhou' }] }] },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElCascader 属性](https://element.eleme.cn/#/zh-CN/component/cascader)

| 属性                   | 默认值      | 说明                                    |
| ---------------------- | ----------- | --------------------------------------- |
| clearable / filterable | true / true | 清除与筛选                              |
| options                | 空数组      | 树形选项数据                            |
| props                  | 原生配置    | 原生节点键名、emitPath、multiple 等选项 |
| showAllLevels          | 原生 true   | 展示完整路径                            |

## 插槽

当前模板仅实现 `itemSlots.default`; 虽然类型声明中还有其他名称, 模板未渲染它们; default 不保证提供原生 node/data, 不复制原生作用域插槽片段当成封装的现有能力

## 进阶示例

只保留末级值可通过 `contentProps: { props: { emitPath: false } }` 传入原生配置; 多选时先明确最终值结构再设置初始值

## 注意事项

不要用 Select 的 `labelKey`、`valueKey` 替代 Cascader 的原生 props 映射; `emitPath` 会改变结果类型

## 相关文档

- [Select](./select.md)
- [通用字段插槽](../shares/share-slots.md)
