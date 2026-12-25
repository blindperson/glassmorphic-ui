'use client'

import { useState } from 'react'
import {
  GlassAvatar,
  GlassAvatarGroup,
  GlassButton,
  GlassCard,
  GlassCollapse,
  GlassCommandPalette,
  GlassInput,
  GlassPopconfirm,
  GlassPopover,
  GlassSegmented,
  GlassSwitch,
  GlassTag,
  GlassText,
  GlassTextarea,
  useGlassToast,
  type GlassAvatarStatus,
  type GlassCollapseItem,
  type GlassCommandItem,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'
import { withBasePath } from '../lib/paths'

export function SegmentedDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [view, setView] = useState('grid')
  const [period, setPeriod] = useState('week')
  const [uncontrolledLog, setUncontrolledLog] = useState('overview')
  const [allDisabled, setAllDisabled] = useState(false)
  const [plan, setPlan] = useState('pro')

  const periodOptions = [
    { value: 'day', label: '日' },
    { value: 'week', label: '周' },
    { value: 'month', label: '月' },
    { value: 'year', label: '年' },
  ]

  const viewDescriptions: Record<string, string> = {
    list: '列表视图：展示完整标题、标签与更新时间，适合高频检索。',
    grid: '网格视图：以多列玻璃卡片平铺缩略图，适合设计稿与素材库浏览。',
    kanban: '看板视图：按状态分栏拖拽排期，直观追踪迭代节奏。',
    calendar: '日历视图：按里程碑日期分布展示发布计划。',
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控选择与带图标选项（value / onChange / icon / ariaLabel）"
        description="基于 role='radiogroup' 与 roving tabindex，支持方向键、Home 与 End 键切换；options 支持图文混排。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSegmented } from "@glassmorphic-ui/react"

export function ControlledSegmentedDemo() {
  const [view, setView] = useState("grid")
  return (
    <GlassSegmented
      value={view}
      onChange={setView}
      ariaLabel="内容视图模式"
      options={[
        { value: "list", label: "列表", icon: "☰" },
        { value: "grid", label: "网格", icon: "⊞" },
        { value: "kanban", label: "看板", icon: "▥" },
        { value: "calendar", label: "日历", icon: "◫" },
      ]}
    />
  )
}`}
      >
        <div className="demo-stack">
          <GlassSegmented
            value={view}
            onChange={setView}
            ariaLabel="内容视图模式"
            options={[
              { value: 'list', label: '列表', icon: '☰' },
              { value: 'grid', label: '网格', icon: '⊞' },
              { value: 'kanban', label: '看板', icon: '▥' },
              { value: 'calendar', label: '日历', icon: '◫' },
            ]}
          />
          <GlassCard variant="regular" size="sm">
            <GlassText variant="caption">{viewDescriptions[view]}</GlassText>
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸对比（size: sm / md / lg）"
        description="提供 sm、md（默认）、lg 三种尺寸，分别适配工具栏紧凑切换、常规表单与移动端大触控区域。"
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
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <GlassSegmented size="sm" value={period} onChange={setPeriod} options={periods} ariaLabel="统计周期（小）" />
      <GlassSegmented size="md" value={period} onChange={setPeriod} options={periods} ariaLabel="统计周期（中）" />
      <GlassSegmented size="lg" value={period} onChange={setPeriod} options={periods} ariaLabel="统计周期（大）" />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ alignItems: 'flex-start' }}>
          <GlassSegmented size="sm" value={period} onChange={setPeriod} options={periodOptions} ariaLabel="统计周期（小）" />
          <GlassSegmented size="md" value={period} onChange={setPeriod} options={periodOptions} ariaLabel="统计周期（中）" />
          <GlassSegmented size="lg" value={period} onChange={setPeriod} options={periodOptions} ariaLabel="统计周期（大）" />
        </div>
      </DemoCase>

      <DemoCase
        title="通栏等宽与非受控默认值（block & defaultValue）"
        description="开启 block 使各分段等宽撑满父容器；无需外部维护 state 时可直接传入 defaultValue 非受控使用。"
        backdrop={backdrop}
        code={`import { GlassSegmented } from "@glassmorphic-ui/react"

export function BlockUncontrolledSegmentedDemo() {
  return (
    <GlassSegmented
      block
      defaultValue="overview"
      onChange={(next) => console.log("selected:", next)}
      ariaLabel="页面分区"
      options={[
        { value: "overview", label: "概览" },
        { value: "metrics", label: "指标" },
        { value: "logs", label: "日志" },
        { value: "settings", label: "设置" },
      ]}
    />
  )
}`}
      >
        <div className="demo-stack">
          <GlassSegmented
            block
            defaultValue="overview"
            onChange={(next) => setUncontrolledLog(next)}
            ariaLabel="页面分区"
            options={[
              { value: 'overview', label: '概览' },
              { value: 'metrics', label: '指标' },
              { value: 'logs', label: '日志' },
              { value: 'settings', label: '设置' },
            ]}
          />
          <GlassTag tone="accent">最近一次 onChange 回调值：{uncontrolledLog}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="单项禁用与整体禁用（option.disabled & disabled）"
        description="单项 disabled 会在键盘方向键导航时自动跳过；整体 disabled 会将整组置为不可交互状态。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSegmented } from "@glassmorphic-ui/react"

export function DisabledSegmentedDemo() {
  const [plan, setPlan] = useState("pro")
  return (
    <div style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <GlassSegmented
        value={plan}
        onChange={setPlan}
        ariaLabel="套餐版本"
        options={[
          { value: "free", label: "基础版" },
          { value: "pro", label: "专业版" },
          { value: "enterprise", label: "企业版（即将推出）", disabled: true },
        ]}
      />
      <GlassSegmented
        disabled
        defaultValue="pro"
        ariaLabel="已锁定版本"
        options={[
          { value: "free", label: "基础版" },
          { value: "pro", label: "专业版" },
          { value: "enterprise", label: "企业版" },
        ]}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ alignItems: 'flex-start' }}>
          <GlassSwitch checked={allDisabled} onCheckedChange={setAllDisabled} label="整体禁用（disabled）" />
          <GlassSegmented
            value={plan}
            onChange={setPlan}
            disabled={allDisabled}
            ariaLabel="套餐版本"
            options={[
              { value: 'free', label: '基础版' },
              { value: 'pro', label: '专业版' },
              { value: 'enterprise', label: '企业版（禁用项）', disabled: true },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function AvatarDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [activeStatus, setActiveStatus] = useState<GlassAvatarStatus>('online')
  const [useBrokenSrc, setUseBrokenSrc] = useState(false)
  const [groupMax, setGroupMax] = useState<number | undefined>(3)
  const [groupSize, setGroupSize] = useState<'sm' | 'md' | 'lg'>('md')

  const statusMeta: Record<GlassAvatarStatus, { label: string; customText: string }> = {
    online: { label: '在线', customText: '当前在线，可即时沟通' },
    busy: { label: '忙碌', customText: '会议中，预计 15:00 空闲' },
    away: { label: '离开', customText: '暂时离开工位' },
    offline: { label: '离线', customText: '已离线，消息将保留' },
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="预设尺寸、自定义像素与形状（size & shape）"
        description="size 支持 sm / md / lg 预设或任意像素数值（如 56）；shape 支持 circle（默认）与 square 圆角方形。"
        backdrop={backdrop}
        code={`import { GlassAvatar } from "@glassmorphic-ui/react"

export function AvatarSizeShapeDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassAvatar name="Alice Lin" size="sm" />
      <GlassAvatar name="Bob Chen" size="md" />
      <GlassAvatar name="Clara Wu" size="lg" />
      <GlassAvatar name="David Zhou" size={56} />
      <GlassAvatar name="Design Team" shape="square" size="md" />
      <GlassAvatar src="/brand/glassmorphic-ui-logo-180.png" alt="Glassmorphic UI" size={48} shape="square" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 18 }}>
          <GlassAvatar name="Alice Lin" size="sm" />
          <GlassAvatar name="Bob Chen" size="md" />
          <GlassAvatar name="Clara Wu" size="lg" />
          <GlassAvatar name="David Zhou" size={56} />
          <GlassAvatar name="Design Team" shape="square" size="md" />
          <GlassAvatar src={withBasePath('/brand/glassmorphic-ui-logo-180.png')} alt="Glassmorphic UI" size={48} shape="square" />
        </div>
      </DemoCase>

      <DemoCase
        title="四种状态点与自定义状态文案（status & statusLabel）"
        description="支持 online / busy / away / offline 四种状态圆点，并可通过 statusLabel 覆写悬浮提示与读屏标签。"
        backdrop={backdrop}
        code={`import { GlassAvatar } from "@glassmorphic-ui/react"

export function AvatarStatusDemo() {
  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
      <GlassAvatar name="Alice Lin" status="online" />
      <GlassAvatar name="Bob Chen" status="busy" statusLabel="会议中，预计 15:00 空闲" />
      <GlassAvatar name="Clara Wu" status="away" />
      <GlassAvatar name="Eva Sun" status="offline" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row" style={{ gap: 18 }}>
            <GlassAvatar name="Alice Lin" size="lg" status={activeStatus} statusLabel={statusMeta[activeStatus].customText} />
            <div style={{ display: 'grid', gap: 4 }}>
              <GlassText variant="heading">Alice Lin · {statusMeta[activeStatus].label}</GlassText>
              <GlassText variant="caption" tone="muted">statusLabel: {statusMeta[activeStatus].customText}</GlassText>
            </div>
          </div>
          <div className="demo-row">
            {(['online', 'busy', 'away', 'offline'] as const).map((st) => (
              <GlassButton
                key={st}
                size="sm"
                variant={activeStatus === st ? 'filled' : 'ghost'}
                onClick={() => setActiveStatus(st)}
              >
                {st}（{statusMeta[st].label}）
              </GlassButton>
            ))}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="图片加载失败自动回退与自定义 fallback"
        description="当 src 缺失或图片 onError 加载失败时，自动根据 name 提取首字母；也可传入自定义 fallback 节点（图标或符号）。"
        backdrop={backdrop}
        code={`import { GlassAvatar } from "@glassmorphic-ui/react"

export function AvatarFallbackDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassAvatar src="https://invalid.example.test/404.png" name="Grace Hopper" alt="Grace Hopper" size="lg" />
      <GlassAvatar name="林清浅" size="lg" />
      <GlassAvatar alt="机器人助手" fallback="AI" shape="square" size="lg" />
      <GlassAvatar alt="系统访客" fallback="★" size="lg" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch
              checked={useBrokenSrc}
              onCheckedChange={setUseBrokenSrc}
              label="模拟图片地址失效（触发首字母回退）"
            />
          </div>
          <div className="demo-row" style={{ gap: 18 }}>
            <GlassAvatar
              src={useBrokenSrc ? '/non-existent-avatar-404.png' : withBasePath('/brand/glassmorphic-ui-logo-180.png')}
              name="Glass Studio"
              alt="Glass Studio"
              size="lg"
              shape="square"
            />
            <GlassAvatar name="Grace Hopper" size="lg" />
            <GlassAvatar alt="AI 助手" fallback="AI" shape="square" size="lg" />
            <GlassAvatar alt="精选成员" fallback="★" size="lg" />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="叠层头像组与数量上限折叠（GlassAvatarGroup）"
        description="GlassAvatarGroup 支持设置 max 自动折叠超额头像并显示 +N 玻璃徽章，同时支持 sm / md / lg 统一样式尺寸。"
        backdrop={backdrop}
        code={`import { GlassAvatar, GlassAvatarGroup } from "@glassmorphic-ui/react"

export function AvatarGroupDemo() {
  return (
    <GlassAvatarGroup max={3} size="md" aria-label="项目协作者">
      <GlassAvatar name="Alice Lin" />
      <GlassAvatar name="Bob Chen" />
      <GlassAvatar name="Clara Wu" />
      <GlassAvatar name="David Zhou" />
      <GlassAvatar name="Eva Sun" />
      <GlassAvatar name="Frank Liu" />
    </GlassAvatarGroup>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {([2, 3, 4, undefined] as const).map((cap) => (
              <GlassButton
                key={String(cap)}
                size="sm"
                variant={groupMax === cap ? 'filled' : 'ghost'}
                onClick={() => setGroupMax(cap)}
              >
                {cap === undefined ? '不限数量' : `max=${cap}`}
              </GlassButton>
            ))}
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <GlassButton
                key={sz}
                size="sm"
                variant={groupSize === sz ? 'tinted' : 'ghost'}
                onClick={() => setGroupSize(sz)}
              >
                size="{sz}"
              </GlassButton>
            ))}
          </div>
          <GlassAvatarGroup max={groupMax} size={groupSize} aria-label="项目协作者">
            <GlassAvatar name="Alice Lin" size={groupSize} />
            <GlassAvatar name="Bob Chen" size={groupSize} />
            <GlassAvatar name="Clara Wu" size={groupSize} />
            <GlassAvatar name="David Zhou" size={groupSize} />
            <GlassAvatar name="Eva Sun" size={groupSize} />
            <GlassAvatar name="Frank Liu" size={groupSize} />
          </GlassAvatarGroup>
        </div>
      </DemoCase>
    </div>
  )
}

export function PopoverDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [controlledOpen, setControlledOpen] = useState(false)
  const [note, setNote] = useState('')
  const [savedNote, setSavedNote] = useState('默认材质使用 thick 保证正文对比度')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="点击触发、悬停触发与禁用态（trigger / disabled）"
        description="支持 click（默认）与 hover 两种触发方式；hover 模式下同样支持键盘 Tab 聚焦打开与 Escape 关闭恢复焦点。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopover } from "@glassmorphic-ui/react"

export function PopoverTriggerDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <GlassPopover
        trigger="click"
        title="点击触发气泡"
        content="点击外部空白区域或按 Escape 键可关闭并恢复触发按钮焦点。"
      >
        <GlassButton variant="filled">click 触发</GlassButton>
      </GlassPopover>
      <GlassPopover
        trigger="hover"
        title="悬停 / 聚焦气泡"
        content="鼠标移入气泡内部时自动保持展开，移出后延迟 120ms 关闭。"
      >
        <GlassButton variant="ghost">hover 触发</GlassButton>
      </GlassPopover>
      <GlassPopover disabled title="不可用" content="已禁用">
        <GlassButton variant="ghost" disabled>disabled 禁用</GlassButton>
      </GlassPopover>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassPopover
            trigger="click"
            title="点击触发气泡"
            content="点击外部空白区域或按 Escape 键可关闭并自动恢复触发器焦点。"
          >
            <GlassButton variant="filled">click 触发</GlassButton>
          </GlassPopover>
          <GlassPopover
            trigger="hover"
            title="悬停 / 聚焦气泡"
            content="支持鼠标悬停及键盘 Tab 聚焦展开，移入浮层内部不会误关。"
          >
            <GlassButton variant="ghost">hover 触发</GlassButton>
          </GlassPopover>
          <GlassPopover disabled title="已禁用" content="禁用状态下不会打开气泡">
            <GlassButton variant="ghost" disabled>disabled 禁用</GlassButton>
          </GlassPopover>
        </div>
      </DemoCase>

      <DemoCase
        title="四个弹出方位（placement）"
        description="支持 top-start、top-end、bottom-start、bottom-end 四种对齐方位；靠近视口边缘时会自动翻转防止裁切。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopover } from "@glassmorphic-ui/react"

const placements = ["top-start", "top-end", "bottom-start", "bottom-end"] as const

export function PopoverPlacementDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      {placements.map((placement) => (
        <GlassPopover
          key={placement}
          placement={placement}
          title={\`方位：\${placement}\`}
          content="若当前方向剩余视口空间不足，将自动翻转至对侧。"
        >
          <GlassButton size="sm" variant="tinted">{placement}</GlassButton>
        </GlassPopover>
      ))}
    </div>
  )
}`}
      >
        <div className="demo-row">
          {(['top-start', 'top-end', 'bottom-start', 'bottom-end'] as const).map((placement) => (
            <GlassPopover
              key={placement}
              placement={placement}
              title={`方位：${placement}`}
              content="气泡通过 Portal 挂载到 body，并根据视口剩余空间自动翻转与限位。"
            >
              <GlassButton size="sm" variant="tinted">{placement}</GlassButton>
            </GlassPopover>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="受控开关与内嵌表单（open / onOpenChange）"
        description="通过 open 与 onOpenChange 实现受控弹出，适合在气泡内放置表单输入与保存/取消动作。"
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
      title="快速编辑备注"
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
      <GlassButton variant="filled">编辑备注</GlassButton>
    </GlassPopover>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassPopover
              open={controlledOpen}
              onOpenChange={setControlledOpen}
              title="快速编辑备注"
              content={
                <div className="demo-stack" style={{ gap: 10, minWidth: 240 }}>
                  <GlassInput
                    label="备注内容"
                    size="sm"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="输入最新备注…"
                  />
                  <div className="demo-row" style={{ justifyContent: 'flex-end' }}>
                    <GlassButton size="sm" variant="ghost" onClick={() => setControlledOpen(false)}>
                      取消
                    </GlassButton>
                    <GlassButton
                      size="sm"
                      variant="filled"
                      onClick={() => {
                        if (note.trim()) setSavedNote(note.trim())
                        setControlledOpen(false)
                        toast.show({ title: note.trim() ? `已保存备注：${note.trim()}` : '未修改备注', tone: 'success' })
                      }}
                    >
                      保存
                    </GlassButton>
                  </div>
                </div>
              }
            >
              <GlassButton variant="filled">{controlledOpen ? '收起备注表单' : '快捷编辑备注'}</GlassButton>
            </GlassPopover>
            <GlassTag tone="accent">当前备注：{savedNote}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="带标题富操作卡片与无标题简洁气泡（title & content）"
        description="content 可承载头像、状态标签与操作按钮组成的成员卡片；省略 title 时仅渲染紧凑正文区域。"
        backdrop={backdrop}
        code={`import { GlassAvatar, GlassButton, GlassPopover, GlassTag } from "@glassmorphic-ui/react"

export function RichCardPopoverDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <GlassPopover
        title="成员资料卡"
        content={
          <div style={{ display: "grid", gap: 10, minWidth: 220 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <GlassAvatar name="Alice Lin" status="online" />
              <div>
                <strong>Alice Lin</strong>
                <div style={{ fontSize: 12, opacity: 0.72 }}>设计系统架构师</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <GlassTag size="sm" tone="accent">Tokens</GlassTag>
              <GlassTag size="sm" tone="success">A11y</GlassTag>
            </div>
            <GlassButton size="sm" variant="filled">发起对话</GlassButton>
          </div>
        }
      >
        <GlassButton variant="tinted">查看成员资料卡</GlassButton>
      </GlassPopover>
      <GlassPopover content="省略 title 适合极简说明或轻量操作提示。">
        <GlassButton variant="ghost">无标题气泡</GlassButton>
      </GlassPopover>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassPopover
            title="成员资料卡"
            content={
              <div style={{ display: 'grid', gap: 10, minWidth: 230 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <GlassAvatar name="Alice Lin" status="online" />
                  <div>
                    <GlassText variant="heading">Alice Lin</GlassText>
                    <GlassText variant="caption" tone="muted">设计系统架构师 · 在线</GlassText>
                  </div>
                </div>
                <div className="demo-row">
                  <GlassTag size="sm" tone="accent">Tokens</GlassTag>
                  <GlassTag size="sm" tone="success">Accessibility</GlassTag>
                </div>
                <div className="demo-row">
                  <GlassButton
                    size="sm"
                    variant="filled"
                    onClick={() => toast.show({ title: '已向 Alice Lin 发送协作邀请', tone: 'success' })}
                  >
                    发起对话
                  </GlassButton>
                  <GlassButton
                    size="sm"
                    variant="ghost"
                    onClick={() => toast.show({ title: '已复制成员主页链接', tone: 'info' })}
                  >
                    复制主页
                  </GlassButton>
                </div>
              </div>
            }
          >
            <GlassButton variant="tinted">查看成员资料卡</GlassButton>
          </GlassPopover>

          <GlassPopover content="不传 title 时仅展示内容主体，适合极简图文说明或轻量快捷动作。">
            <GlassButton variant="ghost">无标题简洁气泡</GlassButton>
          </GlassPopover>
        </div>
      </DemoCase>

      <DemoCase
        title="底栏操作区（footer）与自定义最大宽度（maxWidth）"
        description="传入 footer 渲染分隔线与右对齐操作按钮区，配合 maxWidth 适配信息更丰富的气泡说明卡。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopover } from "@glassmorphic-ui/react"

export function PopoverFooterDemo() {
  return (
    <GlassPopover
      title="材质降级说明"
      maxWidth={420}
      content="当用户操作系统开启“降低透明度”或通过 GlassProvider 传入 reduceTransparency 时，所有浮层自动切换为高对比实色表面。"
      footer={
        <>
          <GlassButton size="sm" variant="ghost">了解详情</GlassButton>
          <GlassButton size="sm" variant="filled">知道了</GlassButton>
        </>
      }
    >
      <GlassButton variant="filled">打开带底栏宽气泡</GlassButton>
    </GlassPopover>
  )
}`}
      >
        <GlassPopover
          title="材质降级说明"
          maxWidth={420}
          content="当用户操作系统开启“降低透明度”或通过 GlassProvider 传入 reduceTransparency 时，所有浮层自动切换为高对比实色表面。"
          footer={
            <>
              <GlassButton size="sm" variant="ghost">了解详情</GlassButton>
              <GlassButton size="sm" variant="filled">知道了</GlassButton>
            </>
          }
        >
          <GlassButton variant="filled">打开带底栏宽气泡</GlassButton>
        </GlassPopover>
      </DemoCase>
    </div>
  )
}

export function PopconfirmDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [confirmDisabled, setConfirmDisabled] = useState(false)
  const [lastAction, setLastAction] = useState('点击按钮体验确认 / 取消回调')
  const [items, setItems] = useState([
    { id: 'r1', name: 'glass-tokens-light.css', size: '4.2 KB' },
    { id: 'r2', name: 'glass-tokens-dark.css', size: '4.5 KB' },
    { id: 'r3', name: 'backdrop-fallback.css', size: '2.1 KB' },
  ])

  const resetRows = () => {
    setItems([
      { id: 'r1', name: 'glass-tokens-light.css', size: '4.2 KB' },
      { id: 'r2', name: 'glass-tokens-dark.css', size: '4.5 KB' },
      { id: 'r3', name: 'backdrop-fallback.css', size: '2.1 KB' },
    ])
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础确认与取消回调（title / description / onConfirm / onCancel）"
        description="基于 GlassPopover 组合而成，就近展开确认气泡；支持分别监听 onConfirm 与 onCancel，也支持 disabled 禁用弹窗。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopconfirm } from "@glassmorphic-ui/react"

export function BasicPopconfirmDemo() {
  return (
    <GlassPopconfirm
      title="发布当前配置到生产环境？"
      description="发布后全部终端将在 60 秒内拉取最新主题变量。"
      onConfirm={() => console.log("confirmed")}
      onCancel={() => console.log("cancelled")}
    >
      <GlassButton variant="filled">发布配置</GlassButton>
    </GlassPopconfirm>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassPopconfirm
              title="发布当前配置到生产环境？"
              description="发布后全部终端将在 60 秒内拉取最新主题变量。"
              disabled={confirmDisabled}
              onConfirm={() => {
                setLastAction('已确认：发布配置任务已提交')
                toast.show({ title: '生产配置发布成功', tone: 'success' })
              }}
              onCancel={() => {
                setLastAction('已取消：保持当前线上配置不变')
                toast.show({ title: '已取消本次发布', tone: 'info' })
              }}
            >
              <GlassButton variant="filled" disabled={confirmDisabled}>发布配置</GlassButton>
            </GlassPopconfirm>
            <GlassSwitch checked={confirmDisabled} onCheckedChange={setConfirmDisabled} label="disabled" />
          </div>
          <GlassTag tone="neutral">{lastAction}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="危险操作样式与自定义按钮文案（okDanger / okText / cancelText）"
        description="破坏性动作应启用 okDanger（警示图标与危险确认按钮），并通过明确的动词文案（okText / cancelText）降低误操作率。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopconfirm } from "@glassmorphic-ui/react"

export function DangerPopconfirmDemo() {
  return (
    <GlassPopconfirm
      title="永久删除该工作区？"
      description="此操作不可撤销，关联的 14 份设计规范与历史记录将全部清除。"
      okDanger
      okText="永久删除"
      cancelText="保留工作区"
      onConfirm={() => console.log("deleted")}
    >
      <GlassButton variant="tinted" danger>删除工作区</GlassButton>
    </GlassPopconfirm>
  )
}`}
      >
        <div className="demo-row">
          <GlassPopconfirm
            title="永久删除该工作区？"
            description="此操作不可撤销，关联的 14 份设计规范与历史记录将全部清除。"
            okDanger
            okText="永久删除"
            cancelText="保留工作区"
            onConfirm={() => toast.show({ title: '工作区已标记删除', tone: 'danger' })}
            onCancel={() => toast.show({ title: '已保留工作区', tone: 'info' })}
          >
            <GlassButton variant="tinted" danger>删除工作区</GlassButton>
          </GlassPopconfirm>

          <GlassPopconfirm
            title="重置全部自定义 Token？"
            description="将恢复为系统内置默认配色与模糊参数。"
            okDanger
            okText="确认重置"
            cancelText="暂不重置"
            onConfirm={() => toast.show({ title: 'Token 已恢复默认', tone: 'warning' })}
          >
            <GlassButton variant="ghost" danger>重置 Token</GlassButton>
          </GlassPopconfirm>
        </div>
      </DemoCase>

      <DemoCase
        title="异步 Promise 自动 loading 防重入（async onConfirm）"
        description="当 onConfirm 返回 Promise 时，确认按钮自动展示加载动画、禁用取消按钮并阻止外部点击关闭，待 Promise 完成后自动收起。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassPopconfirm } from "@glassmorphic-ui/react"

export function AsyncPopconfirmDemo() {
  return (
    <GlassPopconfirm
      title="清理全部边缘节点缓存？"
      description="预计耗时约 1.2 秒，执行期间会自动锁定按钮防止重复提交。"
      okText="开始清理"
      onConfirm={() => new Promise<void>((resolve) => setTimeout(resolve, 1200))}
    >
      <GlassButton variant="filled">异步清理缓存</GlassButton>
    </GlassPopconfirm>
  )
}`}
      >
        <div className="demo-row">
          <GlassPopconfirm
            title="清理全部边缘节点缓存？"
            description="预计耗时约 1.2 秒，期间确认按钮自动进入 loading 并阻止误关。"
            okText="开始清理"
            onConfirm={async () => {
              await new Promise<void>((resolve) => setTimeout(resolve, 1200))
              toast.show({ title: '全部边缘节点缓存已刷新', tone: 'success' })
            }}
          >
            <GlassButton variant="filled">异步清理缓存</GlassButton>
          </GlassPopconfirm>

          <GlassPopconfirm
            title="强制撤销所有在线会话？"
            description="异步执行危险操作时同时结合 okDanger 与 Promise 自动加载。"
            okDanger
            okText="强制注销"
            onConfirm={async () => {
              await new Promise<void>((resolve) => setTimeout(resolve, 1000))
              toast.show({ title: '已注销全部在线会话', tone: 'warning' })
            }}
          >
            <GlassButton variant="tinted" danger>异步危险操作</GlassButton>
          </GlassPopconfirm>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义弹出方位与列表行删除实战（placement）"
        description="在紧凑行尾操作区可指定 placement='top-end' 或 'bottom-end'，确保气泡与右侧删除按钮对齐且不遮挡行标题。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassPopconfirm } from "@glassmorphic-ui/react"

export function RowDeletePopconfirmDemo() {
  const [files, setFiles] = useState(["glass-tokens-light.css", "glass-tokens-dark.css"])
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {files.map((name) => (
        <div key={name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>{name}</span>
          <GlassPopconfirm
            placement="top-end"
            title={\`删除 \${name}？\`}
            okDanger
            okText="删除"
            onConfirm={() => setFiles((prev) => prev.filter((item) => item !== name))}
          >
            <GlassButton size="sm" variant="ghost" danger>删除</GlassButton>
          </GlassPopconfirm>
        </div>
      ))}
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div style={{ display: 'grid', gap: 8, width: '100%' }}>
            {items.length === 0 ? (
              <div className="demo-row" style={{ justifyContent: 'space-between' }}>
                <GlassText variant="caption" tone="muted">所有样式资源已删除</GlassText>
                <GlassButton size="sm" variant="tinted" onClick={resetRows}>恢复列表</GlassButton>
              </div>
            ) : (
              items.map((row, idx) => (
                <GlassCard
                  key={row.id}
                  size="sm"
                  style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
                >
                  <div>
                    <GlassText>{row.name}</GlassText>
                    <GlassText variant="caption" tone="muted">{row.size}</GlassText>
                  </div>
                  <GlassPopconfirm
                    placement={idx === 0 ? 'bottom-end' : 'top-end'}
                    title={`确认移除 ${row.name}？`}
                    description="移除后可在演示中点击“恢复列表”还原。"
                    okDanger
                    okText="移除"
                    onConfirm={() => {
                      setItems((prev) => prev.filter((item) => item.id !== row.id))
                      toast.show({ title: `已移除 ${row.name}`, tone: 'danger' })
                    }}
                  >
                    <GlassButton size="sm" variant="ghost" danger>移除</GlassButton>
                  </GlassPopconfirm>
                </GlassCard>
              ))
            )}
          </div>
          {items.length > 0 && items.length < 3 && (
            <div>
              <GlassButton size="sm" variant="ghost" onClick={resetRows}>恢复全部条目</GlassButton>
            </div>
          )}
        </div>
      </DemoCase>
    </div>
  )
}

export function TextareaDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [releaseNotes, setReleaseNotes] = useState('新增 14 个组件完整属性交互示例，提升文档可读性与键盘无障碍覆盖率。')
  const [autoText, setAutoText] = useState('第一行：支持随输入内容自动增高\n第二行：无需手动拖拽右下角手柄')
  const [feedback, setFeedback] = useState('')
  const [feedbackError, setFeedbackError] = useState('请至少输入 10 个字符描述复现步骤。')

  const validateFeedback = () => {
    const trimmed = feedback.trim()
    if (!trimmed) {
      setFeedbackError('请填写问题描述后再提交。')
    } else if (trimmed.length < 10) {
      setFeedbackError(`当前仅 ${trimmed.length} 字，请补充至至少 10 个字符。`)
    } else {
      setFeedbackError('')
    }
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="标签、帮助文案与字数统计（label / hint / showCount / maxLength）"
        description="与 GlassInput 共享相同的无障碍关联契约（label + aria-describedby），showCount 搭配 maxLength 显示实时字数与上限。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassTextarea } from "@glassmorphic-ui/react"

export function CountTextareaDemo() {
  const [notes, setNotes] = useState("")
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 480 }}>
      <GlassTextarea
        label="版本发布说明"
        required
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        maxLength={140}
        showCount
        hint="将同步展示在 Changelog 与团队通知卡片中。"
        placeholder="输入本次版本更新摘要…"
      />
      <GlassTextarea
        label="开放式备注（无字数上限）"
        showCount
        rows={2}
        placeholder="不传 maxLength 时仅显示实时字符总数…"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 480 }}>
          <GlassTextarea
            label="版本发布说明"
            required
            value={releaseNotes}
            onChange={(event) => setReleaseNotes(event.target.value)}
            maxLength={140}
            showCount
            hint="将同步展示在 Changelog 与团队通知卡片中。"
            placeholder="输入本次版本更新摘要…"
          />
          <GlassTextarea
            label="开放式备注（仅计数无上限）"
            showCount
            rows={2}
            placeholder="不设置 maxLength 时仅展示实时字符总数…"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="自适应高度输入（autoResize）"
        description="开启 autoResize 后根据输入内容 scrollHeight 自动撑高文本框，避免长文本出现内部滚动条。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassTextarea } from "@glassmorphic-ui/react"

export function AutoResizeTextareaDemo() {
  const [text, setText] = useState("第一行\\n第二行")
  return (
    <GlassTextarea
      label="自适应高度评论框"
      autoResize
      rows={2}
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="继续换行输入，观察高度自动延伸…"
    />
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 480 }}>
          <GlassTextarea
            label="自适应高度评论框（autoResize）"
            autoResize
            rows={2}
            value={autoText}
            onChange={(event) => setAutoText(event.target.value)}
            placeholder="继续输入多行文本观察自动增高…"
          />
          <div className="demo-row">
            <GlassButton
              size="sm"
              variant="tinted"
              onClick={() => setAutoText((prev) => `${prev}\n新增一行内容：高度已随 scrollHeight 自动扩展`)}
            >
              追加一行内容
            </GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setAutoText('')}>
              清空
            </GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸对比（size: sm / md / lg）"
        description="通过 size 调整标签字号、内边距与正文尺寸，与同页表单控件保持垂直视觉节奏一致。"
        backdrop={backdrop}
        code={`import { GlassTextarea } from "@glassmorphic-ui/react"

export function TextareaSizesDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 480 }}>
      <GlassTextarea label="紧凑尺寸（sm）" size="sm" rows={2} placeholder="适用于弹窗或侧栏备注…" />
      <GlassTextarea label="标准尺寸（md）" size="md" rows={2} placeholder="常规表单默认尺寸…" />
      <GlassTextarea label="宽松尺寸（lg）" size="lg" rows={2} placeholder="长文输入与重点反馈区…" />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 480 }}>
          <GlassTextarea label="紧凑尺寸（sm）" size="sm" rows={2} placeholder="适用于弹窗或紧凑面板备注…" />
          <GlassTextarea label="标准尺寸（md）" size="md" rows={2} placeholder="常规表单默认尺寸…" />
          <GlassTextarea label="宽松尺寸（lg）" size="lg" rows={2} placeholder="重点内容采集或长文反馈…" />
        </div>
      </DemoCase>

      <DemoCase
        title="校验错误态、只读与禁用态（error / readOnly / disabled）"
        description="传入 error 自动设置 aria-invalid='true' 并以 role='alert' 播报错误；readOnly 保留可选中复制能力，disabled 完全禁止交互。"
        backdrop={backdrop}
        code={`import { GlassTextarea } from "@glassmorphic-ui/react"

export function TextareaStatesDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 480 }}>
      <GlassTextarea
        label="问题复现步骤"
        required
        error="请至少输入 10 个字符描述复现步骤。"
        placeholder="输入复现步骤…"
      />
      <GlassTextarea
        label="只读归档记录（readOnly）"
        readOnly
        rows={2}
        defaultValue="本次变更已由 CI 归档，可复制内容但不可修改。"
      />
      <GlassTextarea
        label="已锁定字段（disabled）"
        disabled
        rows={2}
        defaultValue="当前权限下不可编辑该说明。"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 480 }}>
          <GlassTextarea
            label="问题复现步骤（error 校验）"
            required
            value={feedback}
            onChange={(event) => {
              setFeedback(event.target.value)
              if (event.target.value.trim().length >= 10) setFeedbackError('')
            }}
            error={feedbackError}
            showCount
            placeholder="输入至少 10 个字符以消除错误提示…"
          />
          <div className="demo-row">
            <GlassButton size="sm" variant="filled" onClick={validateFeedback}>触发校验</GlassButton>
            <GlassButton
              size="sm"
              variant="ghost"
              onClick={() => {
                setFeedback('在暗色模式与复杂彩底组合下打开气泡卡片，边缘高光清晰可见。')
                setFeedbackError('')
              }}
            >
              填入合规内容
            </GlassButton>
          </div>
          <GlassTextarea
            label="只读归档记录（readOnly）"
            readOnly
            rows={2}
            defaultValue="本次变更已由发布流水线自动归档，文本仍可选中复制。"
          />
          <GlassTextarea
            label="已禁用字段（disabled）"
            disabled
            rows={2}
            defaultValue="当前角色无修改权限，表单提交时不会包含此字段。"
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function CollapseDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [controlledKeys, setControlledKeys] = useState<string[]>(['1', '2'])
  const [bordered, setBordered] = useState(false)
  const [collapseSize, setCollapseSize] = useState<'sm' | 'md' | 'lg'>('md')

  const coreItems: GlassCollapseItem[] = [
    {
      key: '1',
      header: '为什么复杂背景上优先采用 thick 或 solid 材质？',
      content: '高饱和动态背景容易拉低正文对比度，thick（32px 模糊 + 23% 填充）或 solid 实色衬底可确保满足 WCAG 可读性基线。',
    },
    {
      key: '2',
      header: '组件包是否强依赖 Tailwind CSS？',
      content: '不依赖。@glassmorphic-ui/react/styles.css 提供完整独立标准 CSS，Tailwind 插件仅作为可选扩展。',
    },
    {
      key: '3',
      header: '降低透明度（Reduce Transparency）模式下如何降级？',
      content: '当用户开启系统级降低透明度或 GlassProvider 开关时，所有玻璃层自动切换为高对比实色表面并关闭模糊滤镜。',
    },
  ]

  const extraItems: GlassCollapseItem[] = [
    {
      key: 'ex-1',
      header: '设计 Token 同步流水线',
      extra: (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <GlassTag size="sm" tone="success">已同步</GlassTag>
          <GlassButton
            size="sm"
            variant="ghost"
            onClick={() => toast.show({ title: '已触发 Token 重新同步（未切换面板展开状态）', tone: 'info' })}
          >
            同步
          </GlassButton>
        </span>
      ),
      content: 'extra 节点与标题 button 为兄弟元素，点击右侧按钮不会意外展开或折叠面板。',
    },
    {
      key: 'ex-2',
      header: '无障碍自动检查（WCAG AA）',
      extra: <GlassTag size="sm" tone="accent">99.4%</GlassTag>,
      content: '持续覆盖键盘焦点顺序、ARIA 属性配对与 44px 触控基线校验。',
    },
    {
      key: 'ex-3',
      header: '历史遗留兼容层（已归档禁用）',
      disabled: true,
      extra: <GlassTag size="sm" tone="neutral">只读禁用</GlassTag>,
      content: '该项已禁用，键盘方向键会自动跳过。',
    },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="多面板受控与非受控展开（activeKeys / defaultActiveKeys / onChange）"
        description="默认允许同时展开多个面板；传入 activeKeys + onChange 可由外部精确控制全部展开或全部收起。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCollapse, type GlassCollapseItem } from "@glassmorphic-ui/react"

const items: GlassCollapseItem[] = [
  { key: "1", header: "为什么优先采用 thick 材质？", content: "在复杂背景上可稳定维持正文对比度。" },
  { key: "2", header: "是否依赖 Tailwind CSS？", content: "不依赖，独立引入 styles.css 即可使用。" },
  { key: "3", header: "降低透明度如何降级？", content: "自动切换为高对比实色表面并关闭模糊。" },
]

export function ControlledCollapseDemo() {
  const [activeKeys, setActiveKeys] = useState<string[]>(["1", "2"])
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setActiveKeys(["1", "2", "3"])}>全部展开</GlassButton>
        <GlassButton size="sm" variant="ghost" onClick={() => setActiveKeys([])}>全部收起</GlassButton>
      </div>
      <GlassCollapse items={items} activeKeys={activeKeys} onChange={setActiveKeys} />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant="tinted" onClick={() => setControlledKeys(['1', '2', '3'])}>
              全部展开
            </GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setControlledKeys([])}>
              全部收起
            </GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setControlledKeys(['2'])}>
              仅展开第 2 项
            </GlassButton>
            <GlassTag tone="accent">activeKeys: [{controlledKeys.join(', ')}]</GlassTag>
          </div>
          <GlassCollapse items={coreItems} activeKeys={controlledKeys} onChange={setControlledKeys} />
        </div>
      </DemoCase>

      <DemoCase
        title="手风琴互斥模式（accordion）"
        description="开启 accordion 后同一时间最多仅展开一个面板，适合 FAQ 问答与侧栏配置分组。"
        backdrop={backdrop}
        code={`import { GlassCollapse, type GlassCollapseItem } from "@glassmorphic-ui/react"

const items: GlassCollapseItem[] = [
  { key: "1", header: "安装与引入", content: "执行 pnpm add @glassmorphic-ui/react 并在入口引入 styles.css。" },
  { key: "2", header: "主题配置", content: "在应用外层包裹 GlassProvider，传入 theme='light' 或 'dark'。" },
  { key: "3", header: "键盘无障碍", content: "标题支持 ↑ / ↓ / Home / End 快速移动焦点。" },
]

export function AccordionCollapseDemo() {
  return <GlassCollapse items={items} accordion defaultActiveKeys={["1"]} />
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassCollapse items={coreItems} accordion defaultActiveKeys={['1']} />
        </div>
      </DemoCase>

      <DemoCase
        title="面板右侧扩展区与单项禁用（extra & item.disabled）"
        description="通过 extra 在标题右侧放置状态标签或独立操作按钮；disabled 面板自动置灰并被 ↑ / ↓ 键盘导航跳过。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassCollapse, GlassTag, type GlassCollapseItem } from "@glassmorphic-ui/react"

const items: GlassCollapseItem[] = [
  {
    key: "1",
    header: "设计 Token 同步流水线",
    extra: <GlassButton size="sm" variant="ghost" onClick={() => console.log("sync")}>同步</GlassButton>,
    content: "点击右侧 extra 按钮不会误触面板展开与收起。",
  },
  {
    key: "2",
    header: "历史兼容层（禁用）",
    disabled: true,
    extra: <GlassTag size="sm" tone="neutral">只读禁用</GlassTag>,
    content: "不可展开。",
  },
]

export function ExtraDisabledCollapseDemo() {
  return <GlassCollapse items={items} defaultActiveKeys={["1"]} />
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassCollapse items={extraItems} defaultActiveKeys={['ex-1']} />
        </div>
      </DemoCase>

      <DemoCase
        title="无框模式与三档尺寸（bordered={false} & size: sm / md / lg）"
        description="关闭 bordered 可去掉外框直接嵌入页面背景；size 支持 sm、md、lg 三档内边距与字号密度。"
        backdrop={backdrop}
        code={`import { GlassCollapse, type GlassCollapseItem } from "@glassmorphic-ui/react"

const items: GlassCollapseItem[] = [
  { key: "1", header: "基础材质层", content: "推荐 thin / regular 用于卡片与浮层背景。" },
  { key: "2", header: "正文保护层", content: "推荐 thick / solid 用于长文本与密集数据表格。" },
]

export function BorderlessSizeCollapseDemo() {
  return <GlassCollapse items={items} bordered={false} size="sm" defaultActiveKeys={["1"]} />
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch checked={bordered} onCheckedChange={setBordered} label="bordered 外框" />
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <GlassButton
                key={sz}
                size="sm"
                variant={collapseSize === sz ? 'filled' : 'ghost'}
                onClick={() => setCollapseSize(sz)}
              >
                size="{sz}"
              </GlassButton>
            ))}
          </div>
          <GlassCollapse
            items={coreItems.slice(0, 2)}
            bordered={bordered}
            size={collapseSize}
            defaultActiveKeys={['1']}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="幽灵无框风（ghost）、右侧箭头（expandIconPosition='end'）与自定义展开图标"
        description="开启 ghost 呈现透明无底色极简风，支持右侧箭头、自定义 expandIcon 以及面板前置图标 item.icon。"
        backdrop={backdrop}
        code={`import { GlassCollapse } from "@glassmorphic-ui/react"

export function GhostCollapseDemo() {
  return (
    <GlassCollapse
      ghost
      expandIconPosition="end"
      expandIcon={(open) => (open ? "−" : "+")}
      defaultActiveKeys={["faq1"]}
      items={[
        { key: "faq1", icon: "◈", header: "是否支持独立 CSS 使用？", content: "支持。直接引入 @glassmorphic-ui/react/styles.css，不强依赖 Tailwind CSS。" },
        { key: "faq2", icon: "♿", header: "如何适配低透明度偏好？", content: "自动响应系统 prefers-reduced-transparency，也可由 GlassProvider 手动切换。" },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassCollapse
            ghost
            expandIconPosition="end"
            expandIcon={(open) => (open ? '−' : '+')}
            defaultActiveKeys={['faq1']}
            items={[
              { key: 'faq1', icon: '◈', header: '是否支持独立 CSS 使用？', content: '支持。直接引入 @glassmorphic-ui/react/styles.css，不强依赖 Tailwind CSS。' },
              { key: 'faq2', icon: '♿', header: '如何适配低透明度偏好？', content: '自动响应系统 prefers-reduced-transparency，也可由 GlassProvider 手动切换。' },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function CommandPaletteDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [groupOpen, setGroupOpen] = useState(false)
  const [shortcutOpen, setShortcutOpen] = useState(false)
  const [callbackOpen, setCallbackOpen] = useState(false)
  const [customOpen, setCustomOpen] = useState(false)
  const [history, setHistory] = useState<string[]>([])

  const keywordItems: GlassCommandItem[] = [
    {
      key: 'toggle-theme',
      group: '外观设置',
      label: '切换深浅主题',
      description: '在 Light 与 Dark 玻璃主题之间快速切换',
      keywords: ['theme', 'dark', 'light', 'zhuti', '主题'],
      icon: '◐',
    },
    {
      key: 'reduce-alpha',
      group: '外观设置',
      label: '切换降低透明度模式',
      description: '高对比实色降级，验证无模糊下的文本清晰度',
      keywords: ['transparency', 'a11y', 'contrast', '降透明'],
      icon: '◩',
    },
    {
      key: 'goto-tokens',
      group: '导航跳转',
      label: '前往 Design Tokens 规范',
      description: '查阅语义色彩、圆角、阴影与模糊半径变量表',
      keywords: ['tokens', 'css', 'variables', '设计变量'],
      icon: '✦',
    },
    {
      key: 'goto-table',
      group: '导航跳转',
      label: '前往 GlassTable 文档',
      description: '查看排序、行选择与服务端受控分页示例',
      keywords: ['table', 'grid', 'data', '表格'],
      icon: '▤',
    },
  ]

  const shortcutItems: GlassCommandItem[] = [
    { key: 'new-file', group: '常用操作', label: '新建组件规范', description: '从内置模板初始化组件文档', icon: '＋', shortcut: '⌘N' },
    { key: 'export-css', group: '常用操作', label: '导出主题 CSS', description: '复制当前主题 Token 变量代码', icon: '⇣', shortcut: '⇧E' },
    { key: 'open-playground', group: '页面跳转', label: '打开交互演练场', description: '实时调试不同材质与背景组合', icon: '◈', shortcut: 'G P' },
    { key: 'publish-npm', group: '受限操作', label: '发布到 npm（只读禁用）', description: '当前演示环境已禁用生产发布命令', icon: '⊘', shortcut: '⌘⇧P', disabled: true },
  ]

  const callbackItems: GlassCommandItem[] = [
    {
      key: 'run-typecheck',
      group: '工程任务',
      label: '运行 TypeScript 类型检查',
      description: '单项 onSelect + 统一 onSelect 同时触发',
      icon: '✓',
      onSelect: () => toast.show({ title: '单项回调：开始执行 pnpm typecheck', tone: 'info' }),
    },
    {
      key: 'run-tests',
      group: '工程任务',
      label: '运行 Vitest 单元测试',
      description: '验证组件渲染、键盘模型与无障碍属性',
      icon: '⚡',
      onSelect: () => toast.show({ title: '单项回调：开始执行 pnpm test', tone: 'success' }),
    },
    {
      key: 'clear-cache',
      group: '工程任务',
      label: '清理本地构建缓存',
      description: '仅触发面板统一 onSelect 回调',
      icon: '⌫',
    },
  ]

  const customItems: GlassCommandItem[] = [
    { key: 'c1', group: '快捷入口', label: '查看无障碍检查清单', keywords: ['a11y', 'wcag'], icon: '◎' },
    { key: 'c2', group: '快捷入口', label: '下载 Figma 组件规范', keywords: ['figma', 'design'], icon: '◇' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="分组模糊检索与别名匹配（group & keywords）"
        description="按 group 自动归类命令；输入英文或拼音别名（如 theme、dark、tokens、a11y）也能命中中文命令。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCommandPalette, type GlassCommandItem } from "@glassmorphic-ui/react"

const items: GlassCommandItem[] = [
  {
    key: "toggle-theme",
    group: "外观设置",
    label: "切换深浅主题",
    description: "在 Light 与 Dark 之间切换",
    keywords: ["theme", "dark", "light", "zhuti"],
    icon: "◐",
  },
  {
    key: "goto-tokens",
    group: "导航跳转",
    label: "前往 Design Tokens 规范",
    keywords: ["tokens", "css", "variables"],
    icon: "✦",
  },
]

export function GroupedCommandPaletteDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>打开分组命令面板</GlassButton>
      <GlassCommandPalette
        isOpen={open}
        onOpenChange={setOpen}
        items={items}
        hotkey={false}
        onSelect={(item) => console.log("selected:", item.key)}
      />
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled" onClick={() => setGroupOpen(true)}>
            打开分组检索面板
          </GlassButton>
          <GlassTag tone="accent">试试输入 “theme” 或 “tokens”</GlassTag>
          <GlassCommandPalette
            isOpen={groupOpen}
            onOpenChange={setGroupOpen}
            items={keywordItems}
            hotkey={false}
            onSelect={(item) => toast.show({ title: `已执行：${item.label}`, tone: 'success' })}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="快捷键标签、图标与禁用命令项（icon / shortcut / disabled）"
        description="支持 icon 前缀、shortcut 键盘提示徽章，以及 disabled 不可用命令（方向键导航自动跳过禁用项）。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCommandPalette, type GlassCommandItem } from "@glassmorphic-ui/react"

const items: GlassCommandItem[] = [
  { key: "new-file", group: "常用操作", label: "新建组件规范", icon: "＋", shortcut: "⌘N" },
  { key: "export-css", group: "常用操作", label: "导出主题 CSS", icon: "⇣", shortcut: "⇧E" },
  { key: "publish-npm", group: "受限操作", label: "发布到 npm（只读）", icon: "⊘", shortcut: "⌘⇧P", disabled: true },
]

export function ShortcutCommandPaletteDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="tinted" onClick={() => setOpen(true)}>打开快捷键命令面板</GlassButton>
      <GlassCommandPalette isOpen={open} onOpenChange={setOpen} items={items} hotkey={false} />
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="tinted" onClick={() => setShortcutOpen(true)}>
            查看快捷键与禁用项
          </GlassButton>
          <GlassText variant="caption" tone="muted">
            按 ↑ / ↓ 键移动高亮，将自动跳过底部禁用命令
          </GlassText>
          <GlassCommandPalette
            isOpen={shortcutOpen}
            onOpenChange={setShortcutOpen}
            items={shortcutItems}
            hotkey={false}
            onSelect={(item) => toast.show({ title: `触发快捷键命令：${item.label}（${item.shortcut ?? ''}）`, tone: 'info' })}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="统一回调与单项回调联动（onSelect & item.onSelect）"
        description="执行命令时会先关闭面板，再依次调用 item.onSelect 与面板级 onSelect(item)，方便统一打点或记录历史。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCommandPalette, type GlassCommandItem } from "@glassmorphic-ui/react"

export function CallbackCommandPaletteDemo() {
  const [open, setOpen] = useState(false)
  const [history, setHistory] = useState<string[]>([])

  const items: GlassCommandItem[] = [
    { key: "typecheck", label: "运行类型检查", onSelect: () => console.log("item callback") },
    { key: "test", label: "运行单元测试" },
  ]

  return (
    <>
      <GlassButton onClick={() => setOpen(true)}>打开并记录执行历史</GlassButton>
      <GlassCommandPalette
        isOpen={open}
        onOpenChange={setOpen}
        items={items}
        hotkey={false}
        onSelect={(item) => setHistory((prev) => [item.label, ...prev].slice(0, 5))}
      />
    </>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton variant="filled" onClick={() => setCallbackOpen(true)}>
              执行命令并记录历史
            </GlassButton>
            {history.length > 0 && (
              <GlassButton size="sm" variant="ghost" onClick={() => setHistory([])}>
                清空记录
              </GlassButton>
            )}
          </div>
          <div className="demo-row">
            {history.length === 0 ? (
              <GlassText variant="caption" tone="muted">尚未执行命令，打开面板选择任意项观察双重回调联动。</GlassText>
            ) : (
              history.map((entry, idx) => (
                <GlassTag key={`${entry}-${idx}`} size="sm" tone={idx === 0 ? 'accent' : 'neutral'}>
                  {entry}
                </GlassTag>
              ))
            )}
          </div>
          <GlassCommandPalette
            isOpen={callbackOpen}
            onOpenChange={setCallbackOpen}
            items={callbackItems}
            hotkey={false}
            onSelect={(item) => {
              setHistory((prev) => [`${item.label} (${item.key})`, ...prev].slice(0, 4))
            }}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="自定义占位符、空状态与关闭全局热键（placeholder / emptyText / hotkey={false}）"
        description="同页存在多个命令面板或已挂载全站 ⌘K 时，设置 hotkey={false} 避免快捷键冲突，并可定制 placeholder、emptyText 与 ariaLabel。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCommandPalette, type GlassCommandItem } from "@glassmorphic-ui/react"

const items: GlassCommandItem[] = [
  { key: "a11y", group: "快捷入口", label: "查看无障碍检查清单", keywords: ["a11y"] },
  { key: "figma", group: "快捷入口", label: "下载 Figma 组件规范", keywords: ["figma"] },
]

export function CustomEmptyCommandPaletteDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="ghost" onClick={() => setOpen(true)}>打开自定义命令面板</GlassButton>
      <GlassCommandPalette
        isOpen={open}
        onOpenChange={setOpen}
        items={items}
        hotkey={false}
        ariaLabel="设计资源快捷检索"
        placeholder="输入 a11y 或 figma，或随意输入查看空状态…"
        emptyText={<span>未命中设计资源，试试搜索 “a11y” 或 “figma”。</span>}
      />
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="ghost" onClick={() => setCustomOpen(true)}>
            打开自定义面板（hotkey=false）
          </GlassButton>
          <GlassTag tone="neutral">全站顶栏仍保留全局 ⌘K / Ctrl+K</GlassTag>
          <GlassCommandPalette
            isOpen={customOpen}
            onOpenChange={setCustomOpen}
            items={customItems}
            hotkey={false}
            ariaLabel="设计资源快捷检索"
            placeholder="输入 a11y 或 figma，或随意输入查看自定义空态…"
            emptyText={
              <div style={{ display: 'grid', gap: 4 }}>
                <strong>未命中任何设计资源</strong>
                <span style={{ fontSize: 12, opacity: 0.72 }}>试试输入 “a11y” 或 “figma”，或按 ESC 退出。</span>
              </div>
            }
            onSelect={(item) => toast.show({ title: `打开资源：${item.label}`, tone: 'info' })}
          />
        </div>
      </DemoCase>
    </div>
  )
}
