'use client'

import { useState } from 'react'
import {
  GlassAvatar,
  GlassAvatarGroup,
  GlassButton,
  GlassCollapse,
  GlassCommandPalette,
  GlassInput,
  GlassPopconfirm,
  GlassPopover,
  GlassSegmented,
  GlassTag,
  GlassTextarea,
  useGlassToast,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'
import { withBasePath } from '../lib/paths'

export function SegmentedDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [view, setView] = useState('grid')
  const [period, setPeriod] = useState('week')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控分段控制器（带图标与键盘导航）"
        description="使用 role='radiogroup' + roving tabindex，支持左右/上下方向键、Home 与 End 切换，并自动跳过禁用项。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSegmented } from "@glassmorphic-ui/react"

export function BasicSegmentedDemo() {
  const [view, setView] = useState("grid")
  return (
    <GlassSegmented
      value={view}
      onChange={setView}
      ariaLabel="视图模式"
      options={[
        { value: "list", label: "列表", icon: "☰" },
        { value: "grid", label: "网格", icon: "⊞" },
        { value: "kanban", label: "看板", icon: "▥" },
        { value: "gantt", label: "甘特（禁用）", disabled: true },
      ]}
    />
  )
}`}
      >
        <div className="demo-stack">
          <GlassSegmented
            value={view}
            onChange={setView}
            ariaLabel="视图模式"
            options={[
              { value: 'list', label: '列表', icon: '☰' },
              { value: 'grid', label: '网格', icon: '⊞' },
              { value: 'kanban', label: '看板', icon: '▥' },
              { value: 'gantt', label: '甘特（禁用）', disabled: true },
            ]}
          />
          <GlassTag tone="accent">当前视图：{view}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸与通栏等宽（block）"
        description="支持 sm / md / lg 尺寸，block 可让所有选项等宽撑满父容器。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSegmented } from "@glassmorphic-ui/react"

const periods = [
  { value: "day", label: "日" },
  { value: "week", label: "周" },
  { value: "month", label: "月" },
  { value: "year", label: "年" },
]

export function SegmentedSizesDemo() {
  const [period, setPeriod] = useState("week")
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassSegmented size="sm" value={period} onChange={setPeriod} options={periods} />
      <GlassSegmented size="lg" block value={period} onChange={setPeriod} options={periods} />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div>
            <GlassSegmented
              size="sm"
              value={period}
              onChange={setPeriod}
              options={[
                { value: 'day', label: '日' },
                { value: 'week', label: '周' },
                { value: 'month', label: '月' },
                { value: 'year', label: '年' },
              ]}
            />
          </div>
          <GlassSegmented
            size="lg"
            block
            value={period}
            onChange={setPeriod}
            options={[
              { value: 'day', label: '日' },
              { value: 'week', label: '周' },
              { value: 'month', label: '月' },
              { value: 'year', label: '年' },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function AvatarDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="首字母回退、形状与在线状态点"
        description="未传 src 或图片加载失败时自动提取姓名首字母作为回退，支持 circle / square 形状与 4 种状态点。"
        backdrop={backdrop}
        code={`import { GlassAvatar } from "@glassmorphic-ui/react"

export function BasicAvatarDemo() {
  return (
    <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
      <GlassAvatar name="Alice Lin" size="sm" status="online" />
      <GlassAvatar name="Bob Chen" size="md" status="busy" />
      <GlassAvatar name="Clara Wu" size="lg" status="away" />
      <GlassAvatar name="Design Team" shape="square" status="offline" />
      <GlassAvatar src="/brand/glassmorphic-ui-logo-180.png" alt="Glassmorphic UI" size={48} shape="square" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 16 }}>
          <GlassAvatar name="Alice Lin" size="sm" status="online" />
          <GlassAvatar name="Bob Chen" size="md" status="busy" />
          <GlassAvatar name="Clara Wu" size="lg" status="away" />
          <GlassAvatar name="Design Team" shape="square" status="offline" />
          <GlassAvatar src={withBasePath('/brand/glassmorphic-ui-logo-180.png')} alt="Glassmorphic UI" size={48} shape="square" />
        </div>
      </DemoCase>

      <DemoCase
        title="叠层头像组（GlassAvatarGroup）"
        description="通过 max 自动折叠多余头像并渲染高对比 +N 玻璃徽章。"
        backdrop={backdrop}
        code={`import { GlassAvatar, GlassAvatarGroup } from "@glassmorphic-ui/react"

export function AvatarGroupDemo() {
  return (
    <GlassAvatarGroup max={3}>
      <GlassAvatar name="Alice Lin" />
      <GlassAvatar name="Bob Chen" />
      <GlassAvatar name="Clara Wu" />
      <GlassAvatar name="David Zhou" />
      <GlassAvatar name="Eva Sun" />
    </GlassAvatarGroup>
  )
}`}
      >
        <GlassAvatarGroup max={3}>
          <GlassAvatar name="Alice Lin" />
          <GlassAvatar name="Bob Chen" />
          <GlassAvatar name="Clara Wu" />
          <GlassAvatar name="David Zhou" />
          <GlassAvatar name="Eva Sun" />
        </GlassAvatarGroup>
      </DemoCase>
    </div>
  )
}

