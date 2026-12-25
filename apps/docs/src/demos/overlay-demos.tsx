'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassDescriptions,
  GlassInput,
  GlassModal,
  GlassSelect,
  GlassSheet,
  GlassSwitch,
  GlassTag,
  GlassTextarea,
  GlassTooltip,
  GlassTour,
  useGlassToast,
  type GlassTourStep,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function TooltipDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [escapeCount, setEscapeCount] = useState(0)
  const [lastTool, setLastTool] = useState('尚未操作')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="四方位弹出对比（placement）"
        description="通过 placement 指定 top、bottom、left、right 四个方向的提示气泡，悬停与键盘聚焦均可触发。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTooltip } from "@glassmorphic-ui/react"

export function TooltipPlacementDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", padding: "20px 0" }}>
      <GlassTooltip content="上方提示（默认 placement='top'）" placement="top">
        <GlassButton>上方 (top)</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="下方提示（placement='bottom'）" placement="bottom">
        <GlassButton variant="ghost">下方 (bottom)</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="左侧提示（placement='left'）" placement="left">
        <GlassButton variant="ghost">左侧 (left)</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="右侧提示（placement='right'）" placement="right">
        <GlassButton variant="ghost">右侧 (right)</GlassButton>
      </GlassTooltip>
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ padding: '20px 0' }}>
          <GlassTooltip content="上方提示（默认 placement='top'）" placement="top">
            <GlassButton>上方 (top)</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="下方提示（placement='bottom'）" placement="bottom">
            <GlassButton variant="ghost">下方 (bottom)</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="左侧提示（placement='left'）" placement="left">
            <GlassButton variant="ghost">左侧 (left)</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="右侧提示（placement='right'）" placement="right">
            <GlassButton variant="ghost">右侧 (right)</GlassButton>
          </GlassTooltip>
        </div>
      </DemoCase>

      <DemoCase
        title="富文本与快捷键提示内容（content 传 JSX）"
        description="content 接收任意 ReactNode，可内嵌标题、说明与 <kbd> 快捷键徽标，并支持 className 扩展样式。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTooltip } from "@glassmorphic-ui/react"

export function RichTooltipDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", padding: "24px 0" }}>
      <GlassTooltip
        placement="top"
        content={
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span>打开命令面板</span>
            <kbd>⌘K</kbd>
          </span>
        }
      >
        <GlassButton variant="filled">全局搜索</GlassButton>
      </GlassTooltip>
      <GlassTooltip
        placement="bottom"
        content={
          <span style={{ display: "grid", gap: 2 }}>
            <strong>自动保存已开启</strong>
            <span>每 30 秒同步草稿 · 快捷键 <kbd>⌘S</kbd></span>
          </span>
        }
      >
        <GlassButton variant="ghost">保存状态</GlassButton>
      </GlassTooltip>
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ padding: '24px 0' }}>
          <GlassTooltip
            placement="top"
            content={
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span>打开命令面板</span>
                <kbd style={{ padding: '1px 5px', borderRadius: 4, border: '1px solid currentColor', fontSize: 11 }}>⌘K</kbd>
              </span>
            }
          >
            <GlassButton variant="filled">全局搜索</GlassButton>
          </GlassTooltip>
          <GlassTooltip
            placement="bottom"
            content={
              <span style={{ display: 'grid', gap: 2, textAlign: 'left' }}>
                <strong>自动保存已开启</strong>
                <span>每 30 秒同步草稿 · 快捷键 ⌘S</span>
              </span>
            }
          >
            <GlassButton variant="ghost">保存状态</GlassButton>
          </GlassTooltip>
          <GlassTooltip
            placement="right"
            content={
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span>切换主题</span>
                <kbd style={{ padding: '1px 5px', borderRadius: 4, border: '1px solid currentColor', fontSize: 11 }}>⇧⌘L</kbd>
              </span>
            }
          >
            <GlassButton variant="ghost">外观偏好</GlassButton>
          </GlassTooltip>
        </div>
      </DemoCase>

      <DemoCase
        title="键盘聚焦触发与 Escape 关闭（WCAG 1.4.13）"
        description="自动合并触发器的 aria-describedby，聚焦后按 Escape 可立即隐藏提示而不丢失焦点。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTooltip } from "@glassmorphic-ui/react"

