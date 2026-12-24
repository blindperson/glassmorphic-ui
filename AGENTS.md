# AGENTS.md

本文档是所有在本仓库中工作的 AI Agent 的统一项目说明。开始任何任务前，先阅读本文档；若任务目录下存在更具体的 `AGENTS.md`，同时遵守其规则。

## 项目目标

Glassmorphic UI 是一个基于 React 与 TypeScript 的玻璃拟态 UI 组件库。项目不仅追求透明、模糊、环境取色和边缘高光等视觉效果，也把可读性、原生语义、键盘交互、响应式布局及透明度降级视为组件契约。

当前仓库同时包含可发布包和文档演示站。修改组件时，应同步考虑公共 API、样式、文档示例和无障碍行为。

## 技术栈

- pnpm workspace
- React 19；组件包的 peer dependency 支持 React 18+
- TypeScript，严格模式
- Next.js 16（App Router，文档站 SSR/SSG）
- Tailwind CSS v4
- Vitest、Testing Library、jsdom
- Changesets

除非任务明确要求，不要新增依赖或替换现有技术方案。

## 仓库结构

- `packages/react/`：单一 React 组件包 `@glassmorphic-ui/react`（零运行时依赖，子路径导出 `./styles.css`、`./tokens.css`、`./tailwind.css`）
  - `src/components/<name>/`：Ant Design 风格一组件一目录（`index.tsx` + 独立 `style.css`，已标记 `'use client'`）
  - `src/theme/`：语义设计 Token（`tokens.css`）与 Tailwind CSS v4 材质工具类（`tailwind.css`）
  - `src/styles/`：基础材质层（`base.css`）与降级策略层（`degradation.css`）
  - `src/utils/`：内部共享工具（浮层定位、滚动锁、QR 编码等）
  - `src/index.ts`：公共导出入口
  - `scripts/build-css.mjs`：构建时打包输出 `dist/{styles,tokens,tailwind}.css`
  - `test/`：组件单元测试
  - `dist/`：构建产物，不应手工编辑
- `DESIGN.md`：设计语言、五档材质与无障碍降级规范
- `apps/docs/`：独立文档演示站 `@glassmorphic-ui/docs`（Next.js App Router）
  - `src/app/`：App Router 路由（`layout.tsx`、`page.tsx`、`getting-started/`、`foundations/`、`components/`、`components/[id]/`、`playground/`、`accessibility/`、`globals.css`）
  - `src/components/DocsShell.tsx`：站点壳子（Provider、顶栏、侧栏、移动抽屉、页脚与画布偏好上下文）
  - `src/data/components.ts`：服务端安全的组件元数据与 API 表格
  - `src/views/`：各页面视图组件
  - `src/demos/`：按分类拆分的组件 Live Demo 与示例代码
- `docs/`：项目路线图与组件覆盖度分析文档
- `package.json`：Monorepo 工作区根脚本

## 常用命令

```bash
pnpm dev          # 启动文档站开发环境
pnpm typecheck    # TypeScript 检查
pnpm test         # 运行 Vitest
pnpm build        # 构建 React 包和文档站
pnpm check        # 依次执行 typecheck、test、build
```

优先运行与改动范围匹配的最小检查；交付公共组件或跨包改动前运行 `pnpm check`。不要声称检查通过，除非实际执行并确认退出码为 0。

## 设计原则

1. 玻璃效果必须服务于层级与可读性，不能只作为装饰。
2. 优先复用 `packages/react/src/theme/tokens.css` 中的语义 Token；新值若具有跨组件意义，应先抽象为 Token。
3. 复杂背景上的正文容器优先采用 `thick` 或 `solid` 材质。
4. 玻璃表面最多嵌套两层；更深层级使用实色表面。
5. 同时验证 light、dark 与降低透明度状态。
6. 动效优先使用 `transform` 和 `opacity`，不要动画 `backdrop-filter`。
7. 尊重 `prefers-reduced-motion`；透明效果必须有可靠的实色降级。
8. 组件需适配至少 320px 宽度，避免依赖 hover 才能完成操作。
9. 保持现有 `gm-` CSS 类名前缀和视觉语言，避免无理由重做全局风格。

## 组件开发规范

