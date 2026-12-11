# Element Plus 文档: D - UI 使用文档

维护本适配包已实现、已导出能力的简体中文使用文档; 写作前核对实际类型、组件实现、入口导出和现有示例; 不得臆造 API、默认值或兼容性

- 组件文档放在 `options/components/`, 指南放在 `options/guide/`, 沿用相邻文档的结构和术语
- props、事件、插槽或暴露方法变化时, 更新对应说明并提供最小可复制的 Vue 示例
- API 名称、代码和命令保持英文原样; 不要修改 core、组件实现或示例应用来迁就文档
- 运行 `pnpm lint`; 文档站受影响时运行 `pnpm build:docs:plus-v3`
- 新增的示例优先用数组配置

```ts
defineOption([
    {
        name: 'age',
        t: 'input-number',
        label: '年龄',
    },
]);
```

- 每增加一个示例都需要在示例页面中关联该示例

## 代码风格

- 使用 interface 定义 Props
- 优先使用 unocss 生成样式
- Never 使用 any 类型
- Never 使用内联样式
