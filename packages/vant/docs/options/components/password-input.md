# PasswordInput 密码输入框

将 Vant PasswordInput 与 NumberKeyboard 组合为格子输入

## 适用场景

使用 `t: 'password-input'` 演示固定长度的数字输入; 普通文本密码使用 `input` 并设置 `type: 'password'`

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/keyboard-controls.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" :min-height="420" anchor-id="password-input-sfc-source" />

密码格仅遮蔽显示, 不会加密表单中的原始值

## Props

原生接口见 [Vant PasswordInput](https://vant.pro/vant/#/zh-CN/password-input) 和 [NumberKeyboard](https://vant.pro/vant/#/zh-CN/number-keyboard)

| 属性                                      | 说明                                                  |
| ----------------------------------------- | ----------------------------------------------------- |
| `passwordInputProps`、`passwordInputOn`   | PasswordInput 属性与事件, 长度默认按 Vant 的 6 位处理 |
| `numberKeyboardProps`、`numberKeyboardOn` | 键盘配置与事件, 建议 `maxlength` 与格子长度一致       |
| `onRowClick`                              | 接收 `{ open, close }` 与点击事件, 替代默认弹出操作   |

## 插槽

Field 使用 `slots`; 两个控件分别使用 `passwordInputSlots`、`numberKeyboardSlots`, 不覆盖内部 `input` 或 `extra` 才能保留内置组合

## 进阶示例

四位输入需要同时设置 `passwordInputProps: { length: 4 }`、`numberKeyboardProps: { maxlength: 4 }`; 规则可校验字符串长度

## 注意事项

达到指定长度时收起键盘, 但每次输入都会同步值, 不能把键盘收起当作业务校验通过; 不存储真实敏感凭据到演示代码

## 相关文档

- [NumberKeyboard](./number-keyboard.md)
- [Input](./input.md)
- [示例汇总](/examples/index)
