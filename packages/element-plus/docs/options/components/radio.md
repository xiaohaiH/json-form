# Radio 单选框

`Radio` 组件是一个基于 Element Plus 单选框的封装组件, 用于单选功能

## 适用场景

用于单个可取消的选择项; 两个及以上互斥选项应使用 [RadioGroup](./radio-group.md); 选项数量多或需要搜索时使用 [Select](./select.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="radio-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'protocol',
        t: 'radio',
        label: '同意协议',
        value: 'confirmed',
        contentProps: { label: '同意' },
    },
]);
```

:::

## Props

支持 [通用字段属性](../shares/share-props.md) 和 [ElRadio 自带的 Props](https://element-plus.org/zh-CN/component/radio.html#radio-attributes)

### type

- 类型: `'radio' | 'button'`
- 默认: `'radio'`

显示为普通单选框或按钮样式; 单个单选框的 `button` 模式受 Element Plus 限制, 不建议作为常规用法; 多个互斥选项请优先使用 `radio-group`

### cancelable

- 类型: `boolean`
- 默认: `false`

是否允许再次点击已选中的单选框以取消选择

## 插槽

- 插槽项请参考 [`ElRadio.slots`](https://element-plus.org/zh-CN/component/radio.html#radio-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'protocol',
        t: 'radio',
        label: '同意协议',
        initialValue: '1',
        value: '1',
        cancelable: true,
        itemSlots: {
            default: () => h('div', '我已阅读并同意"用户协议"和"隐私政策"'),
        },
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础单选框

```ts
defineOption([
    {
        field: 'protocol',
        t: 'radio',
        label: '同意协议',
        value: '1',
        contentProps: { label: '同意' },
    },
]);
```

### 初始值 + 可取消

```ts
defineOption([
    {
        field: 'size',
        t: 'radio',
        label: '尺寸',
        value: true,
        initialValue: true,
        cancelable: true,
        contentProps: {
            label: '超大',
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElRadio` 组件所有的 `Props`
3. `Radio` 组件必须传递 `value` 属性

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
