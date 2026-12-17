# Glassmorphic UI 路线图

> 项目目标：建设一套面向 React 的生产级动态玻璃材质组件库。组件行为优先遵循无障碍语义，材质优先保证可读性，并在不支持透明效果或用户要求减少动效时可靠降级。

## 当前进度总览

| 阶段 | 名称 | 状态 | 核心成果 |
|---|---|---:|---|
| M0 | 材质配方验证 | ✅ 已完成 | 可调材质实验场、5 档玻璃、主题/背景/降级验证 |
| M1 | 基础组件与交互 | ✅ 已完成 | Provider、Card、Button、Dock、Input、Tooltip、Modal、Tabs、Sheet |
| M2 | 包工程化与质量门禁 | ✅ 已完成 | React 包、Tokens、Tailwind v4 插件、单测、Changesets、发布准备 |
| M3 | 视觉回归与文档站 | ⏳ 下一步 | Playwright 截图基线、组件文档、CI 质量门禁 |
| M4 | 控件扩展与发布准备 | ⏸ 待 M3 完成后决定 | Switch / Toast / Select、CI、npm 发布决策 |

---

## M0 · 材质配方验证

**目标**：确认“动态玻璃”不是单纯毛玻璃，并在真实背景下验证可读性、性能和降级策略。

### 已交付

- React + TypeScript + Vite 的材质实验场。
- 5 档材质：`thin`、`regular`、`thick`、`bar`、`solid`。
- 实时调节模糊、填充透明度、饱和度。
- 三组背景：极光、日落、网格；支持亮/暗主题。
- 系统与手动“降低透明度”、`prefers-reduced-motion`、小屏响应式降级。

### 关键结论

- 动态或复杂背景上，正文容器不能仅依赖低透明填充；Modal/Sheet 必须具备高不透明阅读衬底。
- 玻璃最多嵌套两层；更深层级应转为实色表面，避免灰脏。
- 动画只改 `transform` / `opacity`，不动画 `backdrop-filter`。

---

## M1 · 基础组件与交互

**目标**：将验证后的材质配方封装为可复用 React 组件，同时交付键盘、焦点、ARIA 与触控降级行为。

### 已交付组件

| 分类 | 组件 | 关键能力 |
|---|---|---|
| 基础 | `GlassProvider` | 明暗主题、降低透明度状态、Token 作用域 |
| 基础 | `GlassCard` | 5 档材质、边缘高光、交互态 |
| 基础 | `GlassButton` | filled / tinted / ghost，原生按钮语义 |
| 导航 | `GlassDock` | 无动画库的鼠标距离放大、键盘/触控降级 |
| 表单 | `GlassInput` | label、hint、error、`aria-describedby`、错误语义 |
| 浮层 | `GlassTooltip` | hover 与键盘焦点提示、描述关联 |
| 浮层 | `GlassModal` | Portal、焦点约束、Escape、遮罩关闭、恢复焦点 |
| 导航 | `GlassTabs` | roving tabindex、方向键、Home/End、ARIA tab 语义 |
| 浮层 | `GlassSheet` | 右侧/底部、Portal、焦点约束和主题同步 |

### 重要修复

- Modal/Sheet 通过 Portal 渲染到 `document.body`，无法继承 Provider 的 CSS Token；现已将主题和“降低透明度”状态同步到 Portal 根节点。
- Modal/Sheet 使用约 92%–94% 的阅读衬底，以避免复杂背景造成正文不可读。

---

## M2 · 包工程化与质量门禁

**目标**：让组件可被真实项目导入、可构建、可测试，并为未来发布做好准备。

### 已交付包

| 包 | 路径 | 用途 |
|---|---|---|
| `@glassmorphic-ui/react` | [`packages/react`](../packages/react) | React 组件、类型声明与组件样式入口 |
| `@glassmorphic-ui/tokens` | [`packages/tokens`](../packages/tokens) | 语义颜色、圆角、动效、阴影等 CSS Token |
| `@glassmorphic-ui/tailwind-plugin` | [`packages/tailwind-plugin`](../packages/tailwind-plugin) | Tailwind v4 CSS-first `gm-glass-*` 工具类 |

### 消费方式

```tsx
import { GlassButton, GlassCard, GlassProvider } from "@glassmorphic-ui/react";
import "@glassmorphic-ui/react/styles.css";
```

### 已建立质量能力

- TypeScript 类型检查：`pnpm typecheck`
- 单元与交互测试：`pnpm test`
- React 包 + 演示站构建：`pnpm build`
- 全量质量检查：`pnpm check`
- Changesets 版本记录：[`.changeset`](../.changeset)
- `pnpm pack --dry-run` 已验证 React 包包含 JS、`.d.ts` 和 `styles.css`。

