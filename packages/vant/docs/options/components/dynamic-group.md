# DynamicGroup 动态分组

按照数组中的每个对象渲染一组字段, 支持业务侧添加与删除行

## 适用场景

使用 `t: 'dynamic-group'` 表示订单明细、教育经历等重复结构; 静态布局用 Group 或 CellGroup

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/nested-groups.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="dynamic-group-sfc-source" />

示例用独立稳定 `id` 作为行标识; 添加、删除和提交校验均为本地逻辑, 不发送请求

## Props

| 属性           | 默认值或说明                                           |
| -------------- | ------------------------------------------------------ |
| `field`        | 绑定实际数组字段, 例如 `items`                         |
| `config`       | 数组、对象或函数形式的行内字段配置                     |
| `uniqueKey`    | 数组对象中的稳定标识键, 推荐显式设置                   |
| `tag`          | 默认 `div`, 外层容器                                   |
| `contentProps` | 传给每行 DOM 的 `class` 等属性, 不是底层 Vant 控件属性 |

函数配置参数为 `{ item, index, checked, query, plain }`; 没有原文档中假定的 `wrapper` 参数或 `cellGroupProps` 等属性

## 插槽

- `slots.prepend`、`slots.append`: 整组前后, 参数 `{ query, checked, plain }`
- `itemSlots.prepend`、`itemSlots.append`: 每行前后, 另有 `index`

## 进阶示例

行内字段写 `field: 'name'`, 实际绑定为 `items.0.name` 等路径; 添加时生成新 ID, 删除时按当前行处理; 空数组时也应能通过底部按钮恢复添加

## 注意事项

不要使用数组下标或每次渲染生成的新值作为 `uniqueKey`; 动态组的值应始终是数组; 行对象里的普通元数据不应伪装成可见表单字段

## 相关文档

- [Group](./group.md)
- [CellGroup](./cell-group.md)
- [示例汇总](/examples/index)
