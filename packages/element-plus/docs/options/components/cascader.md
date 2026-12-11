# Cascader 级联选择器

`Cascader` 组件是一个基于 Element Plus 级联选择器的封装组件, 支持多级数据的选择

## 适用场景

用于按路径逐级选择省市、部门等层级数据; 需要直接浏览树节点或同时展示父子节点时, 优先使用 [TreeSelect](./tree-select.md); 开始前请先了解 [HForm](../guide/form.md) 与 [通用字段属性](../shares/share-props.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import SelectionControlsSource from '../../vue-components/examples/selection-controls.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="SelectionControlsSource" anchor-id="cascader-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';

defineOption([
    {
        field: 'region',
        t: 'cascader',
        label: '地区',
        options: [
            {
                value: 'beijing',
                label: '北京',
                children: [{ value: 'haidian', label: '海淀区' }],
            },
            {
                value: 'tianjin',
                label: '天津',
                children: [{ value: 'heping', label: '和平区' }],
            },
        ],
    },
]);
```

:::

## Props

除了 [通用字段属性](../shares/share-props.md) 和 [ElCascader 自带的 Props](https://element-plus.org/zh-CN/component/cascader.html#cascader-attributes) 外, `Cascader` 组件还支持以下特定属性:

### filterable

- 类型: `boolean`
- 默认: `true`

是否可过滤

### clearable

- 类型: `boolean`
- 默认: `true`

是否可清除

## 插槽

- 插槽项请参考 [`ElCascader.slots`](https://element-plus.org/zh-CN/component/cascader.html#cascader-slots)

通过 `itemSlots` 透传 Element Plus 控件的插槽; 回调参数包含控件原有参数和 `props`、`plain`; 字段级 `slots` 与参数用法见 [通用字段插槽](../shares/share-slots.md)

::: details 插槽示例

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'address',
        t: 'cascader',
        label: '地区',
        placeholder: '请选择',
        itemSlots: {
            default: ({ data }) => h('span', data.label),
        },
        options: [],
    },
]);
```

:::

## 进阶示例

以下片段可用于替换完整示例中的 `config`; 使用 `defineOption` 前需从 `@xiaohaih/json-form-plus` 导入; 使用 `h` 时从 `vue` 导入

### 基础级联选择 + 表单校验

```ts
defineOption([
    {
        field: 'address',
        t: 'cascader',
        label: '地址',
        placeholder: '请选择',
        showAllLevels: false,
        props: { label: 'title', value: 'code', checkStrictly: true, emitPath: false },
        initialValue: 'hangzhou',
        options: [
            {
                code: 'zhejiang',
                title: '浙江',
                children: [
                    {
                        code: 'hangzhou',
                        title: '杭州',
                        children: [{ code: 'xihu', title: '西湖区' }],
                    },
                ],
            },
        ],
        rules: [
            { required: true, message: '不能为空' },
        ],
    },
]);
```

### 远程数据 + 各级对应不同字段 + 定义插槽

```ts
defineOption([
    {
        field: 'address',
        t: 'cascader',
        label: '地区',
        placeholder: '请选择',
        showAllLevels: false,
        itemSlots: {
            empty: () => h('div', '暂无数据'),
        },
        fields: ['province', 'city', 'region'],
        getOptions(callback) {
            setTimeout(() => {
                callback([
                    {
                        value: 'zhejiang',
                        label: '浙江',
                        children: [
                            {
                                value: 'hangzhou',
                                label: '杭州',
                                children: [{ value: 'xihu', label: '西湖区' }],
                            },
                            {
                                value: 'ningbo',
                                label: '宁波',
                                children: [{ value: 'yinzhou', label: '鄞州区' }],
                            },
                        ],
                    },
                    {
                        value: 'beijing',
                        label: '北京',
                        children: [
                            { value: 'chaoyang', label: '朝阳区', },
                            { value: 'tongzhou', label: '通州区', },
                        ],
                    },
                ]);
            }, 2000);
        },
    },
]);
```

## 注意事项

1. 支持 `ElFormItem` 组件所有的 `Props`
2. 支持 `ElCascader` 组件所有的 `Props`

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段配置、联动与 `contentProps`
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
