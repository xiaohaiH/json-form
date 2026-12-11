# CustomRender 自定义渲染

`CustomRender` 用于自定义字段的渲染逻辑, 同时复用 json-form 的字段状态和表单上下文

## 适用场景

仅当内置控件和 [通用字段插槽](../shares/share-slots.md) 都无法满足展示或交互需求时使用; 它需要理解 `plain` 字段状态, 属于进阶能力; 普通输入、选择和布局请优先使用内置组件

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import UploadAndRenderSource from '../../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基本用法

字段由 [HForm](../guide/form.md) 渲染; 下方示例可直接编辑和运行

<SfcPlayground :source="UploadAndRenderSource" anchor-id="custom-render-sfc-source" />

::: details 基础配置片段

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

defineOption([
    {
        field: 'custom',
        t: 'custom-render',
        label: '自定义组件',
        render: (props) => () => h('div', '自定义内容'),
    },
]);
```

:::

## Props

除 [通用字段属性](../shares/share-props.md) 外, `CustomRender` 组件还支持以下特定属性:

### renderFormItem

- 类型: `boolean`
- 默认: `true`

是否渲染 `ElFormItem`

### render

- 类型: `(option: CustomRenderSlotOption<Query, OptionQuery>) => () => VNodeChild` 或组件对象
- 默认: `-`
- 必填: `true`

自定义渲染逻辑; `VNodeChild` 是 Vue 的可渲染内容类型

::: details 查看渲染参数

<<< ../declaration.ts#customRenderSlotOption

---

<<< ../declaration.ts#plain
:::

## 插槽

字段级 `slots` 的用法见 [通用字段插槽](../shares/share-slots.md); `render` 额外提供 `formItemProps`, 用于读取表单项属性; 自定义控件的值和事件需要在 `render` 中显式绑定

## 进阶示例

以下片段可用于替换完整示例中的 `config`

### 渲染可更新字段值的按钮

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { h } from 'vue';

const config = defineOption([
    {
        field: 'notice',
        t: 'custom-render',
        label: '提示',
        render: ({ plain }) => () => h(
            'button',
            { type: 'button', onClick: () => plain.change('已更新') },
            plain.checked.value || '点击更新',
        ),
    },
]);
```

## 注意事项

1. `CustomRender` 完全控制渲染逻辑, 也需要显式处理全局只读和禁用状态
2. 通过 `props.plain.checked.value` 访问当前值
3. 通过 `props.plain.change()` 更新数据
4. 可以通过 `renderFormItem` 控制是否渲染表单项
5. 可以渲染任何 Vue 组件或 HTML 元素
6. 可以处理任何用户交互事件

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md): 字段值、默认值与联动
- [通用字段插槽](../shares/share-slots.md): 字段扩展与插槽参数
