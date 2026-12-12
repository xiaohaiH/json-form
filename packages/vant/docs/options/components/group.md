# Group 布局分组

按配置组织字段与嵌套布局, 不创建额外的业务数据对象

## 适用场景

使用 `t: 'group'` 包装已有字段, 使用 `tag` 和类名控制布局; Vant 单元格外观使用 [CellGroup](./cell-group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/nested-groups.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="group-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { t: 'group', tag: 'section', config: [{ field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名' }] },
]);
```

## Props

`config` 接收数组、对象或函数; `tag` 控制包装节点; `tagSlots` 向包装组件透传插槽; 分组配置函数接收 `{ query, wrapper, formRef }`, 其中表单实例仅在容器已建立后可用

## 插槽

`slots.prepend`、`slots.append` 扩展分组前后内容; `slots.default` 自定义渲染配置, 参数含 `config`、`query`、`wrapper`; 它们不是 Field 的 `input`、`label` 插槽

## 进阶示例

在无字段的 Group 中嵌套实际数组字段的 DynamicGroup, 或使用 `tag: 'section'` 加网格类实现 [人员资料布局](/examples/index#人员资料布局)

## 注意事项

纯布局分组不必指定 `field`; 子字段仍写入当前 `query`; 若需要 `user.name` 层级, 显式使用点路径; 当前 Group 自身不按 `hide` 控制整组显示, 需由配置函数决定是否返回该组

## 相关文档

- [CellGroup](./cell-group.md)
- [DynamicGroup](./dynamic-group.md)
- [示例汇总](/examples/index)
