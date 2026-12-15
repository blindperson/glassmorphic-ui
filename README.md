# glassmorphic-ui · Component Docs

面向 React 的动态玻璃材质组件库与组件文档站。文档站提供按类别浏览的组件入口、可运行 Demo、API、键盘 / ARIA / 降级说明，并保留 Playground 用于在主题、背景和透明度偏好下整体验证。

> 项目阶段、已交付能力和下一步计划请看：[路线图](docs/roadmap.md)。

## 启动

```bash
pnpm install
pnpm docs:dev
```

浏览器打开 Vite 输出的本地地址（通常为 `http://localhost:5173`）。

## 构成

- `packages/react/src/index.ts`：React 包的唯一公开导出面；文档 Demo 仅从该入口消费组件。
- `packages/react/src/glass*.tsx`：`GlassProvider`、`GlassCard`、`GlassButton`、`GlassDock`、`GlassTabs`、`GlassInput`、`GlassTooltip`、`GlassModal`、`GlassSheet` 及类型实现。
- `packages/tokens/tokens.css`：可独立导入的语义 Token 单一来源。
- `packages/tailwind-plugin/glassmorphic.css`：Tailwind v4 CSS-first 插件，提供 `gm-glass-*` 与 `gm-glass-edge` 工具类及透明度降级。
- `src/main.tsx`：Vite 文档站入口，包含 hash 路由、组件索引、逐组件 Live Demo / API / 无障碍内容和 Playground。
- `src/styles.css`：文档站壳层样式；组件样式来自 React 包的 `styles.css`。

> 根目录 `src/components/*` 是历史演示镜像，不是文档或发布 API 的来源。

## 在其他项目中使用 Token 与 Tailwind v4 插件

安装发布后的两个包后，在应用的全局 CSS 中按以下顺序导入：

```css
@import "tailwindcss";
@import "@glassmorphic-ui/tokens/css";
@import "@glassmorphic-ui/tailwind-plugin/css";
```

之后即可使用 `gm-glass-thin`、`gm-glass-regular`、`gm-glass-thick`、`gm-glass-bar`、`gm-glass-solid` 与 `gm-glass-edge`。插件在 `prefers-reduced-transparency` 下自动降级；应用级别也可在 Provider 根节点添加 `gm-reduce-transparency`。

## 已覆盖的降级

- `prefers-reduced-transparency: reduce`：关闭 backdrop blur，改用实色表面。
- `prefers-reduced-motion: reduce`：取消动画/过渡。
- 小屏响应式布局。

> 本版为 M1 基础组件交付，不是完整组件库。Tokens 与 Tailwind v4 CSS-first 插件已拆出为工作区包；下一阶段可补充测试、独立发布配置与更丰富的复合组件。

## 开发质量检查

```bash
pnpm test       # Vitest + Testing Library：键盘、焦点、ARIA 与 Portal 生命周期
pnpm typecheck  # TypeScript 检查
pnpm docs:build # 先构建 @glassmorphic-ui/react，再构建文档站
pnpm build      # docs:build 的兼容别名
pnpm check      # 连续执行 typecheck、test、build
```

仓库使用 Changesets 记录将来的包版本变化。当前所有包都保持 `private: true`：工程具备发布布局，但不会自动发布 npm，也不会创建远程仓库。

## React 组件包

演示站通过工作区中的 `@glassmorphic-ui/react` 消费组件。发布后，应用可使用：

```tsx
import { GlassButton, GlassCard, GlassProvider } from "@glassmorphic-ui/react";
import "@glassmorphic-ui/react/styles.css";
```

`react` 和 `react-dom` 是 peer dependencies。服务端渲染时 Modal/Sheet 不访问 `document`；它们仅在客户端打开后创建 Portal。仍建议将交互式 Overlay 放在客户端组件边界中。
