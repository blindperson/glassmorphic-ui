# 贡献指南（Contributing）

感谢你关注并为 **Glassmorphic UI** 贡献代码！

## 本地开发

需要 Node.js `>= 22` 与 `pnpm`。

```bash
pnpm install
pnpm dev          # 启动 Next.js App Router 文档站（apps/docs）
pnpm test         # 运行 Vitest 单元测试
pnpm verify:docs  # 校验公开 API、文档与测试覆盖一致性
pnpm check        # 全量校验：verify:docs -> typecheck -> test -> build
```

## 新增或修改公共组件规范

所有公共组件均以「单组件单文件」组织在 `packages/react/src/components/` 下，提交变更时需同步完成：

1. **组件实现**：在 `packages/react/src/components/Glass*.tsx` 编写严格 TypeScript 实现，顶部标注 `'use client'`，适用时使用 `forwardRef`，优先使用原生语义元素。
2. **公共导出**：在 `packages/react/src/index.ts` 导出值与公开类型。
3. **样式与降级**：在 `packages/react/src/styles.css` 与 `packages/tokens/tokens.css` 维护样式，确保同时支持 Light、Dark、降低透明度（`.gm-reduce-transparency` 与 `@media (prefers-reduced-transparency: reduce)`）、减少动效与 320px 响应式宽度。
4. **文档与示例**：在 `apps/docs/src/data/components.ts` 补充组件元数据、API 表与无障碍说明，并在 `apps/docs/src/demos/` 及 `apps/docs/src/views/ComponentPage.tsx` 添加可运行 `DemoCase`。
5. **单元测试**：在 `packages/react/test/` 对应分类的测试文件中补齐交互与无障碍断言。

## 提交与版本记录

- 提交 PR 前请确保 `pnpm check` 以退出码 `0` 通过（GitHub Actions CI 会自动执行同一命令）。
- 涉及公共包 API 或可见行为变更时，可通过 `pnpm changeset` 记录版本变更说明。
- 不要手工修改 `packages/react/dist/` 或 `apps/docs/.next/` 等构建产物。
