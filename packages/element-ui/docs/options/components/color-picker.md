# ColorPicker 颜色选择

基于 Element UI `ElColorPicker`, 用于选择颜色字符串

## 适用场景

主题色、标识色或标签颜色; 颜色合法性仍由业务提交规则决定

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import TimeAndColorControlsSource from '../../vue-components/examples/time-and-color-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="TimeAndColorControlsSource" anchor-id="color-picker-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'color', t: 'color-picker', label: '颜色', initialValue: '#409eff', showAlpha: true },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElColorPicker 属性](https://element.eleme.cn/#/zh-CN/component/color-picker)

| 属性        | 默认值或说明                     |
| ----------- | -------------------------------- |
| changeName  | change, 选择何种原生事件更新字段 |
| showAlpha   | 原生 false, 是否支持透明度       |
| colorFormat | 原生颜色格式                     |
| predefine   | 预设颜色列表                     |

## 插槽

当前没有实现 `itemSlots` 透传入口; 使用字段 `slots` 添加辅助文字

## 进阶示例

原生 `active-change` 可通过 `on` 监听拖动过程中的颜色, 但默认仅在 change 时同步字段, 不将临时预览误作已经提交

## 注意事项

启用透明度可能改变输出格式; `changeName` 是现有封装扩展, 不代表所有控件都有此属性

## 相关文档

- [通用字段属性](../shares/share-props.md)
- [通用字段插槽](../shares/share-slots.md)
