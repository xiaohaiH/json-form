# Switch 开关

用 Vant Switch 与 Field 表示可切换状态

## 适用场景

使用 `t: 'switch'` 表示接收通知、启用配置等状态

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="switch-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([{ field: 'enabled', t: 'switch', label: '接收通知', initialValue: false }]);
```

## Props

原生接口见 [Vant Switch](https://vant.pro/vant/#/zh-CN/switch)

`switchProps`、`switchOn`、`switchSlots` 分别传递 Vant Switch 的属性、事件与插槽; Field 属性及禁用状态见 [通用字段属性](../shares/share-props.md)

## 插槽

Field 使用 `slots`; 底层控件使用 `switchSlots.node`、`switchSlots.background` 等 Vant 支持的透传插槽

## 进阶示例

使用 `switchProps: { activeValue: 'yes', inactiveValue: 'no' }` 时, 字段初始值也应使用同一组标识; `size`、`loading` 等放在 `switchProps` 中

## 注意事项

不要将控件的尺寸、颜色等直接当作所有字段的通用属性; 先确认它属于 Field 还是 Switch

## 相关文档

- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