export function KeyboardTooltipDemo() {
  return (
    <GlassTooltip content="使用 Tab 聚焦显示，按 Escape 立即隐藏提示" placement="top">
      <GlassButton aria-describedby="custom-hint">Tab 聚焦我并按 Esc</GlassButton>
    </GlassTooltip>
  )
}`}
      >
        <div className="demo-stack" style={{ padding: '16px 0 4px' }}>
          <div className="demo-row">
            <GlassTooltip content="已聚焦触发器：现在按 Escape 可立即隐藏提示气泡" placement="top">
              <GlassButton
                variant="filled"
                onKeyDown={(event) => {
                  if (event.key === 'Escape') {
                    setEscapeCount((n) => n + 1)
                  }
                }}
              >
                按 Tab 聚焦并试按 Escape
              </GlassButton>
            </GlassTooltip>
            <GlassTag tone={escapeCount > 0 ? 'success' : 'neutral'}>
              已触发 Escape 关闭：{escapeCount} 次
            </GlassTag>
          </div>
          <div className="demo-menu-aside">
            <strong>无障碍行为说明</strong>
            <span>
              移开焦点（<kbd>Tab</kbd>）或重新悬停后会恢复提示显示；原有 <code>onKeyDown</code> 与 <code>aria-describedby</code> 均会被完整保留。
            </span>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="图标按钮与状态标签组合实战"
        description="工具栏中为仅图标按钮补充语义化悬停提示，同时也可包裹带 tabIndex 的 GlassTag 展示状态详情。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTag, GlassTooltip } from "@glassmorphic-ui/react"

export function ToolbarTooltipDemo() {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
      <GlassTooltip content="复制代码片段" placement="top">
        <GlassButton size="sm" variant="ghost" aria-label="复制代码片段">⧉</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="刷新实时数据" placement="top">
        <GlassButton size="sm" variant="ghost" aria-label="刷新实时数据">↻</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="删除当前草稿" placement="top">
        <GlassButton size="sm" variant="ghost" danger aria-label="删除当前草稿">✕</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="最近一次健康检查通过于 2 分钟前" placement="bottom">
        <GlassTag tone="success" tabIndex={0}>服务正常</GlassTag>
      </GlassTooltip>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ padding: '16px 0 4px' }}>
          <div className="demo-row">
            <GlassTooltip content="复制代码片段" placement="top">
              <GlassButton
                size="sm"
                variant="ghost"
                aria-label="复制代码片段"
                onClick={() => { setLastTool('复制代码片段'); toast.show({ title: '已复制代码片段' }) }}
              >
                ⧉
              </GlassButton>
            </GlassTooltip>
            <GlassTooltip content="刷新实时数据" placement="top">
              <GlassButton
                size="sm"
                variant="ghost"
                aria-label="刷新实时数据"
                onClick={() => { setLastTool('刷新实时数据'); toast.show({ title: '数据已刷新', tone: 'info' }) }}
              >
                ↻
              </GlassButton>
            </GlassTooltip>
            <GlassTooltip content="下载构建报告" placement="top">
              <GlassButton
                size="sm"
                variant="ghost"
                aria-label="下载构建报告"
                onClick={() => { setLastTool('下载构建报告'); toast.show({ title: '开始下载报告', tone: 'success' }) }}
              >
                ⇩
              </GlassButton>
            </GlassTooltip>
            <GlassTooltip content="删除当前草稿" placement="top">
              <GlassButton
                size="sm"
                variant="ghost"
                danger
                aria-label="删除当前草稿"
                onClick={() => { setLastTool('删除当前草稿'); toast.show({ title: '草稿已删除', tone: 'danger' }) }}
              >
                ✕
              </GlassButton>
            </GlassTooltip>
            <GlassTooltip content="最近一次健康检查通过于 2 分钟前，延迟 24ms" placement="bottom">
              <GlassTag tone="success" tabIndex={0}>服务正常</GlassTag>
            </GlassTooltip>
          </div>
          <GlassTag size="sm" tone="neutral">最近工具栏操作：{lastTool}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="悬停延迟（delay）、隐藏箭头（arrow={false}）、自定义宽度与禁用（disabled）"
        description="delay 防止鼠标快速划过工具栏时误闪提示（键盘聚焦仍即时弹出）；maxWidth 支持长段落说明。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTooltip } from "@glassmorphic-ui/react"

export function TooltipOptionsDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <GlassTooltip content="悬停 300ms 后弹出，避免划过误触" delay={300}>
        <GlassButton size="sm">延迟 300ms</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="无小箭头极简提示（arrow={false}）" arrow={false}>
        <GlassButton size="sm">无箭头</GlassButton>
      </GlassTooltip>
      <GlassTooltip
        maxWidth={320}
        content="通过 maxWidth=320 承载多行详细规则说明，在复杂背景下依然维持高对比度阅读。"
      >
        <GlassButton size="sm" variant="filled">宽气泡说明</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="不会显示" disabled>
        <GlassButton size="sm" variant="ghost">已禁用提示</GlassButton>
      </GlassTooltip>
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 12 }}>
          <GlassTooltip content="悬停 300ms 后弹出，避免划过误触" delay={300}>
            <GlassButton size="sm">延迟 300ms</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="无小箭头极简提示（arrow={false}）" arrow={false}>
            <GlassButton size="sm">无箭头</GlassButton>
          </GlassTooltip>
          <GlassTooltip
            maxWidth={320}
            content="通过 maxWidth=320 承载多行详细规则说明，在复杂背景下依然维持高对比度阅读。"
          >
            <GlassButton size="sm" variant="filled">宽气泡说明</GlassButton>
          </GlassTooltip>
          <GlassTooltip content="不会显示" disabled>
            <GlassButton size="sm" variant="ghost">已禁用提示</GlassButton>
          </GlassTooltip>
        </div>
      </DemoCase>
    </div>
  )
}

export function ModalDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [basicOpen, setBasicOpen] = useState(false)
  const [sizeModal, setSizeModal] = useState<'sm' | 'md' | 'lg' | null>(null)
  const [dangerOpen, setDangerOpen] = useState(false)
  const [asyncOpen, setAsyncOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [scrollOpen, setScrollOpen] = useState(false)

  const [releaseName, setReleaseName] = useState('v0.5.0-rc.1')
  const [releaseChannel, setReleaseChannel] = useState('beta')
  const [notifyTeam, setNotifyTeam] = useState(true)

  const handleAsyncSubmit = () => {
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setAsyncOpen(false)
      toast.show({ title: '异步构建任务已提交', tone: 'success' })
    }, 900)
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础受控模态框（isOpen / onOpenChange / title / closeLabel）"
        description="Portal 挂载到 body 并同步主题与降低透明度状态，具备焦点陷阱、滚动锁定、Escape 与遮罩关闭后焦点恢复。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassModal } from "@glassmorphic-ui/react"

export function BasicModalDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>打开 Modal</GlassButton>
      <GlassModal
        isOpen={open}
        onOpenChange={setOpen}
        title="确认发布更新"
        closeLabel="关闭发布确认对话框"
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
            <GlassButton variant="filled" onClick={() => setOpen(false)}>确认发布</GlassButton>
          </>
        }
      >
        <p>高可读性厚玻璃阅读衬底确保正文在复杂背景上依然清晰，支持 Tab 焦点循环与 Escape 关闭。</p>
      </GlassModal>
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled" onClick={() => setBasicOpen(true)}>打开基础 Modal</GlassButton>
          <GlassTag tone={basicOpen ? 'accent' : 'neutral'}>isOpen: {String(basicOpen)}</GlassTag>
          <GlassModal
            isOpen={basicOpen}
            onOpenChange={setBasicOpen}
            title="确认发布更新"
            closeLabel="关闭发布确认对话框"
            footer={
              <>
                <GlassButton variant="ghost" onClick={() => setBasicOpen(false)}>取消</GlassButton>
                <GlassButton
                  variant="filled"
                  onClick={() => {
                    setBasicOpen(false)
                    toast.show({ title: '已确认发布更新', tone: 'success' })
                  }}
                >
                  确认发布
                </GlassButton>
              </>
            }
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>
              高可读性厚玻璃阅读衬底确保正文在复杂背景上依然清晰。打开后焦点自动落入对话框内，按 Escape 或点击遮罩关闭时焦点自动还原到触发按钮。
            </p>
          </GlassModal>
        </div>
      </DemoCase>

      <DemoCase
        title="三档宽度尺寸对比（sm / md / lg）"
        description="按信息密度选择 sm (紧凑确认)、md (标准表单，默认) 或 lg (宽屏预览/对比) 宽度。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassModal } from "@glassmorphic-ui/react"

export function ModalSizeDemo() {
  const [size, setSize] = useState<"sm" | "md" | "lg" | null>(null)
  return (
    <>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setSize("sm")}>SM</GlassButton>
        <GlassButton size="sm" onClick={() => setSize("md")}>MD</GlassButton>
        <GlassButton size="sm" onClick={() => setSize("lg")}>LG</GlassButton>
      </div>
      <GlassModal
        isOpen={Boolean(size)}
        onOpenChange={(next) => !next && setSize(null)}
        size={size ?? "md"}
        title={\`\${(size ?? "md").toUpperCase()} 尺寸对话框\`}
        footer={<GlassButton variant="filled" onClick={() => setSize(null)}>关闭</GlassButton>}
      >
        <p>适配不同表单字段或预览内容密度。</p>
      </GlassModal>
    </>
  )
}`}
      >
        <div className="demo-row">
          {([
            ['sm', 'SM 紧凑确认'],
            ['md', 'MD 标准表单'],
            ['lg', 'LG 宽幅预览'],
          ] as const).map(([sz, label]) => (
            <GlassButton key={sz} size="sm" variant={sz === 'md' ? 'filled' : 'ghost'} onClick={() => setSizeModal(sz)}>
              打开 {label}
            </GlassButton>
          ))}
          <GlassModal
            isOpen={Boolean(sizeModal)}
            onOpenChange={(next) => { if (!next) setSizeModal(null) }}
            size={sizeModal ?? 'md'}
            title={`${(sizeModal ?? 'md').toUpperCase()} 尺寸对话框`}
            footer={<GlassButton variant="filled" onClick={() => setSizeModal(null)}>关闭预览</GlassButton>}
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>
              当前使用 <code>size=&quot;{sizeModal}&quot;</code>。小尺寸适合二次确认提示，中尺寸适合常规表单，大尺寸适合多列配置或长文本预览。
            </p>
          </GlassModal>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义页脚（危险操作确认与异步 loading 提交）"
        description="通过 footer 自由编排危险确认按钮或异步提交状态，避免重复点击并提供明确反馈。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassModal } from "@glassmorphic-ui/react"

