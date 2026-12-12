# NumberKeyboard 数字键盘

点击 Field 后显示 Vant NumberKeyboard, 将数字输入保存为字符串

## 适用场景

使用 `t: 'number-keyboard'` 输入金额或编号; 数量增减使用 [Stepper](./stepper.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/keyboard-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="420" anchor-id="number-keyboard-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'amount', t: 'number-keyboard', label: '金额', placeholder: '点击输入', numberKeyboardProps: { theme: 'custom', extraKey: '.', closeButtonText: '完成', maxlength: 8 } },
]);
```

## Props

原生接口见 [Vant NumberKeyboard](https://vant.pro/vant/#/zh-CN/number-keyboard), 字段通用配置见 [通用字段属性](../shares/share-props.md)

`numberKeyboardProps`、`numberKeyboardOn`、`numberKeyboardSlots` 透传底层键盘; `isLink` 默认 `true`; `onRowClick({ open, close }, event)` 可替换内部的打开行为

## 插槽

`numberKeyboardSlots` 支持 Vant 的 `delete`、`extraKey`、`titleLeft` 等插槽; Field 使用 `slots`, 保留内部键盘使用的 `extra`

## 进阶示例

金额可开启 `extraKey: '.'`, 业务提交时再执行必要的精度和金额范围校验, 不要依赖键盘布局代替数据校验

## 注意事项

数字键盘输出字符串; 字段本身只读以避免系统键盘, 不代表用户无法通过自定义键盘输入; 业务只读仍使用字段 `readonly`

## 相关文档

- [PasswordInput](./password-input.md)
- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
