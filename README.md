# Glassmorphic UI

面向 React 18+ / Next.js App Router 的动态玻璃材质 UI 组件库（TypeScript 严格模式）。不仅追求透明、模糊、环境取色与边缘高光，更把可读性、原生语义、键盘交互、响应式布局与透明度降级作为组件契约。

> 项目演进阶段与路线图见：[`docs/roadmap.md`](docs/roadmap.md) · 贡献规范见：[`CONTRIBUTING.md`](CONTRIBUTING.md)

## 特性亮点

- **45 个公开 API（43 个组件 + 2 个 Hook）**：覆盖基础、布局、导航、表单、数据展示、反馈与浮层（含 `GlassCommandPalette`、`GlassSegmented`、`GlassPopover`/`GlassPopconfirm`、`GlassAvatar`、`GlassCollapse`、`GlassTable`、标准 ISO `GlassQRCode`、`GlassToastProvider` 等）。
- **独立标准 CSS**：`@glassmorphic-ui/react/styles.css` 不强制依赖 Tailwind CSS；同时提供 `@glassmorphic-ui/tokens` 与 `@glassmorphic-ui/tailwind-plugin`（Tailwind v4 CSS-first）。
- **Next.js App Router & SSR 就绪**：所有组件已声明 `'use client'` 与 `forwardRef`，Portal 浮层内置 `document` 守卫、滚动锁引用计数与明暗/降透明主题同步。
- **默认无障碍与可靠降级**：全键盘操作、44px 触控基线、同时支持手动 `reduceTransparency` 与系统 `prefers-reduced-transparency` / `prefers-reduced-motion`。
- **完整文档站（`apps/docs`）**：基于 Next.js 16 App Router（SSR/SSG），内置 `⌘K` 全局搜索、在线主题 Token 定制器（支持实时调参导出 CSS）、可切换预览画布与真实场景模板 `/showcase`。

## 快速启动

```bash
pnpm install
pnpm dev          # 启动文档站（Next.js App Router）
pnpm check        # 运行 API-文档一致性校验、typecheck、Vitest 单测与全量构建
```

## 仓库结构

```text
glassmorphic-ui/
├── apps/
│   └── docs/                     # Next.js 16 App Router 文档站 (@glassmorphic-ui/docs)
├── packages/
│   ├── react/                    # React 组件包 (@glassmorphic-ui/react)
│   │   ├── src/components/       # 单组件单文件实现
│   │   ├── src/utils/            # 浮层定位、滚动锁、ISO QR 编码等内部工具
│   │   ├── src/styles.css        # 独立组件样式入口
│   │   └── test/                 # 按分类拆分的 Vitest 单元测试
│   ├── tokens/                   # 语义设计 Token (@glassmorphic-ui/tokens)
│   └── tailwind-plugin/          # Tailwind CSS v4 材质插件 (@glassmorphic-ui/tailwind-plugin)
├── scripts/verify-docs.mjs       # 公开 API ↔ 文档 ↔ Demo ↔ 测试一致性防漂移校验
├── docs/                         # 路线图与组件覆盖度分析
└── .github/workflows/ci.yml      # GitHub Actions CI
```

## 在项目中使用

```tsx
import { GlassButton, GlassCard, GlassProvider, GlassToastProvider } from '@glassmorphic-ui/react'
import '@glassmorphic-ui/react/styles.css'

export function App() {
  return (
    <GlassProvider theme="dark">
      <GlassToastProvider>
        <GlassCard variant="thick">
          <GlassButton variant="filled">开始使用</GlassButton>
        </GlassCard>
      </GlassToastProvider>
    </GlassProvider>
  )
}
```

### 配合 Tailwind CSS v4 插件（可选）

```css
@import "tailwindcss";
@import "@glassmorphic-ui/tokens/css";
@import "@glassmorphic-ui/tailwind-plugin/css";
```

## 常用脚本

```bash
pnpm dev           # 启动文档站开发服务器
pnpm preview       # 启动文档站生产 SSR 服务（需先 build）
pnpm verify:docs   # 校验公开 API、文档、Demo 与测试覆盖一致性
pnpm typecheck     # 对 React 包与文档站运行 TypeScript 严格检查
pnpm test          # 运行 Vitest 单元测试
pnpm build         # 依次构建 @glassmorphic-ui/react 与 @glassmorphic-ui/docs
pnpm check         # 依次执行 verify:docs、typecheck、test、build
```

> 仓库使用 Changesets 管理版本；当前工作区包保持 `private: true`，在正式发布前由维护者确认放开。

## License

[MIT](./LICENSE)