export function ModalFooterDemo() {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setOpen(false)
    }, 900)
  }

  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>异步提交对话框</GlassButton>
      <GlassModal
        isOpen={open}
        onOpenChange={(next) => !loading && setOpen(next)}
        title="提交生产构建"
        footer={
          <>
            <GlassButton variant="ghost" disabled={loading} onClick={() => setOpen(false)}>取消</GlassButton>
            <GlassButton variant="filled" loading={loading} onClick={submit}>
              {loading ? "提交中..." : "确认提交"}
            </GlassButton>
          </>
        }
      >
        <p>提交期间主按钮展示加载态并禁用重复触发，请求完成后自动关闭对话框。</p>
      </GlassModal>
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton size="sm" danger onClick={() => setDangerOpen(true)}>危险删除确认</GlassButton>
          <GlassButton size="sm" variant="filled" onClick={() => setAsyncOpen(true)}>异步 loading 提交</GlassButton>

          <GlassModal
            isOpen={dangerOpen}
            onOpenChange={setDangerOpen}
            size="sm"
            title="永久删除项目？"
            footer={
              <>
                <GlassButton variant="ghost" onClick={() => setDangerOpen(false)}>保留项目</GlassButton>
                <GlassButton
                  variant="filled"
                  danger
                  onClick={() => {
                    setDangerOpen(false)
                    toast.show({ title: '已永久删除项目', tone: 'danger' })
                  }}
                >
                  确认删除
                </GlassButton>
              </>
            }
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>
              该操作将清除项目下的全部设计 Token 配置与构建历史，且无法撤销。
            </p>
          </GlassModal>

          <GlassModal
            isOpen={asyncOpen}
            onOpenChange={(next) => { if (!submitting) setAsyncOpen(next) }}
            size="sm"
            title="提交生产构建"
            footer={
              <>
                <GlassButton variant="ghost" disabled={submitting} onClick={() => setAsyncOpen(false)}>取消</GlassButton>
                <GlassButton variant="filled" loading={submitting} onClick={handleAsyncSubmit}>
                  {submitting ? '提交中...' : '确认提交'}
                </GlassButton>
              </>
            }
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>
              点击确认后模拟 900ms 网络请求，期间按钮进入 loading 状态并锁定关闭操作。
            </p>
          </GlassModal>
        </div>
      </DemoCase>

      <DemoCase
        title="内嵌表单交互与长内容滚动"
        description="支持在 Modal 内嵌入表单控件完成编辑，或在长文场景下保持标题栏与页脚固定、正文区域内部滚动。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput, GlassModal, GlassSelect, GlassSwitch } from "@glassmorphic-ui/react"

