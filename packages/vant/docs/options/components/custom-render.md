# CustomRender 自定义渲染

在 JSON 表单中组合资源选择卡片、地址编辑器等业务控件, 保留字段值管理能力

<script setup>
import SfcPlayground from '../../vue-components/sfc-playground.vue';
import Source from '../../vue-components/examples/upload-and-render.vue?raw';
</script>

## 基本用法

会议室卡片显示名称、位置、人数和设施; 点击入口或更换时打开底部选择面板, 支持搜索、单选和确认; 取消不会修改字段, 确认后保存资源对象

<SfcPlayground :source="Source" anchor-id="custom-render-sfc-source" />

## Props

- `render`: 必传; 函数接收 `{ props, plain }`, 返回渲染函数, 也可使用组件定义
- `renderField`: 默认 `true`; 设为 `false` 时直接渲染内容, 不是 ElementPlus 的 `renderFormItem`

## 插槽

有 Field 包装时支持 `slots`; 自定义控件自己的插槽在 `render` 中处理, 没有统一的 `itemSlots`

## 对象字段摘要

完整示例包含选择面板和校验, 以下片段只展示对象读取与清空

```ts
import { defineOption } from '@xiaohaih/json-form-vant';
import { Button as VanButton } from 'vant';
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
                h(VanButton, { nativeType: 'button', disabled: locked, onClick: () => plain.change(null) }, () => '移除'),
            ]);
        },
    },
]);
```

## 注意事项

- 外层函数建立渲染逻辑, 内层读取响应式状态; 更新使用 `plain.change(value)`
- 自定义按钮需要主动处理只读和禁用, 确认选择前也应检查状态
- 完整示例的对象校验从 `model.room` 读取, 不依赖 Field 的字符串显示值; 使用 `name: 'room'` 关联校验字段
- 选择草稿与表单字段分开保存, 重置时同时关闭选择面板并清除校验状态
- 当前 `renderField: false` 分支不自动根据 `hide` 隐藏内容, 必要时由渲染逻辑处理

## 相关文档

- [通用字段插槽](../shares/share-slots.md)
- [示例汇总](/examples/index)
