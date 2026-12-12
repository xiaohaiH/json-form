# Switch 开关

基于 Element UI `ElSwitch`, 用于两个状态之间切换

## 适用场景

启用、订阅或可见状态; 不用开关代替需要明确提交的协议确认

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="ChoiceControlsSource" anchor-id="switch-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-el';

const config = defineOption([
    { field: 'enabled', t: 'switch', label: '是否启用', initialValue: false },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElSwitch 属性](https://element.eleme.cn/#/zh-CN/component/switch)

| 属性                        | 说明                                    |
| --------------------------- | --------------------------------------- |
| activeValue / inactiveValue | 选中和未选中的值, 原生默认 true / false |
| activeText / inactiveText   | 两种状态的说明文字                      |
| activeColor / inactiveColor | 两种状态的颜色                          |

## 插槽

没有实现 `itemSlots` 透传入口; 使用字段 `slots` 扩展说明

## 进阶示例

需要数字状态时使用 `activeValue: 1`、`inactiveValue: 0`, 同时将 `initialValue` 设为 0, 不混用字符串状态

## 注意事项

通过 `on: { change: callback }` 监听变更; 是否触发保存请求由业务决定, 示例不自动向服务端提交

## 相关文档

- [Checkbox](./checkbox.md)
- [通用字段插槽](../shares/share-slots.md)