export function ModalFormDemo() {
  const [open, setOpen] = useState(false)
  const [version, setVersion] = useState("v0.5.0-rc.1")
  const [channel, setChannel] = useState("beta")
  const [notify, setNotify] = useState(true)

  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>新建发布版本</GlassButton>
      <GlassModal
        isOpen={open}
        onOpenChange={setOpen}
        title="新建发布版本"
        size="md"
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
            <GlassButton variant="filled" onClick={() => setOpen(false)}>创建版本</GlassButton>
          </>
        }
      >
        <div style={{ display: "grid", gap: 14 }}>
          <GlassInput label="版本号" value={version} onChange={(e) => setVersion(e.target.value)} />
          <GlassSelect
            label="发布渠道"
            value={channel}
            onChange={setChannel}
            options={[
              { value: "alpha", label: "Alpha 内测" },
              { value: "beta", label: "Beta 公测" },
              { value: "stable", label: "Stable 正式" },
            ]}
          />
          <GlassSwitch checked={notify} onCheckedChange={setNotify} label="发布后自动通知订阅成员" />
        </div>
      </GlassModal>
    </>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant="filled" onClick={() => setFormOpen(true)}>打开表单 Modal</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setScrollOpen(true)}>打开长内容滚动 Modal</GlassButton>
          </div>
          <div className="demo-row">
            <GlassTag tone="accent">版本：{releaseName}</GlassTag>
            <GlassTag tone="neutral">渠道：{releaseChannel}</GlassTag>
            <GlassTag tone={notifyTeam ? 'success' : 'neutral'}>{notifyTeam ? '通知团队：开' : '通知团队：关'}</GlassTag>
          </div>

          <GlassModal
            isOpen={formOpen}
            onOpenChange={setFormOpen}
            title="新建发布版本"
            size="md"
            footer={
              <>
                <GlassButton variant="ghost" onClick={() => setFormOpen(false)}>取消</GlassButton>
                <GlassButton
                  variant="filled"
                  onClick={() => {
                    setFormOpen(false)
                    toast.show({ title: `已保存版本 ${releaseName} (${releaseChannel})`, tone: 'success' })
                  }}
                >
                  保存配置
                </GlassButton>
              </>
            }
          >
            <div style={{ display: 'grid', gap: 14 }}>
              <GlassInput
                label="版本号"
                value={releaseName}
                onChange={(event) => setReleaseName(event.target.value)}
                hint="遵循 SemVer 语义化版本规范。"
              />
              <GlassSelect
                label="发布渠道"
                value={releaseChannel}
                onChange={setReleaseChannel}
                options={[
                  { value: 'alpha', label: 'Alpha 内测' },
                  { value: 'beta', label: 'Beta 公测' },
                  { value: 'stable', label: 'Stable 正式版' },
                ]}
              />
              <GlassSwitch checked={notifyTeam} onCheckedChange={setNotifyTeam} label="发布完成后同步通知团队频道" />
            </div>
          </GlassModal>

          <GlassModal
            isOpen={scrollOpen}
            onOpenChange={setScrollOpen}
            title="组件库升级说明与兼容性条款"
            size="lg"
            footer={
              <>
                <GlassButton variant="ghost" onClick={() => setScrollOpen(false)}>稍后阅读</GlassButton>
                <GlassButton variant="filled" onClick={() => setScrollOpen(false)}>我已了解</GlassButton>
              </>
            }
          >
            <div style={{ display: 'grid', gap: 12, maxHeight: 300, overflowY: 'auto', paddingRight: 6 }}>
              {Array.from({ length: 8 }, (_, index) => (
                <p key={index} style={{ margin: 0, lineHeight: 1.68 }}>
                  <strong>第 {index + 1} 条规范：</strong>
                  在复杂背景上承载大段阅读文本时，厚玻璃表面（<code>thick</code>）与实色降级（<code>reduceTransparency</code>）共同保证对比度不低于 WCAG AA 基线，同时打开对话框期间页面背景自动锁定滚动。
                </p>
              ))}
            </div>
          </GlassModal>
        </div>
      </DemoCase>

      <DemoCase
        title="快捷异步确认（onOk）与防误关（maskClosable={false} / centered={false}）"
        description="传入 onOk 即可自动生成标准确认/取消底栏，返回 Promise 自动进入 loading；设 maskClosable={false} 防止误点遮罩丢失表单。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassModal } from "@glassmorphic-ui/react"

