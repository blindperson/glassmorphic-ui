'use client'

import { useState } from 'react'
import {
  GlassBreadcrumb,
  GlassButton,
  GlassDock,
  GlassDropdown,
  GlassMenu,
  GlassSteps,
  GlassTabs,
  GlassTag,
  useGlassToast,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'
import { withBasePath } from '../lib/paths'

const tabs = [
  { id: 'one', label: '概览', panel: 'GlassTabs 支持受控 selectedKey 与非受控 defaultSelectedKey。' },
  { id: 'two', label: '键盘', panel: '使用左右方向键、Home 和 End 在标签之间移动。' },
  { id: 'three', label: '降级', panel: '减少动效时仅取消动效，不改变语义和键盘行为。' },
]

export function MenuDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [menuKey, setMenuKey] = useState('home')
  const [lastAction, setLastAction] = useState('点击任意菜单项查看反馈')

  const iconMenuItems = [
    { key: 'profile', label: '个人资料', icon: '👤', onClick: () => { setLastAction('个人资料'); toast.show({ title: '打开个人资料' }) } },
    { key: 'settings', label: '系统设置', icon: '⚙', onClick: () => { setLastAction('系统设置'); toast.show({ title: '打开系统设置' }) } },
    { key: 'help', label: '帮助中心（禁用）', icon: '?', disabled: true },
    { key: 'logout', label: '退出登录', icon: '→', danger: true, onClick: () => { setLastAction('退出登录'); toast.show({ title: '已触发退出登录', tone: 'warning' }) } },
  ]

  const navMenuItems = [
    { key: 'home', label: '首页概览' },
    { key: 'components', label: '组件规范' },
    { key: 'tokens', label: '设计 Token' },
    { key: 'a11y', label: '无障碍基线' },
  ]

  const actionMenuItems = [
    { key: 'rename', label: '重命名', icon: '✎', onClick: () => toast.show({ title: '重命名当前文件' }) },
    { key: 'duplicate', label: '创建副本', icon: '⧉', onClick: () => toast.show({ title: '已创建副本', tone: 'success' }) },
    { key: 'copy-link', label: '复制链接', icon: '🔗', onClick: () => toast.show({ title: '链接已复制', tone: 'info' }) },
    { key: 'delete', label: '移至废纸篓', icon: '✕', danger: true, onClick: () => toast.show({ title: '已移至废纸篓', tone: 'danger' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="带图标、禁用与危险状态的菜单"
        description="通过 icon、disabled、danger 区分菜单项语义，菜单按实际内容宽度呈现，不会强行铺满整行。"
        backdrop={backdrop}
        code={`import { GlassMenu, type GlassMenuItem } from "@glassmorphic-ui/react"

const items: GlassMenuItem[] = [
  { key: "profile", label: "个人资料", icon: "👤", onClick: () => console.log("profile") },
  { key: "settings", label: "系统设置", icon: "⚙", onClick: () => console.log("settings") },
  { key: "help", label: "帮助中心（禁用）", icon: "?", disabled: true },
  { key: "logout", label: "退出登录", icon: "→", danger: true, onClick: () => console.log("logout") },
]

export function UserMenu() {
  return <GlassMenu items={items} ariaLabel="用户菜单" style={{ width: 248 }} />
}`}
      >
        <GlassMenu items={iconMenuItems} ariaLabel="用户菜单" className="demo-menu" />
        <div className="demo-menu-aside">
          <strong>最近触发</strong>
          <span>{lastAction}</span>
          <span>挂载时不抢占页面焦点，点击或键盘回车均只触发一次回调。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="受控选中态与键盘导航"
        description="结合 selectedKey 与 onSelect 用于侧栏或分段导航，自动维护 roving tabindex 与 aria-current。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassMenu } from "@glassmorphic-ui/react"

const items = [
  { key: "home", label: "首页概览" },
  { key: "components", label: "组件规范" },
  { key: "tokens", label: "设计 Token" },
  { key: "a11y", label: "无障碍基线" },
]

export function NavMenu() {
  const [selectedKey, setSelectedKey] = useState("home")
  return (
    <GlassMenu
      items={items}
      selectedKey={selectedKey}
      onSelect={setSelectedKey}
      ariaLabel="主导航"
      style={{ width: 248 }}
    />
  )
}`}
      >
        <GlassMenu items={navMenuItems} selectedKey={menuKey} onSelect={setMenuKey} ariaLabel="主导航" className="demo-menu" />
        <div className="demo-menu-aside">
          <strong>当前选中：<code>{menuKey}</code></strong>
          <span>按 <kbd>Tab</kbd> 聚焦菜单，用 <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd> 移动，按 <kbd>Enter</kbd> 或 <kbd>Space</kbd> 选中。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="文件上下文操作菜单"
        description="高频对象操作组合示例，危险操作与常规项视觉区分明确。"
        backdrop={backdrop}
        code={`import { GlassMenu } from "@glassmorphic-ui/react"

const items = [
  { key: "rename", label: "重命名", icon: "✎" },
  { key: "duplicate", label: "创建副本", icon: "⧉" },
  { key: "copy-link", label: "复制链接", icon: "🔗" },
  { key: "delete", label: "移至废纸篓", icon: "✕", danger: true },
]

export function FileActionMenu() {
  return <GlassMenu items={items} ariaLabel="文件操作" style={{ width: 248 }} />
}`}
      >
        <GlassMenu items={actionMenuItems} ariaLabel="文件操作" className="demo-menu" />
      </DemoCase>
    </div>
  )
}

export function DockDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [activeApp, setActiveApp] = useState('尚未点击')

  const basicItems = [
    { id: 'home', label: '首页', icon: '⌂', onPress: () => { setActiveApp('首页'); toast.show({ title: '打开：首页' }) } },
    { id: 'layers', label: '材质', icon: '◈', onPress: () => { setActiveApp('材质'); toast.show({ title: '打开：材质' }) } },
    { id: 'palette', label: '主题', icon: '◐', onPress: () => { setActiveApp('主题'); toast.show({ title: '打开：主题' }) } },
    { id: 'search', label: '搜索', icon: '⌕', onPress: () => { setActiveApp('搜索'); toast.show({ title: '打开：搜索' }) } },
  ]

  const customItems = [
    { id: 'files', label: '文件', icon: '▤', onPress: () => toast.show({ title: '打开文件' }) },
    { id: 'notes', label: '笔记', icon: '✎', onPress: () => toast.show({ title: '打开笔记' }) },
    { id: 'sync', label: '云同步（维护中）', icon: '☁', isDisabled: true },
    { id: 'settings', label: '偏好设置', icon: '⚙', onPress: () => toast.show({ title: '打开偏好设置' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础快捷操作栏"
        description="鼠标悬停邻近项产生连续缩放，键盘 Tab 聚焦与触控点击均不依赖 hover。"
        backdrop={backdrop}
        code={`import { GlassDock, type GlassDockItem } from "@glassmorphic-ui/react"

const items: GlassDockItem[] = [
  { id: "home", label: "首页", icon: "⌂", onPress: () => console.log("home") },
  { id: "layers", label: "材质", icon: "◈", onPress: () => console.log("layers") },
  { id: "palette", label: "主题", icon: "◐", onPress: () => console.log("palette") },
  { id: "search", label: "搜索", icon: "⌕", onPress: () => console.log("search") },
]

export function BasicDock() {
  return <GlassDock items={items} ariaLabel="应用快捷栏" />
}`}
      >
        <GlassDock items={basicItems} ariaLabel="应用快捷栏" />
        <div className="demo-menu-aside">
          <strong>最近激活</strong>
          <span>{activeApp}</span>
          <span>每个图标均为 44×44px 原生 button，在 <code>prefers-reduced-motion</code> 下自动禁用缩放。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="禁用项与自定义放大倍率"
        description="通过 isDisabled 禁用单个入口，使用 maxScale 调节鼠标邻近时的最大缩放比例。"
        backdrop={backdrop}
        code={`import { GlassDock, type GlassDockItem } from "@glassmorphic-ui/react"

const items: GlassDockItem[] = [
  { id: "files", label: "文件", icon: "▤" },
  { id: "notes", label: "笔记", icon: "✎" },
  { id: "sync", label: "云同步（维护中）", icon: "☁", isDisabled: true },
  { id: "settings", label: "偏好设置", icon: "⚙" },
]

export function ScaledDock() {
  return <GlassDock items={items} maxScale={1.5} ariaLabel="工具栏" />
}`}
      >
        <GlassDock items={customItems} maxScale={1.5} ariaLabel="工具栏" />
      </DemoCase>
    </div>
  )
}

export function TabsDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [selected, setSelected] = useState('overview')

  const controlledTabs = [
    { id: 'overview', label: '概览', panel: '受控模式下由父组件管理 selectedKey，适合联动 URL 或全局状态。' },
    { id: 'tokens', label: '设计 Token', panel: '所有材质参数通过 CSS 自定义属性透传，便于统一换肤。' },
    { id: 'legacy', label: '已归档（禁用）', panel: '不可达面板', isDisabled: true },
    { id: 'a11y', label: '键盘无障碍', panel: '按左右方向键或 Home / End 切换时会自动跳过禁用选项卡。' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控选项卡与禁用项跳过"
        description="传入 selectedKey 与 onSelectionChange，方向键导航自动跳过 isDisabled 选项卡。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassTabs, type GlassTab } from "@glassmorphic-ui/react"

const tabs: GlassTab[] = [
  { id: "overview", label: "概览", panel: "受控模式下由父组件管理 selectedKey。" },
  { id: "tokens", label: "设计 Token", panel: "所有材质参数通过 CSS 变量透传。" },
  { id: "legacy", label: "已归档（禁用）", panel: "不可达面板", isDisabled: true },
  { id: "a11y", label: "键盘无障碍", panel: "方向键导航会自动跳过禁用项。" },
]

export function ControlledTabs() {
  const [selectedKey, setSelectedKey] = useState("overview")
  return (
    <GlassTabs
      tabs={tabs}
      selectedKey={selectedKey}
      onSelectionChange={setSelectedKey}
      ariaLabel="功能说明"
    />
  )
}`}
      >
        <div className="demo-stack">
          <GlassTabs tabs={controlledTabs} selectedKey={selected} onSelectionChange={setSelected} ariaLabel="功能说明" />
          <div className="demo-menu-aside">
            <strong>当前激活 key：<code>{selected}</code></strong>
            <span>聚焦选项卡后可使用 <kbd>←</kbd> <kbd>→</kbd> <kbd>Home</kbd> <kbd>End</kbd> 切换，自动跳过“已归档”。</span>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="非受控默认选中"
        description="无需手写状态，仅传入 defaultSelectedKey 即可开箱使用。"
        backdrop={backdrop}
        code={`import { GlassTabs } from "@glassmorphic-ui/react"

const tabs = [
  { id: "one", label: "概览", panel: "GlassTabs 支持受控与非受控两种模式。" },
  { id: "two", label: "键盘", panel: "默认展示第二个面板。" },
  { id: "three", label: "降级", panel: "减少动效与降低透明度时语义不变。" },
]

export function UncontrolledTabs() {
  return <GlassTabs tabs={tabs} defaultSelectedKey="two" ariaLabel="文档分组" />
}`}
      >
        <GlassTabs tabs={tabs} defaultSelectedKey="two" ariaLabel="文档分组" />
      </DemoCase>
    </div>
  )
}

export function DropdownDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [controlledOpen, setControlledOpen] = useState(false)

  const items = [
    { key: 'view', label: '查看详情', icon: '👁', onClick: () => toast.show({ title: '已选择：查看详情', tone: 'info' }) },
    { key: 'edit', label: '编辑', icon: '✎', onClick: () => toast.show({ title: '已选择：编辑', tone: 'success' }) },
    { key: 'share', label: '分享（禁用）', icon: '↗', disabled: true },
    { key: 'delete', label: '删除', icon: '✕', danger: true, onClick: () => toast.show({ title: '已触发：删除', tone: 'danger' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础下拉操作菜单"
        description="Portal 挂载防止被父容器裁切，打开自动聚焦首个可用项，关闭后焦点自动还原到触发按钮。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDropdown, type GlassDropdownItem } from "@glassmorphic-ui/react"

const items: GlassDropdownItem[] = [
  { key: "view", label: "查看详情", icon: "👁", onClick: () => console.log("view") },
  { key: "edit", label: "编辑", icon: "✎", onClick: () => console.log("edit") },
  { key: "share", label: "分享（禁用）", icon: "↗", disabled: true },
  { key: "delete", label: "删除", icon: "✕", danger: true, onClick: () => console.log("delete") },
]

export function BasicDropdown() {
  return (
    <GlassDropdown items={items}>
      <GlassButton>操作菜单</GlassButton>
    </GlassDropdown>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={items}><GlassButton>操作菜单</GlassButton></GlassDropdown>
        </div>
      </DemoCase>

      <DemoCase
        title="展开方位与禁用状态"
        description="支持 bottom-start、bottom-end、top-start、top-end 四种首选方位，视口空间不足时自动翻转。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDropdown } from "@glassmorphic-ui/react"

export function PlacementDropdown({ items }) {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassDropdown items={items} placement="bottom-end">
        <GlassButton variant="ghost">右对齐展开</GlassButton>
      </GlassDropdown>
      <GlassDropdown items={items} placement="top-start">
        <GlassButton variant="ghost">向上展开</GlassButton>
      </GlassDropdown>
      <GlassDropdown items={items} disabled>
        <GlassButton disabled>禁用触发</GlassButton>
      </GlassDropdown>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={items} placement="bottom-end"><GlassButton variant="ghost">右对齐展开</GlassButton></GlassDropdown>
          <GlassDropdown items={items} placement="top-start"><GlassButton variant="ghost">向上展开</GlassButton></GlassDropdown>
          <GlassDropdown items={items} disabled><GlassButton disabled>禁用触发</GlassButton></GlassDropdown>
        </div>
      </DemoCase>

      <DemoCase
        title="受控展开状态"
        description="通过 open 与 onOpenChange 与外部状态联动，按 Escape 或点击外部区域自动同步关闭。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassDropdown } from "@glassmorphic-ui/react"

export function ControlledDropdown({ items }) {
  const [open, setOpen] = useState(false)
  return (
    <GlassDropdown items={items} open={open} onOpenChange={setOpen}>
      <GlassButton variant="filled">{open ? "菜单已展开" : "点击展开菜单"}</GlassButton>
    </GlassDropdown>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={items} open={controlledOpen} onOpenChange={setControlledOpen}>
            <GlassButton variant="filled">{controlledOpen ? '菜单已展开' : '点击展开菜单'}</GlassButton>
          </GlassDropdown>
          <GlassTag tone={controlledOpen ? 'accent' : 'neutral'}>open: {String(controlledOpen)}</GlassTag>
        </div>
      </DemoCase>
    </div>
  )
}

export function StepsDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [stepIndex, setStepIndex] = useState(1)

  const orderSteps = [
    { key: 'cart', title: '购物车', description: '确认商品信息' },
    { key: 'address', title: '收货地址', description: '填写配送地址' },
    { key: 'payment', title: '支付方式', description: '选择并支付' },
    { key: 'confirm', title: '确认订单', description: '完成下单' },
  ]

  const deploySteps = [
    { key: 'lint', title: '静态检查', description: 'TypeScript 与单测已通过' },
    { key: 'build', title: '构建产物', description: '打包依赖时校验失败', status: 'error' as const },
    { key: 'release', title: '发布上线', description: '等待前置步骤修复' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="可点击步骤条与全部完成态"
        description="传入 onChange 后每个步骤变为原生 button；当 current === items.length 时全部步骤标记为 finish。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

const steps: GlassStep[] = [
  { key: "cart", title: "购物车", description: "确认商品信息" },
  { key: "address", title: "收货地址", description: "填写配送地址" },
  { key: "payment", title: "支付方式", description: "选择并支付" },
  { key: "confirm", title: "确认订单", description: "完成下单" },
]

export function InteractiveSteps() {
  const [current, setCurrent] = useState(1)
  return (
    <>
      <GlassSteps items={steps} current={current} onChange={setCurrent} />
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <GlassButton size="sm" disabled={current <= 0} onClick={() => setCurrent((i) => i - 1)}>
          上一步
        </GlassButton>
        <GlassButton size="sm" variant="filled" onClick={() => setCurrent((i) => (i >= steps.length ? 0 : i + 1))}>
          {current >= steps.length ? "重置步骤" : current === steps.length - 1 ? "全部完成" : "下一步"}
        </GlassButton>
      </div>
    </>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSteps items={orderSteps} current={stepIndex} onChange={setStepIndex} />
          <div className="demo-row">
            <GlassButton size="sm" disabled={stepIndex <= 0} onClick={() => setStepIndex((i) => Math.max(0, i - 1))}>上一步</GlassButton>
            <GlassButton size="sm" variant="filled" onClick={() => setStepIndex((i) => (i >= orderSteps.length ? 0 : i + 1))}>
              {stepIndex >= orderSteps.length ? '重置步骤' : stepIndex === orderSteps.length - 1 ? '全部完成' : '下一步'}
            </GlassButton>
            <GlassTag tone={stepIndex >= orderSteps.length ? 'success' : 'accent'}>
              {stepIndex >= orderSteps.length ? '全部步骤已完成' : `当前第 ${stepIndex + 1} / ${orderSteps.length} 步`}
            </GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="垂直方向与错误状态"
        description="direction='vertical' 适合侧栏或移动端流程展示，单步可通过 status='error' 覆盖默认推导状态。"
        backdrop={backdrop}
        code={`import { GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

const steps: GlassStep[] = [
  { key: "lint", title: "静态检查", description: "TypeScript 与单测已通过" },
  { key: "build", title: "构建产物", description: "打包依赖时校验失败", status: "error" },
  { key: "release", title: "发布上线", description: "等待前置步骤修复" },
]

export function VerticalErrorSteps() {
  return <GlassSteps items={steps} current={1} direction="vertical" size="sm" />
}`}
      >
        <GlassSteps items={deploySteps} current={1} direction="vertical" size="sm" />
      </DemoCase>
    </div>
  )
}

export function BreadcrumbDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const allPath = ['工作区', '设计系统', '导航组件', 'GlassBreadcrumb']
  const [depth, setDepth] = useState(allPath.length)

  const linkItems = [
    { key: 'home', title: '首页', href: withBasePath('/') },
    { key: 'components', title: '组件', href: withBasePath('/components') },
    { key: 'breadcrumb', title: 'GlassBreadcrumb' },
  ]

  const interactiveItems = allPath.slice(0, depth).map((label, index) => {
    const isLast = index === depth - 1
    return {
      key: label,
      title: label,
      onClick: isLast
        ? undefined
        : () => {
            setDepth(index + 1)
            toast.show({ title: `返回层级：${label}`, tone: 'info' })
          },
    }
  })

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础链接路径与自定义分隔符"
        description="带 href 的节点保留原生 <a> 跳转行为，末项纯文本自动渲染为带 aria-current='page' 的 <span>。"
        backdrop={backdrop}
        code={`import { GlassBreadcrumb, type GlassBreadcrumbItem } from "@glassmorphic-ui/react"

const items: GlassBreadcrumbItem[] = [
  { key: "home", title: "首页", href: "/" },
  { key: "components", title: "组件", href: "/components" },
  { key: "breadcrumb", title: "GlassBreadcrumb" },
]

export function BasicBreadcrumb() {
  return <GlassBreadcrumb items={items} separator=">" ariaLabel="页面路径" />
}`}
      >
        <GlassBreadcrumb items={linkItems} separator=">" ariaLabel="页面路径" />
      </DemoCase>

      <DemoCase
        title="受控层级回退（onClick 回调）"
        description="不传 href、仅传 onClick 时渲染原生 <button>，适合 SPA 内部视图层级切换。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassBreadcrumb, GlassButton } from "@glassmorphic-ui/react"

const path = ["工作区", "设计系统", "导航组件", "GlassBreadcrumb"]

export function InteractiveBreadcrumb() {
  const [depth, setDepth] = useState(path.length)
  const items = path.slice(0, depth).map((label, index) => ({
    key: label,
    title: label,
    onClick: index === depth - 1 ? undefined : () => setDepth(index + 1),
  }))

  return (
    <div>
      <GlassBreadcrumb items={items} />
      {depth < path.length && (
        <GlassButton size="sm" onClick={() => setDepth(path.length)}>恢复完整路径</GlassButton>
      )}
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassBreadcrumb items={interactiveItems} ariaLabel="层级路径" />
          {depth < allPath.length && (
            <div><GlassButton size="sm" onClick={() => setDepth(allPath.length)}>恢复完整路径</GlassButton></div>
          )}
        </div>
      </DemoCase>
    </div>
  )
}
