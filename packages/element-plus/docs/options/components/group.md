# Group 表单分组

`Group` 用于把多个字段组织为一个嵌套区域, 例如"联系人信息"和"配送地址"; 它只负责布局和子配置渲染, 不会额外创建一个字段值; 字段值仍由 `config` 中的子项写入同一个表单数据对象

## 适用场景

这是进阶组件; 普通表单按顺序写字段配置即可, 只有需要嵌套布局、分区或在分组中动态生成字段时再使用它

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import NestedGroupsSource from '../../vue-components/examples/nested-groups.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="NestedGroupsSource" anchor-id="group-sfc-source" />

## Props

分组配置负责布局和子项渲染; 普通字段的配置规则见 [通用字段属性](../shares/share-props.md)

### config

- 类型: `配置数组 | ({ query, wrapper, formRef }) => 配置数组`
- 默认: `-`

分组中的子字段配置; 函数形式适合根据当前表单值或表单实例决定要渲染的字段

### tag

- 类型: Vue 可渲染节点类型
- 默认: `'div'`

分组外层使用的标签或组件; 需要使用 `ElCard` 等布局组件时, 可将其传给 `tag`

## 插槽

通过 `slots` 配置 `prepend`、`default`、`append`, 分别渲染在子配置前、替换子配置、渲染在子配置后; 插槽参数中的 `query` 是整个表单数据

分组插槽与普通字段插槽的参数不同; 使用时以分组类型提示为准, 普通字段插槽见 [通用字段插槽](../shares/share-slots.md)

## 注意事项

- 子项的 `field` 仍是提交字段, 不会自动加上 Group 的 `field` 前缀
- `Group` 的 `hooks` 面向自定义容器生命周期, 业务表单通常不需要使用; 字段联动请优先使用 [通用字段属性](../shares/share-props.md#字段联动-depend-dependfields)
- 表单数据、校验和提交流程仍由 [HForm](../guide/form.md) 管理

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 子字段配置与联动
- [通用字段插槽](../shares/share-slots.md): 普通字段的插槽参数
- [DynamicGroup](./dynamic-group.md): 对象数组与重复字段
- [人员资料布局](../guide/business-scenarios.md#人员资料布局): 左侧多行资料、右侧头像与下方全宽字段