export function QuickConfirmModalDemo() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <GlassButton variant="filled" danger onClick={() => setOpen(true)}>
        打开防误关异步确认弹窗
      </GlassButton>
      <GlassModal
        isOpen={open}
        onOpenChange={setOpen}
        title="确认重置所有工作区 Token？"
        okText="确认重置"
        cancelText="再想想"
        okDanger
        maskClosable={false}
        centered={false}
        onOk={() => new Promise((resolve) => setTimeout(resolve, 600))}
      >
        点击外部遮罩不会关闭此弹窗；点击「确认重置」后按钮自动进入异步加载态并在完成后关闭。
      </GlassModal>
    </>
  )
}`}
      >
        <QuickConfirmModalPreview />
      </DemoCase>
    </div>
  )
}

function QuickConfirmModalPreview() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="filled" danger onClick={() => setOpen(true)}>
        打开防误关异步确认弹窗
      </GlassButton>
      <GlassModal
        isOpen={open}
        onOpenChange={setOpen}
        title="确认重置所有工作区 Token？"
        okText="确认重置"
        cancelText="再想想"
        okDanger
        maskClosable={false}
        centered={false}
        onOk={() => new Promise<void>((resolve) => window.setTimeout(resolve, 600))}
      >
        点击外部遮罩不会关闭此弹窗；点击「确认重置」后按钮自动进入异步加载态并在完成后关闭。
      </GlassModal>
    </>
  )
}

export function SheetDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [side, setSide] = useState<'right' | 'left' | 'top' | 'bottom' | null>(null)
  const [sheetSize, setSheetSize] = useState<'sm' | 'md' | 'lg' | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)

  const [projectName, setProjectName] = useState('Glassmorphic UI')
  const [projectDesc, setProjectDesc] = useState('高可读性玻璃拟态 React 组件体系。')
  const [enableBlur, setEnableBlur] = useState(true)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="四方向弹出抽屉（side）"
        description="支持 right、left、top、bottom 四个边缘方向弹出，Portal 自动同步主题并锁定页面滚动。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSheet } from "@glassmorphic-ui/react"

export function SheetSidesDemo() {
  const [side, setSide] = useState<"right" | "left" | "top" | "bottom" | null>(null)
  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <GlassButton onClick={() => setSide("right")}>右侧</GlassButton>
        <GlassButton variant="ghost" onClick={() => setSide("left")}>左侧</GlassButton>
        <GlassButton variant="ghost" onClick={() => setSide("top")}>顶部</GlassButton>
        <GlassButton variant="ghost" onClick={() => setSide("bottom")}>底部</GlassButton>
      </div>
      <GlassSheet
        isOpen={Boolean(side)}
        onOpenChange={(next) => !next && setSide(null)}
        side={side ?? "right"}
        title={\`\${side ?? "right"} 方向抽屉\`}
        footer={<GlassButton variant="filled" onClick={() => setSide(null)}>完成</GlassButton>}
      >
        <p>用于不离开当前上下文的导航目录、详情或筛选配置。</p>
      </GlassSheet>
    </>
  )
}`}
      >
        <div className="demo-row">
          {([
            ['right', '右侧 (right)'],
            ['left', '左侧 (left)'],
            ['top', '顶部 (top)'],
            ['bottom', '底部 (bottom)'],
          ] as const).map(([dir, label]) => (
            <GlassButton key={dir} size="sm" variant={dir === 'right' ? 'filled' : 'ghost'} onClick={() => setSide(dir)}>
              {label}
            </GlassButton>
          ))}
          <GlassSheet
            isOpen={Boolean(side)}
            onOpenChange={(next) => { if (!next) setSide(null) }}
            side={side ?? 'right'}
            title={`${side ?? 'right'} 方向抽屉`}
            footer={<GlassButton variant="filled" onClick={() => setSide(null)}>完成</GlassButton>}
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>
              当前 <code>side=&quot;{side}&quot;</code>。左右抽屉适合导航菜单与属性检查器，顶部/底部抽屉适合全局通告或移动端操作面板。
            </p>
          </GlassSheet>
        </div>
      </DemoCase>

      <DemoCase
        title="三档抽屉尺寸对比（size: sm / md / lg）"
        description="通过 size 控制抽屉宽度（或上下弹出时的高度），满足轻量筛选、常规表单与宽屏详情展示。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSheet } from "@glassmorphic-ui/react"

