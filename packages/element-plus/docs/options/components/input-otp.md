# InputOtp 验证码输入框

`InputOtp` 封装 Element Plus 验证码输入框, 将分段输入同步为一个字段值

## 适用场景

用于短信验证码、一次性密码等固定长度的分段输入; 它会把所有输入格的内容作为一个字符串写入字段值; 普通密码或任意长度文本应使用 [`Input`](./input.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import InputAssistSource from '../../vue-components/examples/input-assist.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="InputAssistSource" anchor-id="input-otp-sfc-source" />

示例中的 `length: 6` 是 Element Plus 的属性, 用于显示六个输入格; 其余外观属性可继续参考 [ElInputOtp Props](https://element-plus.org/zh-CN/component/input-otp.html#attributes)

## Props

除 [通用字段属性](../shares/share-props.md) 和 Element Plus 属性外, json-form-plus 还提供:

### valueTrigger

- 类型: `'update:modelValue' | 'change' | 'finish'`
- 默认: `'update:modelValue'`

决定在何时把输入结果写入字段:

- `update:modelValue`: 每次输入变化时同步, 适合即时校验
- `change`: 控件触发 `change` 时同步
- `finish`: 填满全部输入格后同步, 适合验证码

## 插槽

通过 `itemSlots.separator` 透传 `ElInputOtp` 的 `separator` 插槽, 自定义输入格之间的分隔内容; 字段级 `slots` 和 `itemSlots` 的基础参数见 [通用字段插槽](../shares/share-slots.md)

## 注意事项

- 字段值为字符串, 不要将验证码转换为数字, 以免丢失开头的零
- `valueTrigger: 'finish'` 只在输入完成时同步字段, 需要逐次同步时保留默认值

## 相关文档

- [HForm](../guide/form.md): 了解字段值如何同步到 `model`
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
- [Input](./input.md): 用于普通文本或密码输入
