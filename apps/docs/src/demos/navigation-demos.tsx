'use client'

import { useState, type KeyboardEvent } from 'react'
import {
  GlassBreadcrumb,
  GlassButton,
  GlassCard,
  GlassDock,
  GlassDropdown,
  GlassInput,
  GlassMenu,
  GlassStatistic,
  GlassSteps,
  GlassSwitch,
  GlassTabs,
  GlassTag,
  useGlassToast,
  type GlassBreadcrumbItem,
  type GlassDockItem,
  type GlassDropdownItem,
  type GlassMenuItem,
  type GlassStep,
  type GlassTab,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'
import { withBasePath } from '../lib/paths'

const uncontrolledTabs: GlassTab[] = [
  { id: 'one', label: '概览', panel: 'GlassTabs 支持受控 selectedKey 与非受控 defaultSelectedKey，默认直接激活第二项。' },
  { id: 'two', label: '键盘模型', panel: '使用左右方向键、Home 和 End 在标签之间移动，焦点随激活状态同步更新。' },
  { id: 'three', label: '透明度降级', panel: '减少动效与降低透明度模式下仅切换表面材质，不改变语义和键盘行为。' },
]

const navDetailMap: Record<string, { title: string; badge: string; summary: string }> = {
  home: {
    title: '首页概览',
    badge: '已发布',
    summary: '汇总组件覆盖度、亮暗双主题校验状态与近期版本变更。',
  },
  components: {
    title: '组件规范',
    badge: '40+ 组件',
    summary: '统一定义原生语义、键盘焦点模型、受控与非受控 API 约定。',
  },
  tokens: {
    title: '设计 Token',
    badge: 'CSS 变量',
    summary: '通过 --gm-* 语义变量集中控制玻璃模糊、环境取色与边框高光。',
  },
  a11y: {
    title: '无障碍基线',
    badge: 'WCAG AA',
    summary: '校验对比度、44px 触控基线、焦点可见性与降低透明度实色降级。',
  },
}

export function MenuDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [lastAction, setLastAction] = useState('点击任意菜单项查看反馈')
  const [selectedNav, setSelectedNav] = useState('home')
  const [fileState, setFileState] = useState({ name: 'design-tokens.fig', copies: 0, trashed: false })
  const [sidebarKey, setSidebarKey] = useState('workspace')
  const [lastKeyPressed, setLastKeyPressed] = useState('尚未按键')

  const iconMenuItems: GlassMenuItem[] = [
    { key: 'profile', label: '个人资料', icon: '👤', onClick: () => { setLastAction('个人资料'); toast.show({ title: '打开个人资料' }) } },
    { key: 'settings', label: '系统设置', icon: '⚙', onClick: () => { setLastAction('系统设置'); toast.show({ title: '打开系统设置' }) } },
    { key: 'help', label: '帮助中心（禁用）', icon: '?', disabled: true },
    { key: 'logout', label: '退出登录', icon: '→', danger: true, onClick: () => { setLastAction('退出登录'); toast.show({ title: '已触发退出登录', tone: 'warning' }) } },
  ]

  const navMenuItems: GlassMenuItem[] = [
    { key: 'home', label: '首页概览', icon: '⌂' },
    { key: 'components', label: '组件规范', icon: '◈' },
    { key: 'tokens', label: '设计 Token', icon: '◐' },
    { key: 'a11y', label: '无障碍基线', icon: '✓' },
  ]

  const fileActionItems: GlassMenuItem[] = [
    {
      key: 'rename',
      label: '重命名',
      icon: '✎',
      onClick: () => {
        setFileState((prev) => ({
          ...prev,
          name: prev.name === 'design-tokens.fig' ? 'glass-tokens-v2.fig' : 'design-tokens.fig',
          trashed: false,
        }))
        toast.show({ title: '已更新文件名' })
      },
    },
    {
      key: 'duplicate',
      label: '创建副本',
      icon: '⧉',
      onClick: () => {
        setFileState((prev) => ({ ...prev, copies: prev.copies + 1, trashed: false }))
        toast.show({ title: '已创建文件副本', tone: 'success' })
      },
    },
    {
      key: 'copy-link',
      label: '复制协作链接',
      icon: '🔗',
      onClick: () => toast.show({ title: '协作链接已复制', tone: 'info' }),
    },
    {
      key: 'archive',
      label: '历史版本（无权限）',
      icon: '⏱',
      disabled: true,
    },
    {
      key: 'delete',
      label: '移至废纸篓',
      icon: '✕',
      danger: true,
      onClick: () => {
        setFileState((prev) => ({ ...prev, trashed: true }))
        toast.show({ title: '已移至废纸篓', tone: 'danger' })
      },
    },
  ]

  const sidebarItems: GlassMenuItem[] = [
    { key: 'workspace', label: '工作台', icon: '▣' },
    { key: 'projects', label: '项目列表', icon: '▤' },
    { key: 'members', label: '团队成员', icon: '◎' },
    { key: 'billing', label: '账单管理（仅管理员）', icon: '⚿', disabled: true },
    { key: 'audit', label: '安全审计', icon: '✦' },
  ]

  const handleSidebarKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    setLastKeyPressed(event.key)
  }

  const activeDetail = navDetailMap[selectedNav] ?? navDetailMap.home

  return (
    <div className="demo-case-list">
      <DemoCase
        title="带图标、禁用与危险状态的菜单"
        description="通过 icon、disabled、danger 区分菜单项语义，菜单按实际内容宽度呈现，不会强行铺满整行。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassMenu, type GlassMenuItem } from "@glassmorphic-ui/react"

export function UserMenu() {
  const [lastAction, setLastAction] = useState("点击任意菜单项")
  const items: GlassMenuItem[] = [
    { key: "profile", label: "个人资料", icon: "👤", onClick: () => setLastAction("个人资料") },
    { key: "settings", label: "系统设置", icon: "⚙", onClick: () => setLastAction("系统设置") },
    { key: "help", label: "帮助中心（禁用）", icon: "?", disabled: true },
    { key: "logout", label: "退出登录", icon: "→", danger: true, onClick: () => setLastAction("退出登录") },
  ]

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <div style={{ width: 248 }}>
        <GlassMenu items={items} ariaLabel="用户菜单" />
      </div>
      <span>最近触发：{lastAction}</span>
    </div>
  )
}`}
      >
        <GlassMenu items={iconMenuItems} ariaLabel="用户菜单" className="demo-menu" />
        <div className="demo-menu-aside">
          <strong>最近触发</strong>
          <span>{lastAction}</span>
          <span>挂载时不抢占页面焦点，点击或键盘回车均只触发一次 <code>onClick</code> 回调。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="受控选中态与右侧详情联动"
        description="结合 selectedKey 与 onSelect 用于侧栏或分段导航，自动维护 roving tabindex 与 aria-current='page'。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassMenu, type GlassMenuItem } from "@glassmorphic-ui/react"

const items: GlassMenuItem[] = [
  { key: "home", label: "首页概览", icon: "⌂" },
  { key: "components", label: "组件规范", icon: "◈" },
  { key: "tokens", label: "设计 Token", icon: "◐" },
  { key: "a11y", label: "无障碍基线", icon: "✓" },
]

export function ControlledNavMenu() {
  const [selectedKey, setSelectedKey] = useState("home")
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <div style={{ width: 248 }}>
        <GlassMenu
          items={items}
          selectedKey={selectedKey}
          onSelect={setSelectedKey}
          ariaLabel="主导航"
        />
      </div>
      <div>
        <p>当前选中：{selectedKey}</p>
        <GlassButton size="sm" onClick={() => setSelectedKey("tokens")}>外部切到 Token</GlassButton>
      </div>
    </div>
  )
}`}
      >
        <GlassMenu items={navMenuItems} selectedKey={selectedNav} onSelect={setSelectedNav} ariaLabel="主导航" className="demo-menu" />
        <div className="demo-menu-aside">
          <div className="demo-row" style={{ justifyContent: 'space-between' }}>
            <strong>{activeDetail.title}</strong>
            <GlassTag size="sm" tone="accent">{activeDetail.badge}</GlassTag>
          </div>
          <span>{activeDetail.summary}</span>
          <div className="demo-row" style={{ marginTop: 4 }}>
            <GlassButton size="sm" variant="ghost" onClick={() => setSelectedNav('tokens')}>外部切到 Token</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setSelectedNav('home')}>回到首页</GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="文件上下文快捷操作菜单"
        description="高频对象操作组合示例，实时反馈重命名、副本数量与危险删除状态。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassMenu, type GlassMenuItem } from "@glassmorphic-ui/react"

