# 通用字段属性 (Props)

本文说明字段配置共用的 core 能力及 Vant Field 属性; 路径保持 `/options/shares/share-props`, 不修改公共 API 名称

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/shared-props.vue?raw';
</script>

## 基本用法

<SfcPlayground :source="Source" anchor-id="shared-props-sfc-source" />

## 字段与值

| 属性                        | 说明                                                                   |
| --------------------------- | ---------------------------------------------------------------------- |
| `field`                     | `model` 中的字段名, 支持 `user.name` 这样的点路径                      |
| `fields`                    | 将数组值映射至多个字段; 应与组件的数据形状一致                         |
| `as`                        | 重写配置对应的字段, 不等同于改变显示标签                               |
| `t`                         | 组件标识, 可用值见左侧组件页                                           |
| `initialValue`              | 外部值为 `null` 或 `undefined` 时的初始值, 重置时优先于 `defaultValue` |
| `defaultValue`              | 字段为空时采用的默认值                                                 |
| `emptyValues`、`emptyValue` | 控制空值识别与转换, 沿用 core 约定                                     |
| `disabled`、`readonly`      | 字段级禁用、只读; 底层控件是否可操作还取决于其实际实现                 |
| `hide`                      | 常规字段通过 `v-if` 隐藏; 分组与无 Field 的自定义内容按其页面说明处理  |

布局用 `group`、`cell-group` 不需要为了凑字段而虚构 `field`; 动态数组分组则必须绑定实际数组字段

## 数据源

- `options`: 静态数据源; 普通字段默认为数组, Area 使用行政区划映射对象
- `getOptions(callback, query, context)`: 获取异步选项, 可通过 `callback(data)` 或 Promise 返回数组提供结果, 不要同时使用两种返回通道
- `depend`、`dependFields`: 依赖值变化时清空当前字段并按约定重新获取选项
- `optionsDepend`、`optionsDependFields`: 依赖其他字段的数据源变化
- `resetByDependValueChange`: 控制依赖变化时是否重置字段, 默认 `true`

Picker 的选项是 `{ text, value }`, RadioGroup 和 CheckboxGroup 默认是 `{ label, value }`; 不能把同一种数据结构不加转换地传给全部控件

## Vant Field 属性与校验

`label`、`placeholder`、`rules`、`required`、`labelWidth`、`inputAlign` 等由组件透传给 Vant Field; `required` 用于显示必填标记, 真正阻止提交需配置 `rules`

```ts
import { defineOption } from '@xiaohaih/json-form-vant';

const config = defineOption([
    {
        field: 'name',
        t: 'input',
        label: '姓名',
        placeholder: '请输入姓名',
        debounceTime: 0,
        rules: [{ required: true, message: '请输入姓名', trigger: 'onBlur' }],
    },
]);
```

Vant 规则触发器使用 `onBlur`、`onChange`、`onSubmit`, 不是 ElementPlus 的 `blur`、`change`; 选填项使用正则时可设置 `validateEmpty: false` 放行空值

## 底层控件的属性与事件

Vant 适配层没有覆盖所有控件的统一 `contentProps`、`itemSlots` 接口, 不能照搬 ElementPlus 配置

- Picker: `pickerProps`、`pickerOn`、`pickerSlots`
- CheckboxGroup: `checkboxGroupProps` 与单项 `checkboxProps` 等
- Stepper: `stepperProps`、`stepperOn`、`stepperSlots`
- Upload: `uploadProps`、`uploadOn`、`uploadSlots`
- DynamicGroup 的 `contentProps` 仅作用于每行 DOM 容器

使用各组件实际声明的专属属性; 详见组件页与 [通用字段插槽](./share-slots.md)

## 相关文档

- [HForm](../guide/form.md)
- [示例汇总](/examples/index)
- [进阶组合式 API](../advanced/composables.md)
