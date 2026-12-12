# Vant 表单示例

基于 Vue 3、Vant 4、TypeScript 和 Vite 的可运行示例, 用于演示和验证工作区包 `@xiaohaih/json-form-vant` 的公共用法, 不是通用的 Vue 项目模板

目录名中的 `vue3` 表示 Vue 版本, 不代表 Vant 版本

## 示例内容

- 展示 Vue、Vant、表单适配包和 core 的版本信息
- 通过折叠面板组织表单校验和条件查询两个演示区域
- 表单校验: 通过配置渲染表单, 展示当前表单数据, 支持提交、整体校验、逐字段校验、清空校验和重置, 提交结果输出到浏览器控制台
- 条件查询: 展示查询条件配置、数据回填、搜索和重置

## 本地运行

在仓库根目录执行, 使用仓库约定的 Node.js 和 pnpm 版本, 具体要求见根目录 `package.json` 的 `devEngines`

```bash
pnpm install
pnpm vant-v3
```

开发服务默认地址为 `http://localhost:2002`, 实际地址以终端输出为准

## 构建与预览

在仓库根目录执行:

```bash
pnpm build:vant-v3
pnpm preview:vant-v3
```

构建产物位于当前示例的 `dist/` 目录, 预览服务默认端口为 `2022`, 访问地址以终端输出为准

## 代码入口

- `src/main.ts`: 应用初始化
- `src/App.vue`: 版本信息和折叠面板
- `src/components/example-form.vue`: 表单数据、提交与校验操作
- `src/components/condition.vue`: 条件查询交互
- `src/share/form.tsx`: 表单配置
- `src/share/condition.tsx`: 条件查询配置
- `vite.config.ts`: 开发、构建和预览配置

本示例通过 workspace 依赖使用本地适配包, 完整用法见 [Vant 适配包说明](../../packages/vant/README.md)
