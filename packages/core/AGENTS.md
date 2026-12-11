# Core: A 核心开发与 B 核心测试

`packages/core/` 只包含无 UI 的通用表单逻辑, 必须通过 `vue-demi` 兼容 Vue 2/3; 禁止引入 Element、Vant 或其他 UI 库

## A - 核心开发

- `use/wrapper/` 负责表单容器、注册、查询、搜索和重置; `use/plain/` 负责字段值、默认值、依赖和数据源
- 修改 provider/inject 通信前检查 `use/constant.ts` 的既有契约, 并兼顾适配层调用
- 优先在既有响应式流程中做最小改动; 不要为单点问题引入相互耦合的 `watch` 链
- 公共 API 变化必须同步类型和包入口导出, 并说明行为、边界和兼容性影响
- 完成后运行 `pnpm build:core`

## B - 核心测试

- 行为、公共契约、默认值、初始化、依赖变化或 provider/inject 通信变化时, 更新 `**/__test__/*.spec.ts` 或 `*.spec.tsx`; 按职责拆分到 `use/__test__/plain.spec.tsx`、`wrapper.spec.tsx`、`deep-path.spec.tsx`, 并用 `integration.spec.tsx` 保留组合回归覆盖
- 覆盖正常路径、边界输入和回归场景, 断言用户可观察的行为而非私有实现; 异步断言使用 `async`、`nextTick` 或合适的 flush 操作
- 运行 `pnpm --filter @xiaohaih/json-form-core test`; 测试发现生产缺陷时修复实现并重新验证, 不以放宽断言掩盖问题
