# ElementUI 文档

基于 Vue 2.7 与 Element UI 2 的 JSON Form 使用文档; 文档宿主使用 VitePress 的 Vue 3, 可编辑示例在独立 iframe 中运行 Vue 2

## 文档结构

- `options/guide/`: 安装、快速上手、HForm 与实现原理
- `options/shares/`: 通用字段属性与通用字段插槽
- `options/components/`: 19 个现有字段与分组类型
- `options/advanced/`: 自定义字段与容器的组合式 API
- `examples/index.md`: 全部交互示例汇总
- `vue-components/examples/`: 可复制的 Vue 2 JavaScript SFC
- `vue-components/sfc-playground.vue`: 版本隔离、在线编辑与预览

## 开发与构建

在仓库根目录运行:

```bash
pnpm build:el
pnpm dev:docs:el-v2
pnpm build:docs:el-v2
```

首次预览需要联网加载 Vue 2、Element UI、vue-demi 和 UnoCSS 运行时; 优先使用工作区构建的表单 UMD, 缺失时回退到已发布版本; 组件源码变化后先重新构建适配包, 再重启文档服务

## 维护约定

- 不将 ElementPlus 专属字段、插槽或日期格式照搬到本包
- 新增 SFC 示例必须关联到示例汇总页
- 不为文档修改 core 或适配组件实现
- 一次性验证放在根目录 `.tmp/verification/`, 不加入正式测试套件

## 相关链接

- [GitHub 仓库](https://github.com/xiaohaiH/json-form)
- [Element UI 官方文档](https://element.eleme.cn/)
- [核心库文档](https://github.com/xiaohaiH/json-form/tree/master/packages/core)
