# CustomRender 自定义渲染

使用 Vue 2 组件选项对象, 将资源选择面板、摘要卡片和字段操作组合为结构化字段

## 适用场景

资源选择卡片、地址编辑器等业务控件; 普通输入优先使用内置封装, 仅调整布局时使用 [Group](./group.md)

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import UploadAndRenderSource from '../../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基本用法

会议室卡片支持搜索、单选、确认、更换和移除; 选择面板使用独立草稿, 确认后通过 `plain.change()` 写入对象, 取消不会改变当前字段; 示例也包含必填校验、重置、只读和禁用

<SfcPlayground :source="UploadAndRenderSource" anchor-id="custom-render-sfc-source" />

::: details 对象字段摘要配置

以下片段仅展示对象读取与清空, 选择面板见上方完整示例

```ts
import { defineOption } from '@xiaohaih/json-form-el';
import { Button as ElButton } from 'element-ui';

const config = defineOption([
    {
        field: 'room',
        t: 'custom-render',
        label: '会议室',
        initialValue: null,
        render: {
            props: ['plain'],
            render(h) {
                const room = this.plain.checked.value;
                const locked = this.plain.globalDisabled.value || this.plain.globalReadonly.value;
                if (!room) return h('span', '尚未选择会议室');
                return h('div', [
                    h('strong', room.name),
                    h('p', `${room.location} · ${room.capacity} 人`),
                    h(ElButton, {
                        props: { disabled: locked },
                        on: { click: () => this.plain.change(null) },
                    }, '移除'),
                ]);
            },
        },
    },
]);
```

:::

## Props

| 属性           | 默认值 | 说明                                   |
| -------------- | ------ | -------------------------------------- |
| render         | 必填   | Vue 2 组件选项对象, 或返回该对象的工厂 |
| renderFormItem | true   | 是否创建 ElFormItem 包装               |
| field          | -      | 绑定的数据字段                         |

同时支持适用的 [通用字段属性](../shares/share-props.md); 组件对象可声明接收 `props`、`plain`、`formItemProps`, 后者是实际表单项属性的 Ref

## 插槽

自定义内容由 render 对象负责, 没有统一的 `itemSlots`; 推荐通过组件 props 接收字段状态

## 注意事项

- Vue 2 渲染函数使用 `props`、`attrs`、`on` 分组, 不直接使用 Vue 3 VNode
- 通过 `plain.checked.value` 读取对象, 通过 `plain.change(value)` 更新; 只读或禁用时也应阻止确认和移除
- 对象字段可使用 `type: 'object'` 的必填规则, 清空后重新校验, 重置后清除错误状态
- `renderFormItem: false` 时当前模板不依赖 hide 决定是否渲染, 条件显示应在配置生成时处理

## 相关文档

- [通用字段插槽](../shares/share-slots.md)
- [Group](./group.md)
