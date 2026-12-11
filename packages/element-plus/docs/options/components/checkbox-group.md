# CheckboxGroup 复选框组

`CheckboxGroup` 组件是一个基于 Element Plus 复选框组的封装组件, 支持多选功能和选项配置

## 适用场景

用于从一组固定选项中选择多个值, 例如兴趣、权限或标签; 选项很多时可使用多选 [Select](./select.md) 节省页面空间; 单个布尔值请使用 [Checkbox](./checkbox.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import ChoiceControlsSource from '../../vue-components/examples/choice-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="ChoiceControlsSource" anchor-id="checkbox-group-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'hobbies',
        t: 'checkbox-group',
        label: '兴趣爱好',
        options: [
            { label: '阅读', value: 'reading' },
            { label: '音乐', value: 'music' },
            { label: '运动', value: 'sports' },
        ],
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElCheckboxGroup 自带的 Props](https://element-plus.org/zh-CN/component/checkbox.html#checkboxgroup-attributes) 外, `CheckboxGroup` 组件还支持以下特定属性:

### labelKey

- 类型: `string`
- 默认: `'label'`

展示的字段

### valueKey

- 类型: `string`
- 默认: `'value'`

提交的字段

### type

- 类型: `'checkbox' | 'button'`
- 默认: `-`

按钮类型(checkbox|button), 默认 checkbox

### disabledKey

- 类型: `string`
- 默认: `'disabled'`

选项禁用字段

### itemProps

- 类型: `Record<string, unknown>`
- 默认: `-`

传递给每个 `ElCheckbox` 或 `ElCheckboxButton` 的属性, 例如 `size`、`border`; 具体可用属性见 [Element Plus Checkbox](https://element-plus.org/zh-CN/component/checkbox.html#checkbox-attributes)

## 插槽

- 插槽项请参考 [`ElCheckbox.slots`](https://element-plus.org/zh-CN/component/checkbox.html#checkbox-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含选项 `option` 和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'sex',
        t: 'checkbox-group',
        label: '性别',
        itemSlots: {
            default: ({ option }) => h('span', `自定义-${option.label}`),
        },
        options: [
            { label: '男', value: '1' },
            { label: '女', value: '2' },
        ],
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入

### 基础复选框组 + 自定义字段名 + 禁用特定字段

```ts
defineOption([
    {
        field: 'skills',
        t: 'checkbox-group',
        label: '技能',
        labelKey: 'name',
        valueKey: 'id',
        options: [
            { name: 'JavaScript', id: 'js' },
            { name: 'TypeScript', id: 'ts' },
            { name: 'Vue', id: 'vue' },
            { name: 'React', id: 'react', disabled: true },
        ],
    },
]);
```

### 按钮样式 + 校验

```ts
defineOption([
    {
        field: 'colors',
        t: 'checkbox-group',
        label: '颜色',
        type: 'button',
        options: [
            { label: '红色', value: 'red' },
            { label: '绿色', value: 'green' },
            { label: '蓝色', value: 'blue' },
        ],
        rules: [
            { required: true, message: '不能为空' },
            { validator(rule, value, cb) {
                if (!value) return cb([]);
                cb(value.includes('green') ? [] : ['绿色是必不可少的']);
            } },
        ],
    },
]);
```

### 远程数据

`fetchTags` 为需自行实现的业务请求函数; 以下泛型表示返回数据类型, 函数应返回 `Promise<T>`; `label` 为标签文本, `value` 为选中值, `disabled` 可选

```ts
defineOption([
    {
        field: 'tags',
        t: 'checkbox-group',
        label: '标签',
        async getOptions(callback) {
            const tags = await fetchTags<{ label: string; value: string; disabled?: boolean }[]>();
            callback(tags);
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElCheckboxGroup` 组件所有的 `Props`
3. 选项对象需要包含 `label` 和 `value` 字段, 可通过 `labelKey` 和 `valueKey` 自定义字段名
4. 设置 `type: 'button'` 可以显示为按钮样式
5. 可以通过 `disabled` 字段禁用特定选项

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