- 使用 TypeScript，并保持公开类型明确；不要用 `any` 绕过设计问题。
- 优先组合原生语义元素，不用 `div` 模拟 button、input、dialog 等控件。
- 受控与非受控行为应清晰，回调命名保持现有 API 风格。
- 保留消费者传入的 `className`、标准 DOM 属性、事件和 ref 能力（适用时）。
- 新增公共组件或属性时，同步更新：
  1. `packages/react/src/components/` 中的实现；
  2. `packages/react/src/index.ts` 中的值与类型导出；
  3. `packages/react/src/styles.css` 或共享 Token；
  4. `apps/docs/src/data/components.ts` 与 `apps/docs/src/demos/` 中的文档、Live Demo、API 与无障碍说明；
  5. `packages/react/test/` 中的相关测试。
- 不要手工修改 `dist/`、`node_modules/` 或生成文件；通过构建命令更新产物。
- 不要顺手重构与当前任务无关的代码，也不要无说明地破坏已有公共 API。
- 若公共 API 有破坏性变化，先说明影响并等待主 Agent 或用户确认。

## 无障碍基线

- 所有交互控件必须可通过键盘操作，并具有清晰的 `:focus-visible` 状态。
- 仅图标按钮必须有可访问名称。
- 表单标签、帮助文本和错误信息必须建立正确关联。
- Modal、Sheet、Tabs、Select 等复合组件需要维持正确的 ARIA 角色、键盘模型与焦点管理。
- 颜色不能成为传达状态的唯一方式。
- 常用触控目标以 44px 为基线；若视觉尺寸更小，需确保有效点击区域合理。
- 视觉审查同时检查正常、hover、focus、active、disabled、loading 和 error 等适用状态。

## 多 Agent 协作方式

### 主 Agent / Lead

- 明确本轮目标、范围、验收标准和文件所有权。
- 安排有依赖的阶段顺序，汇总设计、实现和审查结论。
- 在交付前查看最终 diff，并执行必要检查。
- 禁止多个 Agent 在同一时间修改同一文件。

### 设计 Agent

- 先阅读现有 Token、相邻组件和文档演示。
- 输出布局、间距、层级、状态、响应式、主题和降级规格。
- 给出可验证的验收标准，而不是只给主观描述。
- 默认只提出方案，不直接修改实现文件，除非被明确授权。

### 开发 Agent

- 根据已确认规格实现，不自行扩大范围。
- 负责组件代码、公共类型、样式、Demo 和测试的一致性。
- 修改后运行相关检查，并如实报告未执行或失败的项目。

### 审查 Agent

- 默认只读，不与开发 Agent 并发修改相同文件。
- 检查 API、一致性、响应式、light/dark、透明度降级、键盘与无障碍。
- 按严重程度列出可复现问题，并提供文件位置和建议，不直接笼统评价“看起来不错”。

## 推荐迭代流程

1. 主 Agent 定义一个组件或一个明确问题作为本轮目标。
2. 设计 Agent 检查现状并输出设计规格与验收标准。
3. 主 Agent 确认方案和文件边界。
4. 开发 Agent 实现，并运行最小相关检查。
5. 启动文档站，在真实 Demo 中验证桌面与移动宽度、light/dark 和透明度降级。
6. 审查 Agent 检查代码及可用的运行结果，形成问题清单。
7. 开发 Agent 修复已确认问题；单轮默认最多进行三次修复循环，避免无目标漂移。
8. 主 Agent 审查最终改动，并运行交付所需检查。

可独立的分析可以并行；设计确认、实现和验收这类存在依赖的步骤应串行。若必须并行编码，为每个 Agent 分配互不重叠的文件，或使用独立分支/worktree 后由主 Agent 合并。

## 完成标准

一个公共组件任务通常需要满足：

- 需求和验收标准已覆盖；
- TypeScript 类型与公共导出正确；
- 文档页和 Live Demo 与实际 API 一致；
- light、dark、降低透明度及响应式布局表现合理；
- 适用的键盘、焦点、ARIA 和交互状态已验证；
- 测试、类型检查与构建已按改动范围执行；
- 没有手工改动生成产物，没有夹带无关重构；
- 最终报告列出改动、验证结果和仍存在的限制。

如果缺少测试、截图能力或明确设计输入，不要假装已经完成视觉验收；应清楚记录未验证项，并给出下一步。