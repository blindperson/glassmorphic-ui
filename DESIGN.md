# Glassmorphic UI Design Specification (`DESIGN.md`)

> Glassmorphic UI 是一套以**可读性、原生语义、键盘无障碍与可靠降级**为第一约束的 React 动态玻璃设计系统。

---

## 1. 核心设计原则

1. **玻璃服务于层级，而非装饰**
   - 透明与模糊用于建立前景/中景/背景的空间深度，绝不以牺牲正文对比度为代价。
2. **可读性优先红线**
   - 复杂或动态背景上的正文容器优先使用 `thick` 或 `solid` 材质；
   - 模态浮层（`GlassModal`、`GlassSheet`、`GlassCommandPalette`、`GlassDatePicker`）强制使用 **91%–95%** 高不透明度阅读衬底，避免底层页面文字穿透重影。
3. **最多两层玻璃嵌套**
   - 外层画布 / 导航栏 → 一层 `regular` / `thick` 数据卡片 → 内部子面板使用实色（`solid` / `--gm-control-surface-solid`）或无外框模式（`variant="plain"`），避免多层模糊叠加发灰。
4. **动效与性能红线**
   - 仅动画 `transform` 与 `opacity`，**禁止对 `backdrop-filter` 做过渡动画**；
   - 严格尊重 `prefers-reduced-motion: reduce`。
5. **降级是契约，不是可选项**
   - 同时支持手动 `reduceTransparency`（`GlassProvider`）与系统 `prefers-reduced-transparency: reduce`；降级状态下关闭 `backdrop-filter` 并自动回退至高对比实色表面 `--solid` / `--gm-control-surface-solid`。

---

## 2. 五档玻璃材质层级

| 档位 | CSS 类 | 模糊半径 | 默认填充不透明度 | 适用场景 |
|---|---|---:|---:|---|
| `thin` | `.gm-glass-thin` | `12px` | `9%` | 环境装饰层、背景光晕承载卡片、低信息密度标签 |
| `regular` | `.gm-glass-regular` | `20px` | `15%` | 常规功能卡片、工具条、可控背景上的内容模块 |
| `thick` | `.gm-glass-thick` | `32px` | `23%` | 复杂背景上的正文容器、指标卡、表单面板、详情列表 |
| `bar` | `.gm-glass-bar` | `24px` | `18%` | 顶部导航栏、快捷操作坞（Dock）、悬浮工具条 |
| `solid` | `.gm-glass-solid` | 无 | `100%` | 深层嵌套容器、强制降透明场景、强可读对比卡片 |

---

## 3. 语义 Design Token 体系

所有视觉变量收敛在 `packages/react/src/theme/tokens.css`（对外导出 `@glassmorphic-ui/react/tokens.css`）：

- **全局覆写入口（Seed 层）**
  - `--gm-accent-override` / `--gm-accent-fill-override`：单点覆写全局强调色，自动穿透 `.gm-provider`、`.gm-theme-light`、`.gm-theme-dark` 及所有 Portal 浮层；
  - `--gm-radius-sm | md | lg | xl`：圆角体系（`compact` / `default` / `rounded`）；
  - `--gm-saturate`、`--gm-custom-blur`：环境饱和度与全局模糊半径覆写；
  - `--gm-duration-fast | base`、`--gm-ease-smooth`：动效节奏。
- **语义角色层（Alias 层）**
  - 文本：`--ink`、`--muted`、`--gm-text-accent | success | danger`
  - 表面与描边：`--fill`、`--solid`、`--line`、`--gm-surface-overlay | elevated | inset`、`--gm-border-subtle | strong`、`--gm-edge-highlight`
  - 控件：`--gm-control-accent | accent-fill | accent-ink | danger | surface | surface-solid | border | hover | divider`
  - 反馈五色调：`--gm-feedback-{neutral,info,success,warning,danger}-{ink,fill,border}`

---

## 4. 组件架构与 API 约定（对齐 Ant Design 风格）

- **单包多出口**：主包 `@glassmorphic-ui/react` 零运行时外部依赖，提供：
  - `@glassmorphic-ui/react`：全部 React 组件、Hook 与 TypeScript 类型
  - `@glassmorphic-ui/react/styles.css`：全量独立标准 CSS（不依赖 Tailwind）
  - `@glassmorphic-ui/react/tokens.css`：纯设计变量 CSS
  - `@glassmorphic-ui/react/tailwind.css`：Tailwind CSS v4 `@utility` 插件
- **组件目录内聚**：每个组件位于 `packages/react/src/components/<name>/`（含 `index.tsx` 与独立 `style.css`）。
- **全局配置继承（`GlassProvider`）**：统一控制 `theme`、`reduceTransparency`、`accent`、`size`、`radius`、`disabled`，并自动同步到所有 Portal 根节点。
- **复合组件命名空间**：支持 `GlassRadio.Group`、`GlassCheckbox.Group`、`GlassAvatar.Group`、`GlassFloatButton.Group` 点语法，同时保留独立具名导出。

---

## 5. 无障碍与响应式基线

- 优先组合原生语义元素（`<button>`、`<input>`、`<nav>`、`<dl>`、`<fieldset>`、`<table>`），保留 `forwardRef`、`className` 与原生事件透传。
- 全键盘可用（roving tabindex、Tab 焦点约束、Escape 关闭并恢复触发器焦点）与清晰的 `:focus-visible` 外环。
- 常用触控目标以 **44px** 为基线，不依赖 hover 完成核心交互。
- 完整适配至 **320px** 窄屏（0 横向溢出），所有变更由 `pnpm check` 与 `pnpm audit:visual` 自动化守护。