export function PopoverDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState('')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="点击与悬停触发气泡卡片"
        description="Portal 挂载并自动同步主题与降透明状态，支持视口边缘自动翻转、点击外部关闭及按 Escape 还原焦点。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopover } from "@glassmorphic-ui/react"

export function BasicPopoverDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <GlassPopover
        title="材质参数摘要"
        content="厚玻璃（thick）采用 32px 模糊半径与 23% 填充，适合复杂背景上的交互气泡。"
      >
        <GlassButton variant="filled">点击打开气泡</GlassButton>
      </GlassPopover>
      <GlassPopover
        trigger="hover"
        placement="top-start"
        title="悬停 / 聚焦提示"
        content="悬停触发模式下同样支持键盘 Tab 聚焦打开与 Escape 关闭。"
      >
        <GlassButton variant="ghost">悬停打开气泡</GlassButton>
      </GlassPopover>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassPopover
            title="材质参数摘要"
            content="厚玻璃（thick）采用 32px 模糊半径与 23% 填充，适合复杂背景上的交互气泡。"
          >
            <GlassButton variant="filled">点击打开气泡</GlassButton>
          </GlassPopover>
          <GlassPopover
            trigger="hover"
            placement="top-start"
            title="悬停 / 聚焦提示"
            content="悬停触发模式下同样支持键盘 Tab 聚焦打开与 Escape 关闭。"
          >
            <GlassButton variant="ghost">悬停打开气泡</GlassButton>
          </GlassPopover>
        </div>
      </DemoCase>

      <DemoCase
        title="受控交互气泡（内置表单）"
        description="气泡内部可承载输入框与按钮，通过 open / onOpenChange 受控关闭。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput, GlassPopover } from "@glassmorphic-ui/react"

export function ControlledPopoverDemo() {
  const [open, setOpen] = useState(false)
  const [note, setNote] = useState("")
  return (
    <GlassPopover
      open={open}
      onOpenChange={setOpen}
      title="快速备注"
      content={
        <div style={{ display: "grid", gap: 10 }}>
          <GlassInput label="备注内容" size="sm" value={note} onChange={(e) => setNote(e.target.value)} placeholder="输入备注…" />
          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <GlassButton size="sm" variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
            <GlassButton size="sm" variant="filled" onClick={() => setOpen(false)}>保存</GlassButton>
          </div>
        </div>
      }
    >
      <GlassButton>快捷编辑备注</GlassButton>
    </GlassPopover>
  )
}`}
      >
        <GlassPopover
          open={open}
          onOpenChange={setOpen}
          title="快速备注"
          content={
            <div className="demo-stack" style={{ gap: 10 }}>
              <GlassInput label="备注内容" size="sm" value={note} onChange={(e) => setNote(e.target.value)} placeholder="输入备注…" />
              <div className="demo-row" style={{ justifyContent: 'flex-end' }}>
                <GlassButton size="sm" variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
                <GlassButton
                  size="sm"
                  variant="filled"
                  onClick={() => {
                    setOpen(false)
                    toast.show({ title: note ? `已保存备注：${note}` : '备注为空', tone: 'success' })
                  }}
                >
                  保存
                </GlassButton>
              </div>
            </div>
          }
        >
          <GlassButton>快捷编辑备注</GlassButton>
        </GlassPopover>
      </DemoCase>
    </div>
  )
}

export function PopconfirmDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础确认与危险删除二次确认"
        description="基于 GlassPopover 组合，支持危险样式 okDanger、取消回调与点击外部自动关闭。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopconfirm } from "@glassmorphic-ui/react"

export function BasicPopconfirmDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <GlassPopconfirm
        title="确认删除该设计稿？"
        description="删除后无法恢复，历史版本也将一并清除。"
        okText="确认删除"
        okDanger
        onConfirm={() => console.log("deleted")}
      >
        <GlassButton variant="tinted" danger>删除设计稿</GlassButton>
      </GlassPopconfirm>
      <GlassPopconfirm
        title="发布当前配置到线上？"
        okText="立即发布"
        onConfirm={() => console.log("published")}
      >
        <GlassButton variant="filled">发布配置</GlassButton>
      </GlassPopconfirm>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassPopconfirm
            title="确认删除该设计稿？"
            description="删除后无法恢复，历史版本也将一并清除。"
            okText="确认删除"
            okDanger
            onConfirm={() => { toast.show({ title: '已删除设计稿', tone: 'danger' }) }}
            onCancel={() => { toast.show({ title: '已取消删除', tone: 'info' }) }}
          >
            <GlassButton variant="tinted" danger>删除设计稿</GlassButton>
          </GlassPopconfirm>
          <GlassPopconfirm
            title="发布当前配置到线上？"
            okText="立即发布"
            onConfirm={() => { toast.show({ title: '线上配置发布成功', tone: 'success' }) }}
          >
            <GlassButton variant="filled">发布配置</GlassButton>
          </GlassPopconfirm>
        </div>
      </DemoCase>

      <DemoCase
        title="异步确认（自动进入 loading 状态）"
        description="当 onConfirm 返回 Promise 时，确认按钮自动展示加载中并锁定关闭，直到异步操作完成。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopconfirm } from "@glassmorphic-ui/react"

export function AsyncPopconfirmDemo() {
  return (
    <GlassPopconfirm
      title="触发远端缓存清理？"
      description="预计耗时约 1 秒，期间按钮会自动锁定防重复提交。"
      okText="开始清理"
      onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1000))}
    >
      <GlassButton>异步清理缓存</GlassButton>
    </GlassPopconfirm>
  )
}`}
      >
        <GlassPopconfirm
          title="触发远端缓存清理？"
          description="预计耗时约 1 秒，期间按钮会自动锁定防重复提交。"
          okText="开始清理"
          onConfirm={async () => {
            await new Promise((resolve) => setTimeout(resolve, 1000))
            toast.show({ title: '远端缓存已清空', tone: 'success' })
          }}
        >
          <GlassButton>异步清理缓存</GlassButton>
        </GlassPopconfirm>
      </DemoCase>
    </div>
  )
}

