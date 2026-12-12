# 通用字段插槽 (Slots)

字段配置中的 `slots` 扩展 Vant Field, 控件专属插槽则通过 `pickerSlots`、`stepperSlots` 等属性传递; 这两层不要与 `HForm` 默认插槽混淆

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/shared-slots.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="shared-slots-sfc-source" />

## Field 插槽

| 名称                    | 说明                                         |
| ----------------------- | -------------------------------------------- |
| `label`                 | 自定义左侧标签                               |
| `input`                 | 替换输入区域, 需要自行同步值与处理禁用、只读 |
| `leftIcon`、`rightIcon` | 左侧、右侧图标                               |
| `button`                | 输入尾部按钮                                 |
| `errorMessage`          | 自定义错误内容, 额外参数 `message`           |
| `extra`                 | 最右侧额外内容                               |

大多数组件会转发 `slots`, 但以实际组件模板为准; 当前 Checkbox 仅转发 `checkboxSlots`, 不应依赖 Field `slots`; Picker 等弹窗组件的 `extra` 用于内部弹窗, 覆盖它会使内置弹窗失效

## 回调参数

通常为 `{ props, plain }`, 控件的透传插槽还会附加 Vant 原有参数; `props` 是封装组件声明的属性, 经 `$attrs` 透传的原生 Field 属性不一定出现在其中

`plain.checked`、`plain.finalOption`、`plain.loading`、`plain.globalDisabled` 和 `plain.globalReadonly` 都是 Ref 或 ComputedRef; 在 JavaScript 回调中通过 `.value` 读取; 用 `plain.change(value)` 同步业务值

不要假定存在 ElementPlus 旧示例中的 `extraOptions`、`getItemProps` 或 `getFormItemProps`

## 透传插槽

专属控件使用自己的属性名, 例如 `pickerSlots.title`、`checkboxSlots.icon`、`stepperSlots.plus`; JSX/TSX 不是必需的, 使用 Vue `h` 即可

```ts
import { defineOption } from '@xiaohaih/json-form-vant';
import { h } from 'vue';

const config = defineOption([
    {
        field: 'city',
        t: 'picker',
        label: '城市',
        placeholder: '请选择城市',
        options: [{ text: '北京', value: 'beijing' }],
        pickerSlots: { title: () => h('strong', '选择城市') },
    },
]);
```

## 注意事项

自定义输入和按钮时, 需显式处理字段或表单级的禁用、只读, 按钮设置 `nativeType: 'button'`; 用 `slots.input` 替换输入框后, 不会自动获得原生输入框的全部交互

## 相关文档

- [通用字段属性](./share-props.md)
- [HForm 插槽](../guide/form.md#插槽)
- [CustomRender](../components/custom-render.md)