export function SheetSizeDemo() {
  const [size, setSize] = useState<"sm" | "md" | "lg" | null>(null)
  return (
    <>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setSize("sm")}>SM</GlassButton>
        <GlassButton size="sm" onClick={() => setSize("md")}>MD</GlassButton>
        <GlassButton size="sm" onClick={() => setSize("lg")}>LG</GlassButton>
      </div>
      <GlassSheet
        isOpen={Boolean(size)}
        onOpenChange={(next) => !next && setSize(null)}
        side="right"
        size={size ?? "md"}
        title={\`\${(size ?? "md").toUpperCase()} 尺寸抽屉\`}
      >
        <p>根据信息密度选择合适尺寸。</p>
      </GlassSheet>
    </>
  )
}`}
      >
        <div className="demo-row">
          {([
            ['sm', 'SM 轻量面板'],
            ['md', 'MD 标准抽屉'],
            ['lg', 'LG 宽幅详情'],
          ] as const).map(([sz, label]) => (
            <GlassButton key={sz} size="sm" variant={sz === 'md' ? 'filled' : 'ghost'} onClick={() => setSheetSize(sz)}>
              打开 {label}
            </GlassButton>
          ))}
          <GlassSheet
            isOpen={Boolean(sheetSize)}
            onOpenChange={(next) => { if (!next) setSheetSize(null) }}
            side="right"
            size={sheetSize ?? 'md'}
            title={`${(sheetSize ?? 'md').toUpperCase()} 尺寸抽屉`}
            footer={<GlassButton variant="filled" onClick={() => setSheetSize(null)}>关闭</GlassButton>}
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>
              当前为 <code>size=&quot;{sheetSize}&quot;</code>。在窄屏设备下会自动受视口宽度约束，不会产生水平溢出。
            </p>
          </GlassSheet>
        </div>
      </DemoCase>

      <DemoCase
        title="抽屉内表单编辑与页脚确认（footer / closeLabel）"
        description="结合 footer 与自定义 closeLabel 承载配置表单，打开时自动将焦点移入首个交互控件。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput, GlassSheet, GlassSwitch, GlassTextarea } from "@glassmorphic-ui/react"

export function SheetFormDemo() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("Glassmorphic UI")
  const [desc, setDesc] = useState("高可读性玻璃拟态 React 组件体系。")
  const [blur, setBlur] = useState(true)

  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>编辑项目设置</GlassButton>
      <GlassSheet
        isOpen={open}
        onOpenChange={setOpen}
        title="项目设置"
        size="md"
        closeLabel="关闭项目设置抽屉"
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
            <GlassButton variant="filled" onClick={() => setOpen(false)}>保存</GlassButton>
          </>
        }
      >
        <div style={{ display: "grid", gap: 14 }}>
          <GlassInput label="项目名称" value={name} onChange={(e) => setName(e.target.value)} />
          <GlassTextarea label="项目简介" value={desc} onChange={(e) => setDesc(e.target.value)} />
          <GlassSwitch checked={blur} onCheckedChange={setBlur} label="默认启用毛玻璃材质" />
        </div>
      </GlassSheet>
    </>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton variant="filled" onClick={() => setFormOpen(true)}>编辑项目设置</GlassButton>
            <GlassTag tone="accent">名称：{projectName}</GlassTag>
            <GlassTag tone={enableBlur ? 'success' : 'neutral'}>材质：{enableBlur ? '毛玻璃' : '实色降级'}</GlassTag>
          </div>
          <GlassSheet
            isOpen={formOpen}
            onOpenChange={setFormOpen}
            title="项目设置"
            size="md"
            closeLabel="关闭项目设置抽屉"
            footer={
              <>
                <GlassButton variant="ghost" onClick={() => setFormOpen(false)}>取消</GlassButton>
                <GlassButton
                  variant="filled"
                  onClick={() => {
                    setFormOpen(false)
                    toast.show({ title: `已保存项目：${projectName}`, tone: 'success' })
                  }}
                >
                  保存修改
                </GlassButton>
              </>
            }
          >
            <div style={{ display: 'grid', gap: 14 }}>
              <GlassInput
                label="项目名称"
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
                hint="保存后立即同步到舞台标签。"
              />
              <GlassTextarea
                label="项目简介"
                value={projectDesc}
                onChange={(event) => setProjectDesc(event.target.value)}
                rows={3}
              />
              <GlassSwitch checked={enableBlur} onCheckedChange={setEnableBlur} label="默认启用毛玻璃材质" />
            </div>
          </GlassSheet>
        </div>
      </DemoCase>

      <DemoCase
        title="详情预览抽屉（无 footer 纯阅读衬底）"
        description="省略 footer 时隐藏底部操作栏，配合 GlassDescriptions 呈现干净的只读详情检查器。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassDescriptions, GlassSheet, GlassTag } from "@glassmorphic-ui/react"

export function SheetReadonlyDetailDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="ghost" onClick={() => setOpen(true)}>查看部署详情</GlassButton>
      <GlassSheet isOpen={open} onOpenChange={setOpen} title="部署记录 #2048" size="md">
        <GlassDescriptions
          columns={1}
          bordered
          items={[
            { label: "状态", value: <GlassTag size="sm" tone="success">已上线</GlassTag> },
            { label: "构建分支", value: "main (4bbcc9f)" },
            { label: "发布区域", value: "ap-northeast-1 / us-west-2" },
            { label: "耗时", value: "42.3 秒" },
          ]}
        />
      </GlassSheet>
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="ghost" onClick={() => setDetailOpen(true)}>查看部署详情（无 footer）</GlassButton>
          <GlassSheet isOpen={detailOpen} onOpenChange={setDetailOpen} title="部署记录 #2048" size="md">
            <div style={{ display: 'grid', gap: 14 }}>
              <GlassDescriptions
                columns={1}
                bordered
                variant="plain"
                items={[
                  { label: '发布状态', value: <GlassTag size="sm" tone="success">已上线</GlassTag> },
                  { label: '构建分支', value: 'master (4bbcc9f)' },
                  { label: '目标环境', value: 'Production · 静态站点' },
                  { label: '构建耗时', value: '42.3 秒' },
                  { label: '无障碍校验', value: 'WCAG AA 全部通过' },
                ]}
              />
              <p style={{ margin: 0, lineHeight: 1.6, fontSize: 13 }}>
                不传入 <code>footer</code> 时底部空间完全释放给正文内容，适合日志、属性与文档速览。
              </p>
            </div>
          </GlassSheet>
        </div>
      </DemoCase>

      <DemoCase
        title="标题栏快捷操作（extra）与防误关（maskClosable={false}）"
        description="通过 extra 在标题栏右侧放置保存/复位按钮，配合 maskClosable={false} 防止编辑抽屉误点外部关闭。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSheet } from "@glassmorphic-ui/react"