export function TextareaDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [bio, setBio] = useState('')
  const [error, setError] = useState('')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="字数统计与表单校验"
        description="与 GlassInput 共享相同的 label / hint / error 无障碍关联契约，支持 showCount + maxLength 实时计数。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTextarea } from "@glassmorphic-ui/react"

export function BasicTextareaDemo() {
  const [bio, setBio] = useState("")
  const [error, setError] = useState("")
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 460 }}>
      <GlassTextarea
        label="发布说明"
        required
        value={bio}
        onChange={(e) => { setBio(e.target.value); setError("") }}
        maxLength={140}
        showCount
        hint="简述本次组件库更新的主要变更。"
        error={error}
        placeholder="输入发布说明…"
      />
      <GlassButton size="sm" onClick={() => setError(bio.trim() ? "" : "请填写发布说明。")}>
        校验内容
      </GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 460 }}>
          <GlassTextarea
            label="发布说明"
            required
            value={bio}
            onChange={(event) => { setBio(event.target.value); setError('') }}
            maxLength={140}
            showCount
            hint="简述本次组件库更新的主要变更。"
            error={error}
            placeholder="输入发布说明…"
          />
          <div>
            <GlassButton size="sm" variant="filled" onClick={() => setError(bio.trim() ? '' : '请填写发布说明。')}>
              校验内容
            </GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="自适应高度（autoResize）与禁用态"
        description="开启 autoResize 后随输入行数自动撑高，无需手工拖拽右下角。"
        backdrop={backdrop}
        code={`import { GlassTextarea } from "@glassmorphic-ui/react"

export function AutoResizeTextareaDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 460 }}>
      <GlassTextarea label="自动增高输入" autoResize rows={2} placeholder="多敲几行回车观察高度自动增长…" />
      <GlassTextarea label="只读归档备注" defaultValue="当前版本已锁定发布。" disabled rows={2} />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 460 }}>
          <GlassTextarea label="自动增高输入" autoResize rows={2} placeholder="多敲几行回车观察高度自动增长…" />
          <GlassTextarea label="只读归档备注" defaultValue="当前版本已锁定发布。" disabled rows={2} />
        </div>
      </DemoCase>
    </div>
  )
}

export function CollapseDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const faqItems = [
    {
      key: '1',
      header: '为什么复杂背景上建议使用 thick 或 solid 材质？',
      extra: <GlassTag size="sm" tone="accent">推荐</GlassTag>,
      content: '高饱和动态背景会降低文字对比度，使用 thick（32px 模糊 + 23% 填充）或 solid 实色衬底可以稳定满足 WCAG 可读性基线。',
    },
    {
      key: '2',
      header: '是否必须安装 Tailwind CSS 才能使用？',
      content: '不需要。@glassmorphic-ui/react/styles.css 已内置全部标准 CSS 材质与组件样式，任何 React 18+ 或 Next.js 项目均可独立引入。',
    },
    {
      key: '3',
      header: '已归档主题策略（禁用示例）',
      disabled: true,
      content: '该项处于禁用状态，键盘方向键会自动跳过。',
    },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="多面板展开与键盘导航"
        description="标题使用原生 button + aria-expanded / aria-controls，内容区使用 role='region'；支持 ↑ / ↓ / Home / End 快速移动焦点。"
        backdrop={backdrop}
        code={`import { GlassCollapse, GlassTag, type GlassCollapseItem } from "@glassmorphic-ui/react"

const items: GlassCollapseItem[] = [
  {
    key: "1",
    header: "为什么复杂背景上建议使用 thick 材质？",
    extra: <GlassTag size="sm" tone="accent">推荐</GlassTag>,
    content: "thick 材质采用 32px 模糊与 23% 填充，可稳定保证文字对比度。",
  },
  {
    key: "2",
    header: "是否必须安装 Tailwind CSS？",
    content: "不需要，@glassmorphic-ui/react/styles.css 为独立标准 CSS。",
  },
  {
    key: "3",
    header: "禁用面板示例",
    disabled: true,
    content: "不可展开内容。",
  },
]

export function BasicCollapseDemo() {
  return <GlassCollapse items={items} defaultActiveKeys={["1"]} />
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassCollapse items={faqItems} defaultActiveKeys={['1']} />
        </div>
      </DemoCase>

      <DemoCase
        title="手风琴模式（accordion）"
        description="开启 accordion 后同一时间仅允许展开一个面板，适合 FAQ 与侧栏分组配置。"
        backdrop={backdrop}
        code={`import { GlassCollapse } from "@glassmorphic-ui/react"

export function AccordionCollapseDemo({ items }) {
  return <GlassCollapse items={items} accordion defaultActiveKeys={["1"]} size="sm" />
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassCollapse items={faqItems} accordion defaultActiveKeys={['1']} size="sm" />
        </div>
      </DemoCase>
    </div>
  )
}

export function CommandPaletteDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [open, setOpen] = useState(false)

  const items = [
    { key: 'new-doc', group: '快速创建', label: '新建组件规范文档', description: '从模板创建新的组件设计文档', icon: '✦', shortcut: 'N', onSelect: () => toast.show({ title: '已创建组件规范文档', tone: 'success' }) },
    { key: 'export-tokens', group: '快速创建', label: '导出主题 CSS Token', description: '生成明暗双主题 CSS 变量片段', icon: '🎨', shortcut: 'E', onSelect: () => toast.show({ title: '已导出主题 Token', tone: 'info' }) },
    { key: 'a11y-audit', group: '质量检查', label: '运行无障碍基线检查', description: '校验焦点、ARIA 与 44px 触控基线', icon: '♿', onSelect: () => toast.show({ title: '无障碍基线检查通过', tone: 'success' }) },
    { key: 'deploy-disabled', group: '质量检查', label: '一键发布到 npm（只读）', description: '当前处于 private 保护状态', icon: '🔒', disabled: true },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="分组检索与全键盘命令面板"
        description="演示局部关闭 hotkey（避免与站点顶部全局 ⌘K 冲突），支持关键字过滤、方向键跳过禁用项、Enter 执行与 Escape 恢复焦点。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCommandPalette, type GlassCommandItem } from "@glassmorphic-ui/react"

const items: GlassCommandItem[] = [
  { key: "new-doc", group: "快速创建", label: "新建组件规范文档", icon: "✦", shortcut: "N", onSelect: () => console.log("new") },
  { key: "export-tokens", group: "快速创建", label: "导出主题 CSS Token", icon: "🎨", shortcut: "E", onSelect: () => console.log("export") },
  { key: "a11y-audit", group: "质量检查", label: "运行无障碍基线检查", icon: "♿", onSelect: () => console.log("audit") },
]

export function CommandPaletteDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>打开命令面板</GlassButton>
      <GlassCommandPalette isOpen={open} onOpenChange={setOpen} items={items} />
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled" onClick={() => setOpen(true)}>打开示例命令面板</GlassButton>
          <GlassTag tone="accent">或直接按 ⌘K / Ctrl+K 体验全站搜索</GlassTag>
          <GlassCommandPalette isOpen={open} onOpenChange={setOpen} items={items} hotkey={false} />
        </div>
      </DemoCase>
    </div>
  )
}
