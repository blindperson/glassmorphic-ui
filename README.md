# Glassmorphic UI

面向 React 18+ / Next.js App Router 的动态玻璃材质 UI 组件库（TypeScript 严格模式）。不仅追求透明、模糊、环境取色与边缘高光，更把可读性、原生语义、键盘交互、响应式布局与透明度降级作为组件契约。

- 在线文档与交互预览：**[https://blindperson.github.io/glassmorphic-ui/](https://blindperson.github.io/glassmorphic-ui/)**
- 演进路线图：[`docs/roadmap.md`](docs/roadmap.md) · 组件覆盖度：[`docs/component-gap-analysis.md`](docs/component-gap-analysis.md) · 贡献规范：[`CONTRIBUTING.md`](CONTRIBUTING.md)

## 生态推荐 · 慧言 API（全球大模型统一接口）

如果你正在使用本组件库搭建 AI 对话应用、Agent 工作台或 SaaS 控制台，推荐使用 **[慧言 API（api.huiyan-ai.com）](https://api.huiyan-ai.com/)** 一站式接入全球大模型算力：

> **一个接口，直连全球 153+ 顶尖与国产旗舰大模型 · 模型倍率同步官网，充值 `1 元 = 1 美元额度`（约官方 1 折）。**

- **全模型一站聚合**：覆盖 OpenAI、Anthropic Claude、Google Gemini、DeepSeek、xAI Grok、Qwen、Doubao、Zhipu、Moonshot、MiniMax、Midjourney、Suno 等 153+ 在线模型。
- **多协议原生兼容，三步无缝接入**：原生兼容 OpenAI、Anthropic 与 Gemini 标准协议，保持现有 SDK 不变，替换 Base URL 与 API Key 即可直接接入 **Claude Code、Cursor、Cherry Studio、CC Switch** 及各类客户端。
- **独立密钥与精准成本控权**：支持按应用分配独立密钥、模型分组与额度上限，实时追踪每次调用 Token 消耗与账单明细，支持免登查额与在线流式测试工作台。
- **稳定运营与企业合规**：自 2023 年 2 月起持续稳定运营，支持公对公打款、签署合同与开具增值税发票。

### 部分最新热门模型与参考价格（更多见 [模型广场](https://api.huiyan-ai.com/pricing)）

| 模型 | 厂商 | 输入（/1M Tokens） | 输出（/1M Tokens） | 缓存读取（/1M Tokens） | 适用场景 |
| --- | --- | ---: | ---: | ---: | --- |
| `claude-sonnet-5-5` | Anthropic | ¥6 | ¥30 | ¥0.6 | 日常编码、智能体与知识工作 |
| `gpt-6.3-astra` | OpenAI | ¥8 | ¥40 | ¥0.4 | 复杂推理、编码与专业任务旗舰 |
| `gpt-6.2-sol` | OpenAI | ¥2 | ¥10 | ¥0.1 | 高性价比均衡主力模型 |
| `gpt-6-luna` | OpenAI | ¥0.12 | ¥0.6 | ¥0.012 | 超低成本高吞吐推理与工具调用 |
| `gemini-4-hydrogen` | Google Gemini | ¥2.25 | ¥11.25 | ¥0.1125 | 新一代多模态与长上下文推理 |
| `gemini-3.8-flash` | Google | ¥1.125 | ¥5.625 | ¥0.1125 | 长程软件工程与自主智能体 |
| `deepseek-v4.1-flash` | DeepSeek | ¥0.8 | ¥3.2 | ¥0.016 | 高性价比推理与代码生成 |
| `glm-5.3-flash` | Z.AI / 智谱 | ¥0.64 | ¥2.24 | ¥0.184 | 原生多模态编程与长程 Agent |

> 价格摘自 [慧言模型广场](https://api.huiyan-ai.com/pricing)，不同分组倍率与实时价格以官网展示为准。

👉 立即体验：**[https://api.huiyan-ai.com/](https://api.huiyan-ai.com/)** · 查看全部 153+ 模型报价：**[https://api.huiyan-ai.com/pricing](https://api.huiyan-ai.com/pricing)**

## 界面预览与使用案例

### 首页概览（深色动态玻璃材质）

![Glassmorphic UI 首页概览](docs/screenshots/home-dark.png)

### 真实场景模板 · SaaS 控制台（`/showcase`）

> 组合使用 `GlassStatistic`、`GlassAlert`、`GlassAvatarGroup`、`GlassPopconfirm`、`GlassProgress`、`GlassTable`、`GlassDescriptions`、`GlassSpin` 与 `GlassTimeline`，示范“最多两层玻璃嵌套”与高对比阅读衬底。

![SaaS 控制台场景模板](docs/screenshots/showcase-dashboard.png)

### 组件文档、多主题与实时定制

| 深色模式组件文档（侧栏检索 · 画布切换 · 右侧固定目录） | 浅色模式组件文档（Light 主题自适应高对比） |
| --- | --- |
| ![深色模式组件文档](docs/screenshots/component-docs-dark.png) | ![浅色模式组件文档](docs/screenshots/component-docs-light.png) |

| 在线主题 Token 定制器（实时换肤 · 一键导出 CSS） | 交互属性调节面板（实时调参生成 TSX · 右下角返回顶部） |
| --- | --- |
| ![在线主题 Token 定制器](docs/screenshots/theme-customizer.png) | ![交互属性调节面板](docs/screenshots/props-playground.png) |

## 特性亮点

- **60 个公开 API（58 个组件 + 2 个 Hook，覆盖 54 个组件文档页与 251 个可交互 Live Demo）**：覆盖基础、布局、导航、表单、数据展示、反馈与浮层（含 `GlassCommandPalette`、`GlassDatePicker`、`GlassPagination`、`GlassInputNumber`、`GlassStatistic`、`GlassDescriptions`、`GlassTimeline`、`GlassImage`、`GlassResult`、`GlassNotification`、`GlassFloatButton`、`GlassSegmented`、`GlassPopover`/`GlassPopconfirm`、`GlassAvatar`、`GlassCollapse`、`GlassTable`、零依赖标准 ISO `GlassQRCode`、`GlassToastProvider` 等）。
- **单包多出口、零运行时依赖**：`@glassmorphic-ui/react` 内置全部组件、独立标准 CSS（`./styles.css`，不强制依赖 Tailwind）、纯设计变量（`./tokens.css`）以及可选 Tailwind CSS v4 插件（`./tailwind.css`）。
- **Ant Design 风格架构与全局配置**：按一组件一目录（`src/components/<name>/{index.tsx, style.css}`）就近内聚；`GlassProvider` 支持全局 `theme` / `accent` / `size` / `radius` / `disabled` / `reduceTransparency` 并同步透传至所有 Portal；支持 `GlassRadio.Group`、`GlassCheckbox.Group`、`GlassAvatar.Group`、`GlassFloatButton.Group` 复合组件点语法。
- **Next.js App Router & SSR 就绪**：所有组件均声明 `'use client'` 与 `forwardRef`，Portal 浮层内置 `document` 守卫、滚动锁引用计数与明暗/降透明主题同步。
- **默认无障碍与可靠降级**：全键盘操作、44px 触控基线、同时支持手动 `reduceTransparency` 与系统 `prefers-reduced-transparency` / `prefers-reduced-motion`。
- **完整文档站（`apps/docs`）**：基于 Next.js 16 App Router（支持 SSR 与静态导出），内置 `⌘K` 全局命令面板、在线主题 Token 定制器、核心组件交互属性调节面板、可切换预览画布（透明棋盘格 / 业务纯底 / 复杂彩底）与真实场景模板 `/showcase`。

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
│   └── react/                    # 单一组件库主包 (@glassmorphic-ui/react，零运行时依赖)
│       ├── src/components/       # Ant Design 风格一组件一目录 (<name>/{index.tsx, style.css})
│       ├── src/theme/            # 语义 Token (tokens.css) 与 Tailwind v4 插件 (tailwind.css)
│       ├── src/styles/           # 基础材质层 (base.css) 与降级策略层 (degradation.css)
│       ├── src/utils/            # 浮层定位、滚动锁、ISO QR 编码等内部工具
│       ├── scripts/build-css.mjs # 自动打包 dist/{styles,tokens,tailwind}.css
│       └── test/                 # 按分类拆分的 Vitest 单元测试
├── DESIGN.md                     # 设计语言与材质降级规范
├── scripts/
│   ├── verify-docs.mjs           # 公开 API ↔ 文档 ↔ Demo ↔ 测试一致性防漂移校验
│   └── visual-audit.mjs          # 基于 agent-browser 的桌面/移动端自动化视觉巡检
├── docs/
│   ├── screenshots/              # README 展示截图
│   ├── roadmap.md                # 项目路线图
│   └── component-gap-analysis.md # 组件覆盖度分析
└── .github/workflows/            # CI 质量门禁与 GitHub Pages 自动部署
```

## 在项目中使用

```tsx
import {
  GlassButton,
  GlassCard,
  GlassProvider,
  GlassStatistic,
  GlassToastProvider,
} from '@glassmorphic-ui/react'
import '@glassmorphic-ui/react/styles.css'

export function App() {
  return (
    <GlassProvider theme="dark">
      <GlassToastProvider>
        <GlassCard variant="thick">
          <GlassStatistic
            title="活跃节点"
            value="24 / 24"
            trend="up"
            trendLabel="99.98% SLA"
            variant="plain"
          />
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
@import "@glassmorphic-ui/react/tokens.css";
@import "@glassmorphic-ui/react/tailwind.css";
```

## 常用脚本

```bash
pnpm dev           # 启动文档站开发服务器
pnpm preview       # 启动文档站生产 SSR 服务（需先 build）
pnpm docs:export   # 生成静态导出产物（apps/docs/out/）
pnpm verify:docs   # 校验公开 API、文档、Demo 与测试覆盖一致性
pnpm typecheck     # 对 React 包与文档站运行 TypeScript 严格检查
pnpm test          # 运行 Vitest 单元测试
pnpm build         # 依次构建 @glassmorphic-ui/react 与 @glassmorphic-ui/docs
pnpm check         # 依次执行 verify:docs、typecheck、test、build
pnpm audit:visual  # 使用 agent-browser 执行桌面/移动端视觉与布局巡检
```

> 仓库使用 Changesets 管理版本；当前工作区包保持 `private: true`，在正式发布前由维护者确认放开。

## License

[MIT](./LICENSE)