### 当前测试覆盖

- Provider 主题与降低透明度状态。
- Button 原生语义。
- Input 标签、错误状态与 ARIA 描述关系。
- Tabs 键盘导航与禁用项跳过。
- Modal/Sheet 的 Portal、焦点、Escape、遮罩关闭与滚动锁定基础行为。

> 目前三个包仍为 `private: true`：有发布结构，但不会发布到 npm。

---

## M3 · 视觉回归与组件文档站（下一步）

**目标**：把玻璃材质的视觉风险纳入真实浏览器验证，并把组件变成像 Ant Design Components 一样可浏览、可运行、可复制、可评审的文档产品。文档站不是把现有实验场拆成静态截图，而是让每个公开组件都有独立的真实 Demo、API 和行为契约。

### 信息架构与页面合同

首期将现有 Vite 演示站演进为静态 docs shell，不先引入新文档框架；只有在内容检索、MDX 或插件生态出现明确缺口时，才单独评估迁移。一级导航为：**开始使用**（安装、样式导入、Provider、SSR / Portal）、**设计基础**（Tokens、五档材质、可读性与降级）、**组件**、**Playground**、**无障碍**、**更新与路线图**。现有单页材质实验场保留为 Playground，服务跨组件整体验证，不能替代组件文档。

首期组件页面范围：

| 分组 | 页面 |
|---|---|
| 基础 | `GlassProvider`、`useGlass`、`GlassCard`、`GlassButton` |
| 导航 | `GlassDock`、`GlassTabs` |
| 表单 | `GlassInput` |
| 浮层 | `GlassTooltip`、`GlassModal`、`GlassSheet` |

> `useGlass` 可置于 Provider 页或 Utilities，但所有从 `@glassmorphic-ui/react` 公开导出的 API 都必须具备文档入口。

每个组件页面采用统一合同：

1. **概览与导入**：用途、稳定锚点，以及从 `@glassmorphic-ui/react`、`@glassmorphic-ui/react/styles.css` 导入的真实代码。
2. **Live Demo**：最小可交互示例、重置操作、可展开源码；示例只能使用公开包入口，不能依赖根目录 `src/components` 或包深路径。
3. **示例集**：推荐组合、受控场景和按组件裁剪的状态矩阵（如 variant、size、disabled、error、theme、降低透明度）。
4. **API**：Props、公开类型、默认值、必填项和语义限制；类型 / 默认值以源码为准，文案仅补充用法和无障碍影响。
5. **无障碍与降级**：角色与 ARIA、键盘表、焦点与触控行为、减少动效 / 降低透明度策略，以及消费者仍需负责的事项。
6. **设计指引**：Do / Don't、关联组件和必要的 SSR / Portal 提示。

`GlassModal`、`GlassSheet` 必须说明受控 `isOpen` / `onOpenChange`、Portal 至 `document.body`、焦点约束、Escape、关闭后焦点恢复与 SSR client boundary；`GlassCard` 的 `interactive` 不得被表述为链接或按钮的替代品。

### 内容真源与防漂移

- **公开 API**：`packages/react/src/index.ts` 为唯一公开面；Props 类型、JSDoc 与参数默认值是 API 表依据。通过 TypeScript 声明或 API report / AST 校验阻止“新增 export 未建文档页”。
- **Demo**：按组件 colocate 的 docs/demo 示例直接导入公开包入口；同一份示例供页面渲染、smoke / interaction 测试与 Playwright 使用，禁止复制三份。
- **设计与无障碍**：`packages/tokens/tokens.css`、`packages/react/src/styles.css`、组件 DOM / ARIA 实现和测试分别是材质、降级与行为承诺的事实依据；未测试行为不得宣称为已保证。
- **导航**：由页面 metadata（id、标题、分类、状态、关联组件）生成索引，避免手工维护多个列表。

当前 `src/components/*` 与 `packages/react/src/*` 存在镜像源码，且演示壳样式和包样式重复。所有文档 / Demo 必须以公开包入口为准，并在 M4 前明确根目录镜像的删除计划或其仅作为演示适配层的边界。

### 实施分期

#### M3.0 · 契约与基础设施

- 固化公开 API 清单，盘点上述 10 个页面的最低完成定义。
- 设计 docs 路由、metadata、Demo harness，以及统一的主题 / 背景 / 降低透明度控制器。
- 新增独立 `docs:dev`、`docs:build`（命名可在实现时调整），保持既有 `pnpm build` 的兼容性。
- 修正 README 中组件来源、Demo 与包入口的表述。

#### M3.1 · 文档 MVP

