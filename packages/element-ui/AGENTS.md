# Element UI: C - UI 适配扩展

此包是 Vue 2.7 的 Element UI 适配层; 复用 core 的 `usePlain`、`useWrapper`; 只处理控件映射、事件、插槽和展示, 不复制通用状态逻辑

- 新组件使用 `components/{kebab-case}/`, 包含 `index.vue`、`index.ts`、`types.ts`, 并同步组件入口与类型导出
- 与 Element Plus、Vant 的 API 尽量对齐, 同时尊重 Vue 2 与 Element UI 的限制
- 不随意修改 core 契约; 需要通用能力时先按 `packages/core/AGENTS.md` 的边界处理
- 完成后运行 `pnpm build:el`; 用户可见 API 变更时同步检查 `docs/AGENTS.md` 和 `examples/AGENTS.md`
