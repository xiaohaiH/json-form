# CustomRender 自定义渲染

`CustomRender` 用于组合已有控件没有覆盖的业务交互, 同时复用 json-form 的字段状态和表单上下文

## 适用场景

资源选择卡片、地址编辑器等结构化字段; 普通输入优先使用内置组件, 只调整布局或局部内容时使用 [通用字段插槽](../shares/share-slots.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import UploadAndRenderSource from '../../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基本用法

会议室卡片支持搜索、单选、确认、更换和移除; 候选项保存在选择草稿中, 只有确认后才通过 `plain.change()` 写入资源对象; 取消不改变当前字段

<SfcPlayground :source="UploadAndRenderSource" anchor-id="custom-render-sfc-source" />

## Props

除 [通用字段属性](../shares/share-props.md) 外, `CustomRender` 组件还支持以下属性:

### renderFormItem

- 类型: `boolean`
- 默认: `true`

是否渲染 `ElFormItem`

### render

- 类型: `(option: CustomRenderSlotOption<Query, OptionQuery>) => () => VNodeChild` 或组件对象
- 必填: `true`

外层函数建立渲染逻辑, 内层函数读取响应式字段值

::: details 查看渲染参数

<<< ../declaration.ts#customRenderSlotOption

---

<<< ../declaration.ts#plain
:::

## 插槽

字段级 `slots` 见 [通用字段插槽](../shares/share-slots.md); `render` 额外提供 `formItemProps`, 自定义控件需要显式绑定值和事件

## 对象字段的读取与清空

完整示例还包含选择面板; 以下片段只演示资源摘要与字段清空

```ts
import { defineOption } from '@xiaohaih/json-form-plus';
import { ElButton } from 'element-plus';
import { h } from 'vue';

const config = defineOption([
    {
        field: 'room',
        t: 'custom-render',
        label: '会议室',
        initialValue: null,
        render: ({ plain }) => () => {
            const room = plain.checked.value;
            const locked = plain.globalDisabled.value || plain.globalReadonly.value;
            if (!room) return h('span', '尚未选择会议室');
            return h('div', [
                h('strong', room.name),
                h('p', `${room.location} · ${room.capacity} 人`),
                h(ElButton, { disabled: locked, onClick: () => plain.change(null) }, () => '移除'),
            ]);
        },
    },
]);
```

## 注意事项

- 通过 `plain.checked.value` 读取对象, 通过 `plain.change(value)` 整体更新, 不只更新卡片展示文案
- 自定义交互需要处理全局只读和禁用状态, 确认操作前也应重新检查
- 对象字段可使用 `type: 'object'` 的必填规则; 完整示例包含校验和重置
- 选择草稿与字段值分开保存, 避免点击候选项就覆盖现有资源

## 相关文档

- [HForm](../guide/form.md): 表单数据、校验和提交
- [通用字段属性](../shares/share-props.md)
- [通用字段插槽](../shares/share-slots.md)
