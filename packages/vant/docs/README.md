# Vant 组件文档

面向 Vue 3 与 Vant 4 的 JSON Form 使用文档, 包含指南、通用字段配置、组件接口和可编辑 SFC 示例; 旧版兼容项单独说明

## 本地开发

在仓库根目录运行:

```bash
pnpm build:core
pnpm build:vant
pnpm --filter @xiaohaih/json-form-vant docs:dev
```

构建产物存在时, 预览使用本地 `dist/index.umd.js`; 缺少产物时回退至已发布 CDN 版本; 修改库代码后重新构建并重启文档, 不依赖固定的本地文件服务器端口

```bash
pnpm build:docs:vant-v3
```

命令中的 `vant-v3` 是现有工作区脚本名称, 并不表示本站交互预览使用 Vant 3

## 文档结构

- `options/guide/`: 安装、快速上手、HForm 与实现原理
- `options/shares/`: 通用字段属性与通用字段插槽
- `options/components/`: 各组件的场景、用法、接口和注意事项
- `options/advanced/`: core 组合式 API 与扩展边界
- `examples/index.md`: 所有 SFC 示例的统一入口
- `vue-components/examples/`: 文档与示例页共用的完整 SFC

## 维护约定

保留现有页面路径和 API 名称, 不修改 core 或组件来迁就示例; 使用数组配置与实际 Vant 属性, 新增 SFC 必须进入示例汇总

一次性验证脚本放在根目录 `.tmp/verification/`, 不进入正式测试套件; 验证需覆盖文档构建、链接和真实交互, 不以构建成功替代浏览器检查