export function SheetExtraDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton onClick={() => setOpen(true)}>打开带 extra 的防误关抽屉</GlassButton>
      <GlassSheet
        isOpen={open}
        onOpenChange={setOpen}
        title="编辑发布计划"
        maskClosable={false}
        extra={<GlassButton size="sm" variant="filled" onClick={() => setOpen(false)}>快速保存</GlassButton>}
      >
        此抽屉关闭了 maskClosable，需要点击标题栏「快速保存」或关闭按钮才会收起。
      </GlassSheet>
    </>
  )
}`}
      >
        <SheetExtraPreview />
      </DemoCase>
    </div>
  )
}

function SheetExtraPreview() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton onClick={() => setOpen(true)}>打开带 extra 的防误关抽屉</GlassButton>
      <GlassSheet
        isOpen={open}
        onOpenChange={setOpen}
        title="编辑发布计划"
        maskClosable={false}
        extra={<GlassButton size="sm" variant="filled" onClick={() => setOpen(false)}>快速保存</GlassButton>}
      >
        此抽屉关闭了 maskClosable，需要点击标题栏「快速保存」或关闭按钮才会收起。
      </GlassSheet>
    </>
  )
}

export function TourDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [basicOpen, setBasicOpen] = useState(false)
  const [basicRunId, setBasicRunId] = useState(0)

  const [ctrlOpen, setCtrlOpen] = useState(false)
  const [ctrlStep, setCtrlStep] = useState(0)

  const [comboOpen, setComboOpen] = useState(false)
  const [comboStep, setComboStep] = useState(0)

  const [richOpen, setRichOpen] = useState(false)
  const [richStep, setRichStep] = useState(0)
  const [tourCompleted, setTourCompleted] = useState(false)

  const basicSteps: GlassTourStep[] = [
    {
      key: 'basic-1',
      title: '认识快捷创建入口',
      description: '不传 current 时，GlassTour 在内部自动管理当前步数，支持上一步、下一步与完成。',
      target: '#tour-basic-create',
    },
    {
      key: 'basic-2',
      title: '查看导出与分享',
      description: '目标元素会自动滚动进入视口并附带高亮轮廓，按 Escape 退出后焦点还原。',
      target: '#tour-basic-export',
    },
  ]

  const controlledSteps: GlassTourStep[] = [
    { key: 'ctrl-1', title: '第 1 步：选择数据源', description: '受控模式通过 current 与 onChange 同步步骤索引。', target: '#tour-ctrl-source' },
    { key: 'ctrl-2', title: '第 2 步：配置材质变量', description: '可从外部按钮直接跳转至任意步骤，适合分段引导。', target: '#tour-ctrl-theme' },
    { key: 'ctrl-3', title: '第 3 步：一键发布上线', description: '完成全部配置后即可触发发布流程。', target: '#tour-ctrl-deploy' },
  ]

  const comboSteps: GlassTourStep[] = [
    {
      key: 'combo-welcome',
      title: '欢迎来到 Glassmorphic 工作台',
      description: '未指定 target 时，引导卡片以居中欢迎卡片呈现，适合开场介绍或全局说明。',
    },
    {
      key: 'combo-search',
      title: '快速检索组件与 Token',
      description: '有 target 的步骤会自动定位在目标元素附近，并随窗口缩放动态重算位置。',
      target: '#tour-combo-search',
    },
    {
      key: 'combo-publish',
      title: '实时预览与发布',
      description: '支持在同一流程中顺畅衔接多个页面区域。',
      target: '#tour-combo-publish',
    },
    {
      key: 'combo-done',
      title: '全部准备就绪',
      description: '末尾步骤同样可以省略 target，居中总结引导结果。',
    },
  ]

  const richSteps: GlassTourStep[] = [
    {
      key: 'rich-1',
      title: '键盘友好且自带主题继承',
      description: (
        <div style={{ display: 'grid', gap: 8 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <GlassTag size="sm" tone="accent">Portal 同步主题</GlassTag>
            <GlassTag size="sm" tone="success">焦点陷阱</GlassTag>
          </div>
          <span>支持在卡片内按 Tab 循环焦点，随时按 Escape 退出引导。</span>
        </div>
      ),
      target: '#tour-rich-trigger',
    },
    {
      key: 'rich-2',
      title: '完成引导检查清单',
      description: (
        <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 4 }}>
          <li>支持任意 JSX 作为步骤描述内容</li>
          <li>高亮轮廓退出后自动恢复原元素样式</li>
          <li>点击「完成」触发 onClose 回调记录引导状态</li>
        </ul>
      ),
      target: '#tour-rich-badge',
    },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础多步骤引导（非受控步进）"
        description="仅传 open、steps、onClose 与 closeLabel 即可运行，组件内部自动维护步骤索引。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTour, type GlassTourStep } from "@glassmorphic-ui/react"

const steps: GlassTourStep[] = [
  { key: "create", title: "认识快捷创建入口", description: "内部自动管理步进状态。", target: "#tour-basic-create" },
  { key: "export", title: "查看导出与分享", description: "按 Escape 退出并恢复焦点。", target: "#tour-basic-export" },
]

export function BasicTourDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <GlassButton id="tour-basic-create" variant="filled" onClick={() => setOpen(true)}>开始基础引导</GlassButton>
      <GlassButton id="tour-basic-export" variant="ghost">导出项目</GlassButton>
      <GlassTour open={open} steps={steps} closeLabel="关闭功能引导" onClose={() => setOpen(false)} />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton
            id="tour-basic-create"
            variant="filled"
            onClick={() => {
              setBasicRunId((n) => n + 1)
              setBasicOpen(true)
            }}
          >
            开始基础引导
          </GlassButton>
          <GlassButton id="tour-basic-export" variant="ghost">导出项目</GlassButton>
          <GlassTour
            key={basicRunId}
            open={basicOpen}
            steps={basicSteps}
            closeLabel="关闭功能引导"
            onClose={() => setBasicOpen(false)}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="受控步进与外部跳转指定步骤（current + onChange）"
        description="通过 current 与 onChange 由外部接管步骤状态，可直接从任意步骤启动或同步进度显示。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTour, type GlassTourStep } from "@glassmorphic-ui/react"

const steps: GlassTourStep[] = [
  { key: "s1", title: "第 1 步：选择数据源", description: "绑定实时数据流。", target: "#tour-ctrl-source" },
  { key: "s2", title: "第 2 步：配置材质变量", description: "调整模糊与高光。", target: "#tour-ctrl-theme" },
  { key: "s3", title: "第 3 步：一键发布上线", description: "执行生产构建。", target: "#tour-ctrl-deploy" },
]

export function ControlledTourDemo() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)

  const openAt = (index: number) => {
    setCurrent(index)
    setOpen(true)
  }

  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton id="tour-ctrl-source" size="sm" onClick={() => openAt(0)}>从第 1 步开始</GlassButton>
      <GlassButton id="tour-ctrl-theme" size="sm" variant="ghost" onClick={() => openAt(1)}>直达第 2 步</GlassButton>
      <GlassButton id="tour-ctrl-deploy" size="sm" variant="ghost" onClick={() => openAt(2)}>直达第 3 步</GlassButton>
      <GlassTour open={open} steps={steps} current={current} onChange={setCurrent} onClose={() => setOpen(false)} />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton id="tour-ctrl-source" size="sm" variant="filled" onClick={() => { setCtrlStep(0); setCtrlOpen(true) }}>
              从第 1 步开始
            </GlassButton>
            <GlassButton id="tour-ctrl-theme" size="sm" variant="ghost" onClick={() => { setCtrlStep(1); setCtrlOpen(true) }}>
              直达第 2 步
            </GlassButton>
            <GlassButton id="tour-ctrl-deploy" size="sm" variant="ghost" onClick={() => { setCtrlStep(2); setCtrlOpen(true) }}>
              直达第 3 步
            </GlassButton>
            <GlassTag tone="accent">current: {ctrlStep}</GlassTag>
          </div>
          <GlassTour
            open={ctrlOpen}
            steps={controlledSteps}
            current={ctrlStep}
            onChange={setCtrlStep}
            onClose={() => setCtrlOpen(false)}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="居中欢迎卡片与多目标组合引导"
        description="无 target 的步骤居中浮层展示，适合作为开场欢迎和结束总结，中间自然衔接多个 target 目标元素。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTour, type GlassTourStep } from "@glassmorphic-ui/react"

const steps: GlassTourStep[] = [
  { key: "welcome", title: "欢迎来到工作台", description: "不传 target 时以居中卡片呈现。" },
  { key: "search", title: "快速检索", description: "高亮搜索目标按钮。", target: "#tour-combo-search" },
  { key: "publish", title: "一键发布", description: "高亮发布目标按钮。", target: "#tour-combo-publish" },
  { key: "done", title: "全部准备就绪", description: "末尾步骤再次居中收尾。" },
]

export function ComboTourDemo() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton variant="filled" onClick={() => { setCurrent(0); setOpen(true) }}>体验完整引导流</GlassButton>
      <GlassButton id="tour-combo-search" variant="ghost">全局搜索</GlassButton>
      <GlassButton id="tour-combo-publish" variant="ghost">发布变更</GlassButton>
      <GlassTour open={open} steps={steps} current={current} onChange={setCurrent} onClose={() => setOpen(false)} />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled" onClick={() => { setComboStep(0); setComboOpen(true) }}>
            体验居中 + 多目标引导
          </GlassButton>
          <GlassButton id="tour-combo-search" variant="ghost">全局搜索目标</GlassButton>
          <GlassButton id="tour-combo-publish" variant="ghost">发布变更目标</GlassButton>
          <GlassTour
            open={comboOpen}
            steps={comboSteps}
            current={comboStep}
            onChange={setComboStep}
            onClose={() => setComboOpen(false)}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="自定义富内容步骤描述与完成回调"
        description="step.description 支持任意 JSX 结构（标签、列表、图文），并在 onClose 时同步业务引导完成状态。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTag, GlassTour, type GlassTourStep } from "@glassmorphic-ui/react"

export function RichTourDemo() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)
  const [done, setDone] = useState(false)

  const steps: GlassTourStep[] = [
    {
      key: "r1",
      title: "富文本描述与主题继承",
      description: (
        <div style={{ display: "grid", gap: 8 }}>
          <GlassTag size="sm" tone="accent">Portal 同步主题</GlassTag>
          <span>支持任意 ReactNode 组合排版。</span>
        </div>
      ),
      target: "#tour-rich-trigger",
    },
    {
      key: "r2",
      title: "完成引导检查清单",
      description: (
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          <li>高亮退出后自动恢复原样式</li>
          <li>点击完成触发 onClose 记录状态</li>
        </ul>
      ),
      target: "#tour-rich-badge",
    },
  ]

  return (
    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <GlassButton id="tour-rich-trigger" variant="filled" onClick={() => { setCurrent(0); setOpen(true) }}>
        启动富内容引导
      </GlassButton>
      <GlassTag id="tour-rich-badge" tone={done ? "success" : "neutral"}>
        {done ? "已完成新手引导" : "待完成引导"}
      </GlassTag>
      <GlassTour
        open={open}
        steps={steps}
        current={current}
        onChange={setCurrent}
        onClose={() => {
          setOpen(false)
          if (current === steps.length - 1) setDone(true)
        }}
      />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton
            id="tour-rich-trigger"
            variant="filled"
            onClick={() => {
              setRichStep(0)
              setRichOpen(true)
            }}
          >
            启动富内容引导
          </GlassButton>
          <GlassTag id="tour-rich-badge" tone={tourCompleted ? 'success' : 'neutral'}>
            {tourCompleted ? '已完成新手引导' : '待完成引导'}
          </GlassTag>
          <GlassTour
            open={richOpen}
            steps={richSteps}
            current={richStep}
            onChange={setRichStep}
            onClose={() => {
              setRichOpen(false)
              if (richStep === richSteps.length - 1) {
                setTourCompleted(true)
                toast.show({ title: '已完成新手引导', tone: 'success' })
              }
            }}
          />
        </div>
      </DemoCase>
    </div>
  )
}
