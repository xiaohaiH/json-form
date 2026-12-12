# 通用字段插槽 (Slots)

字段级 `slots` 用于替换或扩展整个输入区域; `itemSlots` 用于向 Element UI 控件传递透传插槽; 这两者都不是 HForm 容器插槽

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SharedSlotsSource from '../../vue-components/examples/shared-slots.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="SharedSlotsSource" anchor-id="shared-slots-sfc-source" />

## 字段插槽 slots

| 名称    | 用途                                             |
| ------- | ------------------------------------------------ |
| before  | 控件前的附加内容                                 |
| default | 替换默认控件, 需要自行实现值同步、禁用和只读处理 |
| after   | 控件后的附加内容                                 |
| postfix | 字段尾部附加说明, 不保证传入 props 和 plain      |

不同组件存在参数传递差异, 不能假设每个插槽工厂都会收到同样的实参; 跨控件复用时, 推荐返回 Vue 2 组件选项对象并声明接收的 props, 在组件的 `render(h)` 中读取数据

```ts
import { defineOption } from '@xiaohaih/json-form-el';
import { Input as ElInput } from 'element-ui';

const config = defineOption([
    {
        field: 'code',
        t: 'input',
        label: '编号',
        placeholder: '请输入编号',
        slots: {
            default: {
                props: ['props', 'plain'],
                render(h) {
                    return h(ElInput, {
                        props: {
                            value: this.plain.checked.value,
                            placeholder: this.props.placeholder,
                            disabled: this.props.disabled || this.plain.globalDisabled.value,
                            readonly: this.props.readonly || this.plain.globalReadonly.value,
                        },
                        on: { input: (value: string) => this.plain.change(value) },
                    });
                },
            },
        },
    },
]);
```

上例为 Vue 2 渲染函数, 不是 Vue 3 的扁平 VNode props; 不直接返回 Vue 3 VNode, 也不使用 `onUpdate:modelValue`

## 透传插槽 itemSlots

仅透传组件模板中真正实现的插槽, 不能因为 Element UI 原生存在某插槽就假设封装已支持

- Input: `prefix`、`suffix`、`prepend`、`append`
- Autocomplete: `default`、`prefix`、`suffix`、`prepend`、`append`
- Select: `prefix`、`empty`, 不提供选项 `default` 透传插槽
- Checkbox、Radio 及其组: `default`, 组插槽还提供当前 option 与键名
- Upload: `trigger`、`default`、`tip`
- Cascader: 当前模板仅实现 `default`, 不保证传入原生 node/data
- DynamicGroup: `prepend`、`append` 位于每行前后, 不是原生输入框插槽

当前 DatePicker、TimePicker、ColorPicker 等模板没有提供通用 `itemSlots` 渲染入口, 请使用字段 `slots` 或自定义渲染

## 常用参数

| 参数                      | 说明                         |
| ------------------------- | ---------------------------- |
| props                     | 当前字段配置                 |
| plain.checked.value       | 当前字段值                   |
| plain.change(value)       | 更新字段并参与 core 状态流程 |
| plain.loading.value       | 数据源是否正在加载           |
| plain.finalOption.value   | 最终选项                     |
| plain.getOptions('other') | 主动刷新选项                 |

仅在组件声明接收且实际模板传入时读取这些参数; `postfix` 适合不依赖字段状态的静态说明

## 相关文档

- [通用字段属性](./share-props.md)
- [CustomRender](../components/custom-render.md)
- [HForm 插槽](../guide/form.md#插槽)