export function FileContextMenu() {
  const [copies, setCopies] = useState(0)
  const items: GlassMenuItem[] = [
    { key: "rename", label: "重命名", icon: "✎", onClick: () => console.log("rename") },
    { key: "duplicate", label: "创建副本", icon: "⧉", onClick: () => setCopies((n) => n + 1) },
    { key: "copy-link", label: "复制协作链接", icon: "🔗", onClick: () => console.log("copy") },
    { key: "archive", label: "历史版本（无权限）", icon: "⏱", disabled: true },
    { key: "delete", label: "移至废纸篓", icon: "✕", danger: true, onClick: () => console.log("delete") },
  ]

  return (
    <div style={{ width: 248 }}>
      <GlassMenu items={items} ariaLabel="文件操作菜单" />
      <small>已创建副本：{copies}</small>
    </div>
  )
}`}
      >
        <GlassMenu items={fileActionItems} ariaLabel="文件操作菜单" className="demo-menu" />
        <div className="demo-menu-aside">
          <div className="demo-row" style={{ justifyContent: 'space-between' }}>
            <strong>{fileState.name}</strong>
            <GlassTag size="sm" tone={fileState.trashed ? 'danger' : 'success'}>
              {fileState.trashed ? '已在废纸篓' : '正常'}
            </GlassTag>
          </div>
          <span>副本数量：{fileState.copies} 个</span>
          {fileState.trashed && (
            <div>
              <GlassButton size="sm" variant="ghost" onClick={() => setFileState((prev) => ({ ...prev, trashed: false }))}>
                撤销删除
              </GlassButton>
            </div>
          )}
        </div>
      </DemoCase>

      <DemoCase
        title="侧栏导航实战与自定义键盘回调"
        description="传入 ariaLabel 区分页面多个导航地标，并通过 onKeyDown 监听键盘方向键、Home、End 与 Enter 操作。"
        backdrop={backdrop}
        code={`import { useState, type KeyboardEvent } from "react"
import { GlassMenu, type GlassMenuItem } from "@glassmorphic-ui/react"

const sidebarItems: GlassMenuItem[] = [
  { key: "workspace", label: "工作台", icon: "▣" },
  { key: "projects", label: "项目列表", icon: "▤" },
  { key: "members", label: "团队成员", icon: "◎" },
  { key: "billing", label: "账单管理（仅管理员）", icon: "⚿", disabled: true },
  { key: "audit", label: "安全审计", icon: "✦" },
]

export function SidebarNavMenu() {
  const [selectedKey, setSelectedKey] = useState("workspace")
  const [lastKey, setLastKey] = useState("尚未按键")

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    setLastKey(event.key)
  }

  return (
    <div style={{ width: 248 }}>
      <GlassMenu
        items={sidebarItems}
        selectedKey={selectedKey}
        onSelect={setSelectedKey}
        ariaLabel="工作区侧栏导航"
        onKeyDown={handleKeyDown}
      />
      <small>最近按键：{lastKey}</small>
    </div>
  )
}`}
      >
        <GlassMenu
          items={sidebarItems}
          selectedKey={sidebarKey}
          onSelect={setSidebarKey}
          ariaLabel="工作区侧栏导航"
          className="demo-menu"
          onKeyDown={handleSidebarKeyDown}
        />
        <div className="demo-menu-aside">
          <strong>当前视图：<code>{sidebarKey}</code></strong>
          <span>最近按键：<code>{lastKeyPressed}</code></span>
          <span>
            按 <kbd>Tab</kbd> 聚焦菜单，用 <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd> 移动（自动跳过禁用项），按 <kbd>Enter</kbd> 或 <kbd>Space</kbd> 触发选中。
          </span>
        </div>
      </DemoCase>

      <DemoCase
        title="嵌套折叠子菜单（children）、分组徽章与收起图标栏（collapsed）"
        description="支持多级 children 子菜单展开收起、group 分组、divider 分割线、badge 计数与 collapsed 紧凑图标模式。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassMenu } from "@glassmorphic-ui/react"

export function SubmenuCollapsedDemo() {
  const [selected, setSelected] = useState("tokens")
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassButton size="sm" onClick={() => setCollapsed((c) => !c)}>
        {collapsed ? "展开完整菜单" : "收起为图标栏"}
      </GlassButton>
      <GlassMenu
        selectedKey={selected}
        onSelect={setSelected}
        defaultOpenKeys={["design"]}
        collapsed={collapsed}
        items={[
          { key: "home", group: "工作区", icon: "⌂", label: "总览", badge: 3 },
          {
            key: "design",
            group: "工作区",
            icon: "◈",
            label: "设计系统",
            children: [
              { key: "tokens", label: "语义 Token" },
              { key: "surfaces", label: "五档玻璃材质" },
            ],
          },
          { key: "settings", divider: true, icon: "⚙", label: "系统设置" },
        ]}
      />
    </div>
  )
}`}
      >
        <SubmenuCollapsedPreview />
      </DemoCase>
    </div>
  )
}

function SubmenuCollapsedPreview() {
  const [selected, setSelected] = useState('tokens')
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="demo-stack" style={{ gap: 12 }}>
      <div>
        <GlassButton size="sm" onClick={() => setCollapsed((c) => !c)}>
          {collapsed ? '展开完整菜单' : '收起为图标栏'}
        </GlassButton>
      </div>
      <GlassMenu
        className={collapsed ? undefined : 'demo-menu'}
        selectedKey={selected}
        onSelect={setSelected}
        defaultOpenKeys={['design']}
        collapsed={collapsed}
        items={[
          { key: 'home', group: '工作区', icon: '⌂', label: '总览', badge: 3 },
          {
            key: 'design',
            group: '工作区',
            icon: '◈',
            label: '设计系统',
            children: [
              { key: 'tokens', label: '语义 Token' },
              { key: 'surfaces', label: '五档玻璃材质' },
            ],
          },
          { key: 'settings', divider: true, icon: '⚙', label: '系统设置' },
        ]}
      />
    </div>
  )
}

