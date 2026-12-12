# Radio 单选框

封装单个 Vant Radio; 它需要 Vant RadioGroup 上下文, 不等同于独立的布尔开关

## 适用场景

已有自定义 RadioGroup 容器时才考虑 `t: 'radio'`; 普通表单单选列表使用 [RadioGroup](./radio-group.md), 单个勾选状态使用 [Checkbox](./checkbox.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/single-radio.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="radio-sfc-source" />

完整示例在 `HForm` 外显式提供 `VanRadioGroup`, 让单个 Radio 能读取选择状态; 没有这个容器的片段不应当作可用示例

## Props

原生接口见 [Vant Radio](https://vant.pro/vant/#/zh-CN/radio), 使用前确认单选组上下文

`radioProps`、`radioOn`、`radioSlots` 分别透传底层 Radio 属性、事件与插槽; 当前封装将 `field` 作为底层 Radio 的 `name`

`cancelable` 默认 `true`, 但能否触发取消依赖底层组件的事件行为; 不保证通过配置该属性即可取消原生 Vant 单选状态

## 插槽

`radioSlots.default` 提供文字, `radioSlots.icon` 自定义图标; Field 使用 `slots`, 参数见 [通用字段插槽](../shares/share-slots.md)

## 进阶示例

在编辑器中修改 `radioSlots.default` 的文字, 或将本场景改为配置一个 `radio-group` 字段, 不必建立多个独立字段来模拟一组选项

## 注意事项

不要把 `model` 值初始化为 `true` 来模拟选中; 它应该与 Vant RadioGroup 中实际 `name` 对应

## 相关文档

- [RadioGroup](./radio-group.md)
- [Checkbox](./checkbox.md)
- [示例汇总](/examples/index)
