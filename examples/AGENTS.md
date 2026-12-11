# 示例: E - 可运行示例

维护 `el-vue2/`、`plus-vue3/` 和 `vant-vue3/` 的可运行示例; 示例用于验证并展示工作区包的公共用法, 不承载可复用库逻辑, 也不得复制内部实现

- 页面入口在 `src/App.vue`, 可复用演示组件放在 `src/components/`, 共享表单配置放在 `src/share/`
- 新增或变更功能应覆盖完整用户流程, 例如默认值、回填、字段依赖、异步选项、校验、提交和重置
- 文案、注释和说明使用简体中文, 配置保持直观
- 运行对应 `pnpm build:el-v2`、`pnpm build:plus-v3` 或 `pnpm build:vant-v3`; 必要时启动开发服务进行手工验证

## 代码风格

- 使用 interface 定义 Props
- 优先使用 unocss 生成样式
- Never 使用 any 类型
- Never 使用内联样式