export function DockDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [activeApp, setActiveApp] = useState('尚未点击')
  const [pressCount, setPressCount] = useState(0)
  const [scaleValue, setScaleValue] = useState(1.35)
  const [syncDisabled, setSyncDisabled] = useState(true)
  const [activeTool, setActiveTool] = useState('选择工具')
  const [playing, setPlaying] = useState(false)

  const basicItems: GlassDockItem[] = [
    { id: 'home', label: '首页', icon: '⌂', onPress: () => { setActiveApp('首页'); setPressCount((n) => n + 1); toast.show({ title: '打开：首页' }) } },
    { id: 'layers', label: '材质', icon: '◈', onPress: () => { setActiveApp('材质'); setPressCount((n) => n + 1); toast.show({ title: '打开：材质' }) } },
    { id: 'palette', label: '主题', icon: '◐', onPress: () => { setActiveApp('主题'); setPressCount((n) => n + 1); toast.show({ title: '打开：主题' }) } },
    { id: 'search', label: '搜索', icon: '⌕', onPress: () => { setActiveApp('搜索'); setPressCount((n) => n + 1); toast.show({ title: '打开：搜索' }) } },
  ]

  const scaleDemoItems: GlassDockItem[] = [
    { id: 'mail', label: '收件箱', icon: '✉', onPress: () => toast.show({ title: '打开收件箱' }) },
    { id: 'calendar', label: '日程', icon: '◷', onPress: () => toast.show({ title: '打开日程' }) },
    { id: 'notes', label: '备忘录', icon: '✎', onPress: () => toast.show({ title: '打开备忘录' }) },
    { id: 'music', label: '媒体', icon: '♪', onPress: () => toast.show({ title: '打开媒体' }) },
    { id: 'settings', label: '设置', icon: '⚙', onPress: () => toast.show({ title: '打开设置' }) },
  ]

  const disabledItems: GlassDockItem[] = [
    { id: 'files', label: '文件管理', icon: '▤', onPress: () => toast.show({ title: '打开文件管理' }) },
    { id: 'notes', label: '快速笔记', icon: '✎', onPress: () => toast.show({ title: '打开快速笔记' }) },
    { id: 'sync', label: syncDisabled ? '云同步（维护中）' : '云同步', icon: '☁', isDisabled: syncDisabled, onPress: () => toast.show({ title: '开始云同步', tone: 'success' }) },
    { id: 'settings', label: '偏好设置', icon: '⚙', onPress: () => toast.show({ title: '打开偏好设置' }) },
  ]

  const designToolItems: GlassDockItem[] = [
    { id: 'cursor', label: '选择工具', icon: '↖', onPress: () => setActiveTool('选择工具') },
    { id: 'frame', label: '画板', icon: '⌗', onPress: () => setActiveTool('画板') },
    { id: 'pen', label: '钢笔', icon: '✒', onPress: () => setActiveTool('钢笔') },
    { id: 'text', label: '文本', icon: 'T', onPress: () => setActiveTool('文本') },
  ]

  const mediaItems: GlassDockItem[] = [
    { id: 'prev', label: '上一曲', icon: '⏮', onPress: () => toast.show({ title: '切换到上一曲' }) },
    { id: 'play', label: playing ? '暂停' : '播放', icon: playing ? '⏸' : '▶', onPress: () => setPlaying((p) => !p) },
    { id: 'next', label: '下一曲', icon: '⏭', onPress: () => toast.show({ title: '切换到下一曲' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础快捷操作栏与点击反馈"
        description="鼠标悬停邻近项产生连续缩放，每个入口均为 44×44px 原生 button，触控与键盘点击均不依赖 hover。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassDock, type GlassDockItem } from "@glassmorphic-ui/react"

export function BasicDock() {
  const [active, setActive] = useState("尚未点击")
  const items: GlassDockItem[] = [
    { id: "home", label: "首页", icon: "⌂", onPress: () => setActive("首页") },
    { id: "layers", label: "材质", icon: "◈", onPress: () => setActive("材质") },
    { id: "palette", label: "主题", icon: "◐", onPress: () => setActive("主题") },
    { id: "search", label: "搜索", icon: "⌕", onPress: () => setActive("搜索") },
  ]

  return (
    <div>
      <GlassDock items={items} ariaLabel="应用快捷栏" />
      <p>最近激活：{active}</p>
    </div>
  )
}`}
      >
        <GlassDock items={basicItems} ariaLabel="应用快捷栏" />
        <div className="demo-menu-aside">
          <strong>最近激活：{activeApp}</strong>
          <span>累计触发次数：{pressCount}</span>
          <span>在 <code>prefers-reduced-motion</code> 下自动禁用缩放动效，保留清晰焦点框。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="缩放倍率对比（maxScale）"
        description="通过 maxScale 调节鼠标靠近时的最大放大比例（默认 1.35），可即时切换 1.15 / 1.35 / 1.6 悬停体验。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassDock, type GlassDockItem } from "@glassmorphic-ui/react"

const items: GlassDockItem[] = [
  { id: "mail", label: "收件箱", icon: "✉" },
  { id: "calendar", label: "日程", icon: "◷" },
  { id: "notes", label: "备忘录", icon: "✎" },
  { id: "music", label: "媒体", icon: "♪" },
  { id: "settings", label: "设置", icon: "⚙" },
]

export function ScaledDockComparison() {
  const [maxScale, setMaxScale] = useState(1.35)
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 8 }}>
        {[1.15, 1.35, 1.6].map((scale) => (
          <GlassButton
            key={scale}
            size="sm"
            variant={maxScale === scale ? "filled" : "ghost"}
            onClick={() => setMaxScale(scale)}
          >
            {scale}x
          </GlassButton>
        ))}
      </div>
      <GlassDock items={items} maxScale={maxScale} ariaLabel="倍率演示栏" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {([
              [1.15, '1.15x 轻柔'],
              [1.35, '1.35x 默认'],
              [1.6, '1.60x 显著'],
            ] as const).map(([val, label]) => (
              <GlassButton
                key={val}
                size="sm"
                variant={scaleValue === val ? 'filled' : 'ghost'}
                onClick={() => setScaleValue(val)}
              >
                {label}
              </GlassButton>
            ))}
            <GlassTag tone="accent">maxScale: {scaleValue}</GlassTag>
          </div>
          <div style={{ paddingTop: 12 }}>
            <GlassDock items={scaleDemoItems} maxScale={scaleValue} ariaLabel="可调倍率快捷栏" />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="禁用项与键盘 Tab 聚焦行为"
        description="单个入口设置 isDisabled 后自动跳过 Tab 键序且不触发 onPress；聚焦可用项时会以柔和比例高亮放大。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassDock, GlassSwitch, type GlassDockItem } from "@glassmorphic-ui/react"

export function DisabledDockDemo() {
  const [syncDisabled, setSyncDisabled] = useState(true)
  const items: GlassDockItem[] = [
    { id: "files", label: "文件管理", icon: "▤" },
    { id: "notes", label: "快速笔记", icon: "✎" },
    { id: "sync", label: "云同步", icon: "☁", isDisabled: syncDisabled },
    { id: "settings", label: "偏好设置", icon: "⚙" },
  ]

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassSwitch checked={syncDisabled} onCheckedChange={setSyncDisabled} label="禁用云同步入口" />
      <GlassDock items={items} ariaLabel="状态演示快捷栏" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSwitch
            checked={syncDisabled}
            onCheckedChange={setSyncDisabled}
            label={syncDisabled ? '云同步入口：已禁用（Tab 自动跳过）' : '云同步入口：已启用（可聚焦点击）'}
          />
          <GlassDock items={disabledItems} ariaLabel="状态演示快捷栏" />
        </div>
      </DemoCase>

      <DemoCase
        title="自定义 ariaLabel 与多业务场景工具坞组合"
        description="同一页面放置多个 GlassDock 时，分别为每个地标指定清晰的 ariaLabel 便于读屏用户识别。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassDock, type GlassDockItem } from "@glassmorphic-ui/react"

export function MultiDockWorkspace() {
  const [tool, setTool] = useState("选择工具")
  const [playing, setPlaying] = useState(false)

  const canvasTools: GlassDockItem[] = [
    { id: "cursor", label: "选择工具", icon: "↖", onPress: () => setTool("选择工具") },
    { id: "frame", label: "画板", icon: "⌗", onPress: () => setTool("画板") },
    { id: "pen", label: "钢笔", icon: "✒", onPress: () => setTool("钢笔") },
    { id: "text", label: "文本", icon: "T", onPress: () => setTool("文本") },
  ]

  const mediaControls: GlassDockItem[] = [
    { id: "prev", label: "上一曲", icon: "⏮" },
    { id: "play", label: playing ? "暂停" : "播放", icon: playing ? "⏸" : "▶", onPress: () => setPlaying((p) => !p) },
    { id: "next", label: "下一曲", icon: "⏭" },
  ]

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassDock items={canvasTools} ariaLabel="画布工具坞" maxScale={1.25} />
      <GlassDock items={mediaControls} ariaLabel="媒体播放控制坞" maxScale={1.25} />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row" style={{ gap: 16 }}>
            <GlassDock items={designToolItems} ariaLabel="画布工具坞" maxScale={1.25} />
            <GlassDock items={mediaItems} ariaLabel="媒体播放控制坞" maxScale={1.25} />
          </div>
          <div className="demo-row">
            <GlassTag tone="accent">画布工具：{activeTool}</GlassTag>
            <GlassTag tone={playing ? 'success' : 'neutral'}>播放状态：{playing ? '播放中' : '已暂停'}</GlassTag>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function TabsDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [selected, setSelected] = useState('overview')
  const [archiveDisabled, setArchiveDisabled] = useState(true)
  const [disabledDemoKey, setDisabledDemoKey] = useState('design')
  const [siteTitle, setSiteTitle] = useState('Glassmorphic Workspace')
  const [autoBlur, setAutoBlur] = useState(true)

  const controlledTabItems: GlassTab[] = [
    { id: 'overview', label: '概览', panel: '受控模式下由父组件持有 selectedKey，方便同步 URL 查询参数、埋点或外部快捷按钮。' },
    { id: 'tokens', label: '设计 Token', panel: '所有材质参数通过 CSS 自定义属性透传，可按区块覆盖亮暗主题和模糊半径。' },
    { id: 'a11y', label: '键盘无障碍', panel: '遵循 WAI-ARIA Tabs 模式：激活项 tabindex="0"，其余项 tabindex="-1"，支持方向键循环。' },
  ]

  const disabledTabs: GlassTab[] = [
    { id: 'design', label: '设计规范', panel: '聚焦此选项卡后按 → 键，焦点会直接越过已禁用的“已归档”项。' },
    { id: 'archived', label: archiveDisabled ? '已归档（禁用）' : '已归档（已解锁）', panel: '解锁后该面板恢复可达，可通过鼠标或键盘方向键正常访问。', isDisabled: archiveDisabled },
    { id: 'release', label: '发布日志', panel: '按 Home 跳回首个可用选项卡，按 End 跳至最后一个可用选项卡。' },
  ]

  const richTabs: GlassTab[] = [
    {
      id: 'metrics',
      label: '实时指标',
      panel: (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
          <GlassStatistic title="日活跃组件调用" value={48290} trend="up" trendLabel="+12.4%" size="sm" />
          <GlassStatistic title="平均首屏渲染" value={18.6} precision={1} suffix="ms" trend="down" trendLabel="-3.1ms" size="sm" />
        </div>
      ),
    },
    {
      id: 'config',
      label: '快捷配置',
      panel: (
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput
            label="工作区名称"
            size="sm"
            value={siteTitle}
            onChange={(event) => setSiteTitle(event.target.value)}
          />
          <GlassSwitch checked={autoBlur} onCheckedChange={setAutoBlur} label="开启自适应玻璃模糊" />
          <div>
            <GlassButton
              size="sm"
              variant="filled"
              onClick={() => toast.show({ title: `已保存配置：${siteTitle}`, tone: 'success' })}
            >
              保存配置
            </GlassButton>
          </div>
        </div>
      ),
    },
    {
      id: 'notes',
      label: '变更说明',
      panel: (
        <div className="demo-stack" style={{ gap: 8 }}>
          <div className="demo-row">
            <GlassTag size="sm" tone="success">v0.4</GlassTag>
            <span>新增富内容面板与键盘禁用项自动跳过支持。</span>
          </div>
          <div className="demo-row">
            <GlassTag size="sm" tone="accent">A11y</GlassTag>
            <span>面板容器内置 <code>tabIndex=0</code> 与 <code>aria-labelledby</code> 关联。</span>
          </div>
        </div>
      ),
    },
  ]

  const cycleTab = () => {
    const ids = controlledTabItems.map((t) => t.id)
    const nextIndex = (ids.indexOf(selected) + 1) % ids.length
    setSelected(ids[nextIndex])
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控模式与外部按钮联动"
        description="传入 selectedKey 与 onSelectionChange，父组件可随时通过按钮或路由状态编程式切换标签。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTabs, type GlassTab } from "@glassmorphic-ui/react"

const tabs: GlassTab[] = [
  { id: "overview", label: "概览", panel: "受控模式下由父组件持有 selectedKey。" },
  { id: "tokens", label: "设计 Token", panel: "所有材质参数通过 CSS 自定义属性透传。" },
  { id: "a11y", label: "键盘无障碍", panel: "支持左右方向键、Home 与 End 循环切换。" },
]

export function ControlledTabs() {
  const [selectedKey, setSelectedKey] = useState("overview")
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setSelectedKey("tokens")}>跳到 Token</GlassButton>
        <GlassButton size="sm" variant="ghost" onClick={() => setSelectedKey("overview")}>重置</GlassButton>
      </div>
      <GlassTabs
        tabs={tabs}
        selectedKey={selectedKey}
        onSelectionChange={setSelectedKey}
        ariaLabel="受控功能说明"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant="filled" onClick={cycleTab}>切换到下一项</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setSelected('tokens')}>直达 Token</GlassButton>
            <GlassTag tone="accent">selectedKey: {selected}</GlassTag>
          </div>
          <GlassTabs tabs={controlledTabItems} selectedKey={selected} onSelectionChange={setSelected} ariaLabel="受控功能说明" />
        </div>
      </DemoCase>

      <DemoCase
        title="非受控默认选中（defaultSelectedKey）"
        description="无需维护外部状态，仅传入 defaultSelectedKey 即可指定初始激活面板。"
        backdrop={backdrop}
        code={`import { GlassTabs, type GlassTab } from "@glassmorphic-ui/react"

const tabs: GlassTab[] = [
  { id: "one", label: "概览", panel: "GlassTabs 支持受控与非受控两种模式。" },
  { id: "two", label: "键盘模型", panel: "默认直接展示第二个面板。" },
  { id: "three", label: "透明度降级", panel: "减少动效与降低透明度时语义不变。" },
]

export function UncontrolledTabs() {
  return <GlassTabs tabs={tabs} defaultSelectedKey="two" ariaLabel="文档分组" />
}`}
      >
        <GlassTabs tabs={uncontrolledTabs} defaultSelectedKey="two" ariaLabel="文档分组" />
      </DemoCase>

      <DemoCase
        title="禁用项与键盘方向键自动跳过"
        description="为单个选项卡设置 isDisabled 后，使用 ← / → / Home / End 导航会自动越过禁用项。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSwitch, GlassTabs, type GlassTab } from "@glassmorphic-ui/react"

export function DisabledTabDemo() {
  const [disabled, setDisabled] = useState(true)
  const tabs: GlassTab[] = [
    { id: "design", label: "设计规范", panel: "按右方向键会自动跳过禁用项。" },
    { id: "archived", label: "已归档", panel: "解锁后可正常访问。", isDisabled: disabled },
    { id: "release", label: "发布日志", panel: "按 Home / End 可直达首尾可用项。" },
  ]

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassSwitch checked={disabled} onCheckedChange={setDisabled} label="禁用「已归档」选项卡" />
      <GlassTabs tabs={tabs} defaultSelectedKey="design" ariaLabel="禁用项演示" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSwitch
            checked={archiveDisabled}
            onCheckedChange={(checked) => {
              setArchiveDisabled(checked)
              if (checked && disabledDemoKey === 'archived') setDisabledDemoKey('design')
            }}
            label="禁用「已归档」选项卡"
          />
          <GlassTabs
            tabs={disabledTabs}
            selectedKey={disabledDemoKey}
            onSelectionChange={setDisabledDemoKey}
            ariaLabel="禁用项演示"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="富内容面板（指标卡与内嵌表单）"
        description="panel 支持任意 ReactNode，可自由组合统计卡片、配置表单与状态标签。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput, GlassStatistic, GlassSwitch, GlassTabs, type GlassTab } from "@glassmorphic-ui/react"

export function RichPanelTabs() {
  const [title, setTitle] = useState("Glassmorphic Workspace")
  const [blur, setBlur] = useState(true)

  const tabs: GlassTab[] = [
    {
      id: "metrics",
      label: "实时指标",
      panel: <GlassStatistic title="日活跃组件调用" value={48290} trend="up" trendLabel="+12.4%" size="sm" />,
    },
    {
      id: "config",
      label: "快捷配置",
      panel: (
        <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
          <GlassInput label="工作区名称" size="sm" value={title} onChange={(e) => setTitle(e.target.value)} />
          <GlassSwitch checked={blur} onCheckedChange={setBlur} label="开启自适应玻璃模糊" />
          <GlassButton size="sm" variant="filled">保存配置</GlassButton>
        </div>
      ),
    },
  ]

  return <GlassTabs tabs={tabs} defaultSelectedKey="metrics" ariaLabel="仪表盘视图" />
}`}
      >
        <GlassTabs tabs={richTabs} defaultSelectedKey="metrics" ariaLabel="仪表盘视图" />
      </DemoCase>

      <DemoCase
        title="三种风格（line / card / pill）、垂直布局、图标徽标与右侧插槽（extra）"
        description="支持 variant='line' 下划线与 'card' 卡片页签、orientation='vertical' 垂直设置栏、tab.icon / badge 及 extra 操作按钮。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTabs } from "@glassmorphic-ui/react"

const items = [
  { id: "overview", label: "总览", icon: "◈", badge: 4, panel: "下划线模式适合页面级主导航。" },
  { id: "logs", label: "实时日志", icon: "⚡", badge: 12, panel: "支持图标与徽标计数并自动保持键盘导航。" },
  { id: "audit", label: "审计记录", icon: "✓", panel: "右侧 extra 插槽可放新建或导出操作。" },
]

export function TabsVariantsDemo() {
  return (
    <div style={{ display: "grid", gap: 22 }}>
      <GlassTabs variant="line" tabs={items} extra={<GlassButton size="sm" variant="filled">+ 新建</GlassButton>} />
      <GlassTabs variant="card" size="sm" tabs={items} />
      <GlassTabs variant="line" orientation="vertical" tabs={items} />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 22 }}>
          <GlassTabs
            variant="line"
            extra={<GlassButton size="sm" variant="filled">+ 新建</GlassButton>}
            tabs={[
              { id: 'overview', label: '总览', icon: '◈', badge: 4, panel: '下划线模式适合页面级主导航。' },
              { id: 'logs', label: '实时日志', icon: '⚡', badge: 12, panel: '支持图标与徽标计数并自动保持键盘导航。' },
              { id: 'audit', label: '审计记录', icon: '✓', panel: '右侧 extra 插槽可放新建或导出操作。' },
            ]}
          />
          <GlassTabs
            variant="card"
            size="sm"
            tabs={[
              { id: 'overview', label: '卡片页签 A', icon: '◈', panel: '卡片风格（variant="card"）适合内容分区。' },
              { id: 'logs', label: '卡片页签 B', icon: '⚡', panel: '选中态具备顶部玻璃高光边。' },
            ]}
          />
          <GlassTabs
            variant="line"
            orientation="vertical"
            tabs={[
              { id: 'general', label: '基础设置', icon: '⚙', panel: '垂直布局（orientation="vertical"）使用 ↑/↓ 方向键切换。' },
              { id: 'security', label: '安全策略', icon: '🔒', panel: '窄屏（<= 600px）自动折叠回水平标签栏。' },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function DropdownDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [lastPicked, setLastPicked] = useState('尚未选择')
  const [controlledOpen, setControlledOpen] = useState(false)
  const [triggerDisabled, setTriggerDisabled] = useState(true)
  const [mountDefaultOpen, setMountDefaultOpen] = useState(false)

  const basicItems: GlassDropdownItem[] = [
    { key: 'view', label: '查看详情', icon: '👁', onClick: () => { setLastPicked('查看详情'); toast.show({ title: '已选择：查看详情', tone: 'info' }) } },
    { key: 'edit', label: '编辑属性', icon: '✎', onClick: () => { setLastPicked('编辑属性'); toast.show({ title: '已选择：编辑属性', tone: 'success' }) } },
    { key: 'export', label: '导出 JSON', icon: '⇩', onClick: () => { setLastPicked('导出 JSON'); toast.show({ title: '正在导出 JSON' }) } },
    { key: 'delete', label: '删除项目', icon: '✕', danger: true, onClick: () => { setLastPicked('删除项目'); toast.show({ title: '已触发：删除项目', tone: 'danger' }) } },
  ]

  const mixedDisabledItems: GlassDropdownItem[] = [
    { key: 'preview', label: '在线预览', icon: '◎', onClick: () => toast.show({ title: '打开预览' }) },
    { key: 'share', label: '公开分享（需升级）', icon: '↗', disabled: true },
    { key: 'transfer', label: '转移所有权（禁用）', icon: '⇄', disabled: true },
    { key: 'archive', label: '归档', icon: '▤', onClick: () => toast.show({ title: '已归档', tone: 'warning' }) },
  ]

  const workflowItems: GlassDropdownItem[] = [
    { key: 'draft', label: '保存草稿', icon: '✎', onClick: () => toast.show({ title: '草稿已保存' }) },
    { key: 'staging', label: '部署预发环境', icon: '▲', onClick: () => toast.show({ title: '已提交预发部署', tone: 'info' }) },
    { key: 'prod', label: '发布到生产', icon: '✦', onClick: () => toast.show({ title: '生产发布已启动', tone: 'success' }) },
    { key: 'rollback', label: '回滚上一版本', icon: '↺', danger: true, onClick: () => toast.show({ title: '触发版本回滚', tone: 'danger' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础操作菜单（图标、回调与危险项）"
        description="Portal 挂载防止被父容器裁切，打开自动聚焦首个可用项，关闭后焦点自动还原到触发按钮。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassDropdown, type GlassDropdownItem } from "@glassmorphic-ui/react"

export function BasicDropdown() {
  const [picked, setPicked] = useState("尚未选择")
  const items: GlassDropdownItem[] = [
    { key: "view", label: "查看详情", icon: "👁", onClick: () => setPicked("查看详情") },
    { key: "edit", label: "编辑属性", icon: "✎", onClick: () => setPicked("编辑属性") },
    { key: "export", label: "导出 JSON", icon: "⇩", onClick: () => setPicked("导出 JSON") },
    { key: "delete", label: "删除项目", icon: "✕", danger: true, onClick: () => setPicked("删除项目") },
  ]

  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <GlassDropdown items={items}>
        <GlassButton>操作菜单</GlassButton>
      </GlassDropdown>
      <span>最近选择：{picked}</span>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={basicItems}>
            <GlassButton variant="filled">操作菜单</GlassButton>
          </GlassDropdown>
          <GlassTag tone="accent">最近选择：{lastPicked}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="四种展开方位（placement）"
        description="支持 bottom-start、bottom-end、top-start、top-end 四种首选方位，视口边界空间不足时自动翻转。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDropdown, type GlassDropdownItem } from "@glassmorphic-ui/react"

const items: GlassDropdownItem[] = [
  { key: "view", label: "查看详情", icon: "👁" },
  { key: "edit", label: "编辑属性", icon: "✎" },
  { key: "delete", label: "删除项目", icon: "✕", danger: true },
]

export function PlacementDropdownDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassDropdown items={items} placement="bottom-start">
        <GlassButton size="sm">bottom-start</GlassButton>
      </GlassDropdown>
      <GlassDropdown items={items} placement="bottom-end">
        <GlassButton size="sm" variant="ghost">bottom-end</GlassButton>
      </GlassDropdown>
      <GlassDropdown items={items} placement="top-start">
        <GlassButton size="sm" variant="ghost">top-start</GlassButton>
      </GlassDropdown>
      <GlassDropdown items={items} placement="top-end">
        <GlassButton size="sm" variant="ghost">top-end</GlassButton>
      </GlassDropdown>
    </div>
  )
}`}
      >
        <div className="demo-row">
          {([
            ['bottom-start', '下左 (bottom-start)'],
            ['bottom-end', '下右 (bottom-end)'],
            ['top-start', '上左 (top-start)'],
            ['top-end', '上右 (top-end)'],
          ] as const).map(([placement, label]) => (
            <GlassDropdown key={placement} items={basicItems} placement={placement}>
              <GlassButton size="sm" variant={placement === 'bottom-start' ? 'filled' : 'ghost'}>{label}</GlassButton>
            </GlassDropdown>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="受控展开状态（open + onOpenChange）"
        description="通过 open 与 onOpenChange 与外部状态联动，支持外部按钮控制及 Escape / 点击空白自动同步关闭。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassDropdown, GlassTag, type GlassDropdownItem } from "@glassmorphic-ui/react"

const items: GlassDropdownItem[] = [
  { key: "draft", label: "保存草稿", icon: "✎" },
  { key: "prod", label: "发布到生产", icon: "✦" },
]

export function ControlledDropdown() {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
      <GlassDropdown items={items} open={open} onOpenChange={setOpen}>
        <GlassButton variant="filled">{open ? "菜单已展开" : "点击展开菜单"}</GlassButton>
      </GlassDropdown>
      <GlassButton size="sm" variant="ghost" onClick={() => setOpen((v) => !v)}>
        外部切换
      </GlassButton>
      <GlassTag tone={open ? "accent" : "neutral"}>open: {String(open)}</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={workflowItems} open={controlledOpen} onOpenChange={setControlledOpen}>
            <GlassButton variant="filled">{controlledOpen ? '菜单已展开' : '点击展开菜单'}</GlassButton>
          </GlassDropdown>
          <GlassButton size="sm" variant="ghost" onClick={() => setControlledOpen((prev) => !prev)}>
            {controlledOpen ? '外部收起' : '外部展开'}
          </GlassButton>
          <GlassTag tone={controlledOpen ? 'accent' : 'neutral'}>open: {String(controlledOpen)}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="禁用触发器与菜单内禁用项"
        description="根级 disabled 阻止整个下拉菜单展开；单个选项的 disabled 会在键盘 ↑ / ↓ 导航时自动跳过。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassDropdown, GlassSwitch, type GlassDropdownItem } from "@glassmorphic-ui/react"

const items: GlassDropdownItem[] = [
  { key: "preview", label: "在线预览", icon: "◎" },
  { key: "share", label: "公开分享（需升级）", icon: "↗", disabled: true },
  { key: "archive", label: "归档", icon: "▤" },
]

export function DisabledDropdownDemo() {
  const [disabled, setDisabled] = useState(true)
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
      <GlassSwitch checked={disabled} onCheckedChange={setDisabled} label="禁用触发器" />
      <GlassDropdown items={items} disabled={disabled}>
        <GlassButton disabled={disabled}>{disabled ? "触发器已禁用" : "包含禁用选项"}</GlassButton>
      </GlassDropdown>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSwitch checked={triggerDisabled} onCheckedChange={setTriggerDisabled} label="禁用整个下拉触发器（disabled）" />
          <div className="demo-row">
            <GlassDropdown items={mixedDisabledItems} disabled={triggerDisabled}>
              <GlassButton disabled={triggerDisabled}>
                {triggerDisabled ? '已禁用触发器' : '展开查看内部禁用项'}
              </GlassButton>
            </GlassDropdown>
            <GlassDropdown items={mixedDisabledItems}>
              <GlassButton variant="ghost">始终可用（内含禁用项）</GlassButton>
            </GlassDropdown>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="非受控默认展开（defaultOpen）与发布流程实战"
        description="传入 defaultOpen={true} 可在挂载时直接展开菜单，同时支持通过 menuClassName 自定义浮层样式。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDropdown, type GlassDropdownItem } from "@glassmorphic-ui/react"

const workflowItems: GlassDropdownItem[] = [
  { key: "draft", label: "保存草稿", icon: "✎" },
  { key: "staging", label: "部署预发环境", icon: "▲" },
  { key: "prod", label: "发布到生产", icon: "✦" },
  { key: "rollback", label: "回滚上一版本", icon: "↺", danger: true },
]

export function DefaultOpenDropdown() {
  return (
    <GlassDropdown items={workflowItems} defaultOpen menuClassName="custom-release-menu">
      <GlassButton variant="filled">发布操作</GlassButton>
    </GlassDropdown>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton
            size="sm"
            variant="ghost"
            onClick={() => setMountDefaultOpen((prev) => !prev)}
          >
            {mountDefaultOpen ? '卸载 defaultOpen 示例' : '挂载 defaultOpen={true} 示例'}
          </GlassButton>
          {mountDefaultOpen ? (
            <GlassDropdown items={workflowItems} defaultOpen menuClassName="demo-dropdown-menu">
              <GlassButton variant="filled">发布操作（初始展开）</GlassButton>
            </GlassDropdown>
          ) : (
            <GlassDropdown items={workflowItems} menuClassName="demo-dropdown-menu">
              <GlassButton>发布操作</GlassButton>
            </GlassDropdown>
          )}
        </div>
      </DemoCase>

      <DemoCase
        title="悬停触发（trigger='hover'）、分组（group）、分割线（divider）与快捷键提示（shortcut）"
        description="支持鼠标悬停展开菜单，并为菜单项附加分组标题、描述副标题、分割线与右侧 kbd 快捷键标签。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDropdown } from "@glassmorphic-ui/react"

export function RichDropdownDemo() {
  return (
    <GlassDropdown
      trigger="hover"
      items={[
        { key: "copy", group: "编辑操作", icon: "⧉", label: "复制 Token", description: "复制当前 CSS 变量", shortcut: "⌘C" },
        { key: "dup", group: "编辑操作", icon: "＋", label: "创建副本", shortcut: "⌘D" },
        { key: "del", divider: true, group: "危险区", icon: "✕", label: "删除预设", danger: true, shortcut: "⌫" },
      ]}
    >
      <GlassButton variant="filled">悬停展开分组菜单</GlassButton>
    </GlassDropdown>
  )
}`}
      >
        <GlassDropdown
          trigger="hover"
          items={[
            { key: 'copy', group: '编辑操作', icon: '⧉', label: '复制 Token', description: '复制当前 CSS 变量', shortcut: '⌘C' },
            { key: 'dup', group: '编辑操作', icon: '＋', label: '创建副本', shortcut: '⌘D' },
            { key: 'del', divider: true, group: '危险区', icon: '✕', label: '删除预设', danger: true, shortcut: '⌫' },
          ]}
        >
          <GlassButton variant="filled">悬停展开分组菜单</GlassButton>
        </GlassDropdown>
      </DemoCase>
    </div>
  )
}

export function StepsDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [stepIndex, setStepIndex] = useState(1)
  const [verticalStep, setVerticalStep] = useState(1)
  const [buildFailed, setBuildFailed] = useState(true)
  const [statusStep, setStatusStep] = useState(1)

  const orderSteps: GlassStep[] = [
    { key: 'cart', title: '购物车', description: '确认商品信息' },
    { key: 'address', title: '收货地址', description: '填写配送地址' },
    { key: 'payment', title: '支付方式', description: '选择并完成支付' },
    { key: 'confirm', title: '确认订单', description: '生成物流单号' },
  ]

  const verticalSteps: GlassStep[] = [
    { key: 'submit', title: '提交变更单', description: '关联 PR #418 与设计走查截图' },
    { key: 'review', title: '同行评审', description: '等待 2 位核心维护者批准' },
    { key: 'canary', title: '灰度放量', description: '5% 流量观察错误率与延迟' },
    { key: 'full', title: '全量发布', description: '同步更新文档站与版本号' },
  ]

  const statusSteps: GlassStep[] = [
    { key: 'lint', title: '静态检查', description: 'TypeScript 与单测已通过', status: 'finish' },
    {
      key: 'build',
      title: '构建产物',
      description: buildFailed ? '打包依赖校验失败（status="error"）' : '产物校验已恢复通过',
      status: buildFailed ? 'error' : 'finish',
    },
    {
      key: 'verify',
      title: '人工验收',
      description: buildFailed ? '前置失败时保持 wait 且禁用' : '当前正在验收中（process）',
      status: buildFailed ? 'wait' : 'process',
      disabled: buildFailed,
    },
    {
      key: 'release',
      title: '发布上线',
      description: '等待前置步骤完成',
      status: 'wait',
      disabled: true,
    },
  ]

  const sizeSteps: GlassStep[] = [
    { key: 's1', title: '准备环境', description: '安装依赖' },
    { key: 's2', title: '运行构建', description: '编译组件' },
    { key: 's3', title: '验收交付', description: '输出报告' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="可点击步骤切换与全部完成态"
        description="传入 onChange 后每个步骤变为原生 button；当 current === items.length 时全部步骤标记为 finish。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

const steps: GlassStep[] = [
  { key: "cart", title: "购物车", description: "确认商品信息" },
  { key: "address", title: "收货地址", description: "填写配送地址" },
  { key: "payment", title: "支付方式", description: "选择并完成支付" },
  { key: "confirm", title: "确认订单", description: "生成物流单号" },
]

export function InteractiveSteps() {
  const [current, setCurrent] = useState(1)
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassSteps items={steps} current={current} onChange={setCurrent} ariaLabel="下单步骤" />
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" disabled={current <= 0} onClick={() => setCurrent((i) => i - 1)}>
          上一步
        </GlassButton>
        <GlassButton size="sm" variant="filled" onClick={() => setCurrent((i) => (i >= steps.length ? 0 : i + 1))}>
          {current >= steps.length ? "重置步骤" : current === steps.length - 1 ? "全部完成" : "下一步"}
        </GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSteps items={orderSteps} current={stepIndex} onChange={setStepIndex} ariaLabel="下单步骤" />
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
        title="垂直步骤条（direction='vertical'）"
        description="direction='vertical' 适合侧栏审批流、移动端详情页或长描述步骤展示。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

const steps: GlassStep[] = [
  { key: "submit", title: "提交变更单", description: "关联 PR #418 与设计走查截图" },
  { key: "review", title: "同行评审", description: "等待 2 位核心维护者批准" },
  { key: "canary", title: "灰度放量", description: "5% 流量观察错误率与延迟" },
  { key: "full", title: "全量发布", description: "同步更新文档站与版本号" },
]

export function VerticalSteps() {
  const [current, setCurrent] = useState(1)
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassSteps items={steps} current={current} direction="vertical" onChange={setCurrent} ariaLabel="发布审批流" />
      <GlassButton size="sm" onClick={() => setCurrent((i) => (i + 1) % (steps.length + 1))}>
        推进流程
      </GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSteps
            items={verticalSteps}
            current={verticalStep}
            direction="vertical"
            onChange={setVerticalStep}
            ariaLabel="发布审批流"
          />
          <div className="demo-row">
            <GlassButton size="sm" variant="filled" onClick={() => setVerticalStep((i) => (i >= verticalSteps.length ? 0 : i + 1))}>
              {verticalStep >= verticalSteps.length ? '重新开始' : '推进下一阶段'}
            </GlassButton>
            <GlassTag tone={verticalStep >= verticalSteps.length ? 'success' : 'neutral'}>
              进度：{Math.min(verticalStep, verticalSteps.length)} / {verticalSteps.length}
            </GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="单步自定义 status 与禁用步骤（disabled）"
        description="每步可显式传入 finish / process / error / wait 覆盖默认推导，并可通过 disabled 禁止用户点击跳步。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSwitch, GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

export function CustomStatusSteps() {
  const [failed, setFailed] = useState(true)
  const steps: GlassStep[] = [
    { key: "lint", title: "静态检查", description: "已通过", status: "finish" },
    { key: "build", title: "构建产物", description: failed ? "校验失败" : "已修复", status: failed ? "error" : "finish" },
    { key: "verify", title: "人工验收", description: "前置通过后解锁", status: failed ? "wait" : "process", disabled: failed },
    { key: "release", title: "发布上线", description: "等待验收", status: "wait", disabled: true },
  ]

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassSwitch checked={failed} onCheckedChange={setFailed} label="模拟构建失败（error）" />
      <GlassSteps items={steps} current={1} onChange={() => {}} ariaLabel="构建流水线状态" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch
              checked={buildFailed}
              onCheckedChange={(checked) => {
                setBuildFailed(checked)
                setStatusStep(checked ? 1 : 2)
              }}
              label="模拟「构建产物」失败（error）"
            />
            <GlassTag tone={buildFailed ? 'danger' : 'success'}>
              {buildFailed ? '已阻断后续步骤' : '已解锁第 3 步'}
            </GlassTag>
          </div>
          <GlassSteps
            items={statusSteps}
            current={statusStep}
            onChange={setStatusStep}
            ariaLabel="构建流水线状态"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸对比（sm / md / lg）"
        description="提供 sm、md、lg 三档尺寸，分别适配紧凑表格顶部、标准表单向导与独立全页引导。"
        backdrop={backdrop}
        code={`import { GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

const items: GlassStep[] = [
  { key: "s1", title: "准备环境", description: "安装依赖" },
  { key: "s2", title: "运行构建", description: "编译组件" },
  { key: "s3", title: "验收交付", description: "输出报告" },
]

export function StepsSizeComparison() {
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <GlassSteps items={items} current={1} size="sm" ariaLabel="小号步骤条" />
      <GlassSteps items={items} current={1} size="md" ariaLabel="默认步骤条" />
      <GlassSteps items={items} current={1} size="lg" ariaLabel="大号步骤条" />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 20 }}>
          {(['sm', 'md', 'lg'] as const).map((sz) => (
            <div key={sz} className="demo-stack" style={{ gap: 8 }}>
              <GlassTag size="sm" tone={sz === 'md' ? 'accent' : 'neutral'}>size=&quot;{sz}&quot;</GlassTag>
              <GlassSteps items={sizeSteps} current={1} size={sz} ariaLabel={`${sz} 尺寸步骤条`} />
            </div>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="点状极简风（variant='dot'）、自定义图标、副标题与进度百分比（percent）"
        description="支持 variant='dot' 轻量时间轴点状步骤，以及 item.icon、item.subTitle 与当前步百分比徽章。"
        backdrop={backdrop}
        code={`import { GlassSteps } from "@glassmorphic-ui/react"

export function DotAndPercentStepsDemo() {
  return (
    <div style={{ display: "grid", gap: 22 }}>
      <GlassSteps
        current={1}
        percent={68}
        items={[
          { key: "a", icon: "⚙", title: "环境校验", subTitle: "00:12", description: "锁文件与依赖检查" },
          { key: "b", icon: "◈", title: "构建静态产物", subTitle: "进行中", description: "Next.js 预渲染 63 个页面" },
          { key: "c", icon: "🚀", title: "发布上线", description: "推送至边缘节点" },
        ]}
      />
      <GlassSteps
        variant="dot"
        current={1}
        items={[
          { key: "d1", title: "提交变更", description: "14:02" },
          { key: "d2", title: "视觉巡检", description: "59 项断言校验中" },
          { key: "d3", title: "合并发布", description: "等待通过" },
        ]}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 22 }}>
          <GlassSteps
            current={1}
            percent={68}
            items={[
              { key: 'a', icon: '⚙', title: '环境校验', subTitle: '00:12', description: '锁文件与依赖检查' },
              { key: 'b', icon: '◈', title: '构建静态产物', subTitle: '进行中', description: 'Next.js 预渲染 63 个页面' },
              { key: 'c', icon: '🚀', title: '发布上线', description: '推送至边缘节点' },
            ]}
          />
          <GlassSteps
            variant="dot"
            current={1}
            items={[
              { key: 'd1', title: '提交变更', description: '14:02' },
              { key: 'd2', title: '视觉巡检', description: '59 项断言校验中' },
              { key: 'd3', title: '合并发布', description: '等待通过' },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function BreadcrumbDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [trail, setTrail] = useState<string[]>(['工作区', '设计系统', '导航组件'])

  const childrenMap: Record<string, string[]> = {
    工作区: ['设计系统', '数据可视化', '营销站点'],
    设计系统: ['导航组件', '表单控件', '浮层反馈'],
    导航组件: ['GlassBreadcrumb', 'GlassMenu', 'GlassSteps'],
    数据可视化: ['统计卡片', '时间线'],
    营销站点: ['落地页模板'],
    表单控件: ['GlassInput', 'GlassSelect'],
    浮层反馈: ['GlassModal', 'GlassSheet'],
  }

  const linkItems: GlassBreadcrumbItem[] = [
    { key: 'home', title: '首页', href: withBasePath('/') },
    { key: 'components', title: '组件总览', href: withBasePath('/components') },
    { key: 'breadcrumb', title: 'GlassBreadcrumb' },
  ]

  const chevronSeparator = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )

  const interactiveItems: GlassBreadcrumbItem[] = trail.map((segment, index) => {
    const isLast = index === trail.length - 1
    return {
      key: `${index}-${segment}`,
      title: segment,
      onClick: isLast
        ? undefined
        : () => {
            setTrail((prev) => prev.slice(0, index + 1))
            toast.show({ title: `返回层级：${segment}`, tone: 'info' })
          },
    }
  })

  const currentFolder = trail[trail.length - 1]
  const nextOptions = childrenMap[currentFolder] ?? []

  const deepPathItems: GlassBreadcrumbItem[] = [
    { key: 'org', title: 'Acme 组织', onClick: () => toast.show({ title: '进入 Acme 组织' }) },
    { key: 'repo', title: 'glassmorphic-ui', onClick: () => toast.show({ title: '进入仓库根目录' }) },
    { key: 'pkg', title: 'packages', onClick: () => toast.show({ title: '进入 packages' }) },
    { key: 'react', title: 'react', onClick: () => toast.show({ title: '进入 react' }) },
    { key: 'src', title: 'components', onClick: () => toast.show({ title: '进入 components' }) },
    { key: 'file', title: 'GlassBreadcrumb.tsx' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="原生链接路径（href）"
        description="带 href 的节点渲染原生 <a> 支持新标签打开与右键复制链接，末项纯文本自动附带 aria-current='page'。"
        backdrop={backdrop}
        code={`import { GlassBreadcrumb, type GlassBreadcrumbItem } from "@glassmorphic-ui/react"

const items: GlassBreadcrumbItem[] = [
  { key: "home", title: "首页", href: "/" },
  { key: "components", title: "组件总览", href: "/components" },
  { key: "breadcrumb", title: "GlassBreadcrumb" },
]

export function BasicBreadcrumb() {
  return <GlassBreadcrumb items={items} ariaLabel="页面路径" />
}`}
      >
        <GlassBreadcrumb items={linkItems} ariaLabel="页面路径" />
      </DemoCase>

      <DemoCase
        title="自定义分隔符（separator）"
        description="separator 支持任意文本或 ReactNode（默认 '/'），分隔符自动标记 aria-hidden='true' 避免读屏噪声。"
        backdrop={backdrop}
        code={`import { GlassBreadcrumb, type GlassBreadcrumbItem } from "@glassmorphic-ui/react"

const items: GlassBreadcrumbItem[] = [
  { key: "home", title: "首页", href: "/" },
  { key: "components", title: "组件总览", href: "/components" },
  { key: "breadcrumb", title: "GlassBreadcrumb" },
]

const chevron = (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

export function CustomSeparatorBreadcrumb() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassBreadcrumb items={items} separator="/" ariaLabel="斜杠分隔" />
      <GlassBreadcrumb items={items} separator="›" ariaLabel="尖角分隔" />
      <GlassBreadcrumb items={items} separator="→" ariaLabel="箭头分隔" />
      <GlassBreadcrumb items={items} separator={chevron} ariaLabel="图标分隔" />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 12 }}>
          <GlassBreadcrumb items={linkItems} separator="/" ariaLabel="斜杠分隔" />
          <GlassBreadcrumb items={linkItems} separator="›" ariaLabel="尖角分隔" />
          <GlassBreadcrumb items={linkItems} separator="→" ariaLabel="箭头分隔" />
          <GlassBreadcrumb items={linkItems} separator={chevronSeparator} ariaLabel="SVG 图标分隔" />
        </div>
      </DemoCase>

      <DemoCase
        title="受控交互回退与层级下钻（onClick）"
        description="不传 href、仅传 onClick 时渲染原生 <button>，适合 SPA 内部视图切换与目录钻取。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassBreadcrumb, GlassButton, type GlassBreadcrumbItem } from "@glassmorphic-ui/react"

export function InteractiveDrilldownBreadcrumb() {
  const [trail, setTrail] = useState(["工作区", "设计系统", "导航组件"])
  const items: GlassBreadcrumbItem[] = trail.map((label, index) => ({
    key: \`\${index}-\${label}\`,
    title: label,
    onClick: index === trail.length - 1 ? undefined : () => setTrail((prev) => prev.slice(0, index + 1)),
  }))

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassBreadcrumb items={items} ariaLabel="目录钻取路径" />
      <GlassButton size="sm" onClick={() => setTrail(["工作区", "设计系统", "导航组件", "GlassBreadcrumb"])}>
        进入子项 GlassBreadcrumb
      </GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassBreadcrumb items={interactiveItems} ariaLabel="目录钻取路径" />
          <div className="demo-row">
            {nextOptions.length > 0 ? (
              nextOptions.map((child) => (
                <GlassButton
                  key={child}
                  size="sm"
                  variant="ghost"
                  onClick={() => setTrail((prev) => [...prev, child])}
                >
                  进入 {child} →
                </GlassButton>
              ))
            ) : (
              <GlassTag tone="success">已到达叶节点：{currentFolder}</GlassTag>
            )}
            {trail.length !== 3 && (
              <GlassButton size="sm" variant="filled" onClick={() => setTrail(['工作区', '设计系统', '导航组件'])}>
                重置路径
              </GlassButton>
            )}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="深层级路径与自定义 ariaLabel"
        description="深层目录在窄屏下可自然折行，为不同导航上下文提供语义化 ariaLabel 与自定义容器样式。"
        backdrop={backdrop}
        code={`import { GlassBreadcrumb, GlassCard, type GlassBreadcrumbItem } from "@glassmorphic-ui/react"

const deepItems: GlassBreadcrumbItem[] = [
  { key: "org", title: "Acme 组织", onClick: () => console.log("org") },
  { key: "repo", title: "glassmorphic-ui", onClick: () => console.log("repo") },
  { key: "pkg", title: "packages", onClick: () => console.log("packages") },
  { key: "react", title: "react", onClick: () => console.log("react") },
  { key: "src", title: "components", onClick: () => console.log("components") },
  { key: "file", title: "GlassBreadcrumb.tsx" },
]

export function DeepPathBreadcrumb() {
  return (
    <GlassCard variant="regular" size="sm">
      <GlassBreadcrumb items={deepItems} separator="/" ariaLabel="源码仓库文件路径" />
    </GlassCard>
  )
}`}
      >
        <GlassCard variant="regular" size="sm" style={{ width: '100%' }}>
          <GlassBreadcrumb items={deepPathItems} separator="/" ariaLabel="源码仓库文件路径" />
        </GlassCard>
      </DemoCase>

      <DemoCase
        title="前置图标（icon）与超长路径自动折叠（maxItems）"
        description="当路径层级超过 maxItems 时自动折叠中间节点为 ••• 按钮，点击后一键展开完整路径。"
        backdrop={backdrop}
        code={`import { GlassBreadcrumb } from "@glassmorphic-ui/react"

export function CollapsibleBreadcrumbDemo() {
  return (
    <GlassBreadcrumb
      maxItems={3}
      items={[
        { key: "root", icon: "⌂", title: "工作区", href: "#root" },
        { key: "pkg", title: "packages", href: "#pkg" },
        { key: "react", title: "react", href: "#react" },
        { key: "comp", title: "components", href: "#comp" },
        { key: "crumb", icon: "◈", title: "GlassBreadcrumb" },
      ]}
    />
  )
}`}
      >
        <GlassBreadcrumb
          maxItems={3}
          items={[
            { key: 'root', icon: '⌂', title: '工作区', href: '#root' },
            { key: 'pkg', title: 'packages', href: '#pkg' },
            { key: 'react', title: 'react', href: '#react' },
            { key: 'comp', title: 'components', href: '#comp' },
            { key: 'crumb', icon: '◈', title: 'GlassBreadcrumb' },
          ]}
        />
      </DemoCase>
    </div>
  )
}