- 实现开始使用、设计基础、组件索引、全局无障碍页和 Playground 路由。
- 为 10 个公开项交付最短 Live Demo、API 和专属无障碍 / 降级说明。
- 将当前 `src/main.tsx` 材质实验场收敛为 Playground composition；逐组件示例必须能在最小消费者环境独立运行。
- Playground 支持亮 / 暗、简单 / 复杂背景、透明 / 降低透明度的并列可读性展示和可链接预设。

#### M3.2 · 可验证内容与视觉基线

- 为每个 Demo 增加 smoke 或 interaction 测试；补齐 `GlassTooltip`、`GlassDock` 及默认 / 异常状态覆盖。
- 增加 API report 与文档覆盖检查，确保公开 export、页面、Demo、API 区块同步。

#### M3.3 · CI 与维护治理

- 稳定后提供 `pnpm ci`：typecheck → unit / interaction test → package build → docs build → visual test。
- PR 约定：公共 API、视觉或交互变更同步更新 Demo、API、无障碍章节、测试和必要的视觉基线；Changeset 关联用户可见的文档变化。

### Playwright 视觉回归与 CI 命令

1. **文档站交付摘要（详见上述 M3.0–M3.1）**
   - 10 个公开项的组件索引、统一页面合同、真实包导入、Live Demo、API 与无障碍 / 降级说明。
   - Playground 保留为跨组件整体验证，并支持亮 / 暗、简单 / 复杂背景、透明 / 降低透明度的并列可读性。
   - docs 路由、metadata、Demo harness 与公开 export 覆盖校验。

2. **Playwright 视觉回归**
   - 首期仅 Chromium，固定浏览器版本、viewport、字体和减弱动效环境。
   - 覆盖：Playground、Modal、Sheet、Tabs、Input、降低透明度状态。
   - 首次截图由人工审阅确认，之后只报告 diff；基线更新只能通过显式命令和评审完成，不自动更新。

3. **CI 命令**
   - `pnpm docs:build`
   - `pnpm test:visual`
   - `pnpm test:visual:update`
   - `pnpm ci`：typecheck → unit / interaction test → package build → docs build → visual test。

### 验收标准

- 10 个现有公开项全部具有可访问入口、真实包导入、Live Demo、API 和专属无障碍 / 降级说明。
- Demo 不导入根目录镜像组件或包内部深路径，并可独立构建、运行和测试。
- 文档索引与公开 export 自动校验；新增公开 API 缺少页面时 CI 失败。
- Modal / Sheet 在亮暗主题、复杂背景下文字稳定可读；降低透明度不依赖 `backdrop-filter`。
- 固定 Chromium 环境下视觉截图稳定通过，且基线更新经过人工审阅。
- Playground 保留为整体验证入口，但不再承担逐组件 API 文档职责。

---

## M4 · 控件扩展与公开发布准备（进行中）

基于与 Ant Design 的覆盖度对比（详见 [`docs/component-gap-analysis.md`](./component-gap-analysis.md)），已在本期提前落地以下组件：

| 组件 | 分类 | 状态 |
|---|---|---|
| `GlassSwitch` | 表单 | ✅ 已实现 |
| `GlassCheckbox` | 表单 | ✅ 已实现 |
| `GlassSelect` | 表单 | ✅ 已实现 |

M3 稳定后，下一阶段候选：

| 候选 | 价值 | 复杂度 | 建议顺序 |
|---|---|---|---:|
| `GlassRadio` | 补齐单选能力 | 低 | 1 |
| `GlassSlider` | 数值输入补充 | 低 | 2 |
| `GlassToast` | 常用反馈能力，需处理堆叠、自动关闭、`aria-live` | 中 | 3 |
| `GlassAlert` / `GlassProgress` | 状态反馈 | 中 | 4 |

### 可能的发布前工作

- GitHub Actions 或其他 CI 平台配置。
- Playwright 多浏览器策略（在 Chromium 基线稳定后评估）。
- LICENSE、贡献指南、版本策略、npm scope 可用性确认。
- 将 `private: true` 改为可发布前，必须由项目负责人显式确认；本路线图不包含实际发布动作。

---

## 工作约定

1. **可读性优先于玻璃感**：不可控背景上的信息容器使用 `thick` / `solid`。
2. **无障碍内建**：新交互组件必须定义键盘、焦点、ARIA、触控目标、减少透明度与减少动效策略。
3. **先写可验证的验收条件**：每个组件至少有构建验证、行为测试；涉及视觉材质时增加截图基线。
4. **不轻易增加运行时依赖**：复杂动画优先 CSS / 原生 React；只有明确收益超过体积和维护成本时才评估 Motion。
