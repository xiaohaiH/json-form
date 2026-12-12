# Input 输入框

封装 Vant Field, 用于姓名、手机号、备注等文本输入

## 适用场景

普通输入使用 `t: 'input'`; 数字步进用 [Stepper](./stepper.md), 弹出数字键盘用 [NumberKeyboard](./number-keyboard.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/quick-start.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="input-sfc-source" />

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    { field: 'name', t: 'input', label: '姓名', placeholder: '请输入姓名', debounceTime: 0 },
]);
```

## Props

支持 [通用字段属性](../shares/share-props.md) 与 [Vant Field 属性](https://vant.pro/vant/#/zh-CN/field)

| 属性           | 默认值    | 说明                                                     |
| -------------- | --------- | -------------------------------------------------------- |
| `clearable`    | `true`    | 显示清除按钮                                             |
| `debounceTime` | `300`     | 输入同步防抖时长, 单位 ms; `0` 表示立即同步              |
| `type`         | Vant 默认 | 可使用 `tel`、`email`、`digit`、`textarea` 等 Field 类型 |

## 插槽

通过 `slots` 使用 [通用字段插槽](../shares/share-slots.md); 自定义 `input` 后需要自己同步值与禁用状态

## 进阶示例

通过 `type: 'tel'` 配置手机号输入, `type: 'digit'` 配置数字输入, `type: 'textarea'` 配置多行文本; 按业务需要设置占位文案与校验规则

## 注意事项

手动读取数据并立即提交时建议 `debounceTime: 0`; 当前实现没有把表单级 `readonly` 合并到原生输入框, 如需只读请显式设置字段的 `readonly`, 不要为演示改动库实现

## 相关文档

- [HForm](../guide/form.md)
- [通用字段属性](../shares/share-props.md)
- [示例汇总](/examples/index)
