'use client'

import { useState } from 'react'
import {
  GlassAlert,
  GlassButton,
  GlassProgress,
  useGlassToast,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function AlertDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [open, setOpen] = useState(true)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="四种语义色调与表面变体"
        description="支持 info / success / warning / danger 四档语义色，以及 tinted（透明玻璃）与 solid（高对比实底）两种变体。"
        backdrop={backdrop}
        code={`import { GlassAlert } from "@glassmorphic-ui/react"

export function AlertTonesDemo() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassAlert tone="info" title="同步提示">设置已同步到当前设备。</GlassAlert>
      <GlassAlert tone="success" title="保存成功">所有更改均已保存。</GlassAlert>
      <GlassAlert tone="warning" variant="solid" title="需要确认">该操作会影响公开配置。</GlassAlert>
      <GlassAlert tone="danger" title="无法连接">请检查网络后重试。</GlassAlert>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassAlert tone="info" title="同步提示">设置已同步到当前设备。</GlassAlert>
          <GlassAlert tone="success" title="保存成功">所有更改均已保存。</GlassAlert>
          <GlassAlert tone="warning" variant="solid" title="需要确认">该操作会影响公开配置。</GlassAlert>
          <GlassAlert tone="danger" title="无法连接">请检查网络后重试。</GlassAlert>
        </div>
      </DemoCase>

      <DemoCase
        title="受控关闭、操作区与 Live Region"
        description="closable 关闭按钮满足 44px 触控目标；按紧急程度显式选择 live='polite' 或 'assertive'。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassAlert, GlassButton } from "@glassmorphic-ui/react"

export function AlertInteractiveDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ display: "grid", gap: 12 }}>
      {open ? (
        <GlassAlert tone="info" title="可关闭提示" closable open={open} onOpenChange={setOpen}>
          点击右上角按钮可受控关闭。
        </GlassAlert>
      ) : (
        <GlassButton size="sm" onClick={() => setOpen(true)}>恢复提示</GlassButton>
      )}
      <GlassAlert
        tone="danger"
        live="assertive"
        title="请求超时"
        action={<GlassButton size="sm" onClick={() => console.log("retry")}>重试</GlassButton>}
      >
        未能连接至远端服务。
      </GlassAlert>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          {open ? (
            <GlassAlert tone="info" title="可关闭提示" closable open={open} onOpenChange={setOpen}>
              点击右上角按钮可受控关闭。
            </GlassAlert>
          ) : (
            <div><GlassButton size="sm" onClick={() => setOpen(true)}>恢复提示</GlassButton></div>
          )}
          <GlassAlert
            tone="danger"
            live="assertive"
            title="请求超时"
            action={<GlassButton size="sm" onClick={() => toast.show({ title: '正在重新连接…', tone: 'info' })}>重试</GlassButton>}
          >
            未能连接至远端服务。
          </GlassAlert>
        </div>
      </DemoCase>
    </div>
  )
}

export function ProgressDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [percent, setPercent] = useState(46)

  const tone = percent >= 100 ? 'success' : percent < 25 ? 'warning' : 'info'

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控进度与尺寸色调"
        description="支持自定义 formatValue、多尺寸轨道与语义色调；越界与 NaN 数值自动规范化。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassProgress } from "@glassmorphic-ui/react"

export function ControlledProgressDemo() {
  const [percent, setPercent] = useState(46)
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassProgress
        label="文件上传进度"
        value={percent}
        tone={percent >= 100 ? "success" : "info"}
        formatValue={(v) => \`\${v}%\`}
      />
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setPercent((p) => Math.max(0, p - 15))}>-15%</GlassButton>
        <GlassButton size="sm" variant="filled" onClick={() => setPercent((p) => Math.min(100, p + 15))}>+15%</GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassProgress label="文件上传进度" value={percent} tone={tone} formatValue={(v) => `${v}%`} />
          <div className="demo-row">
            <GlassButton size="sm" disabled={percent <= 0} onClick={() => setPercent((p) => Math.max(0, p - 15))}>-15%</GlassButton>
            <GlassButton size="sm" variant="filled" disabled={percent >= 100} onClick={() => setPercent((p) => Math.min(100, p + 15))}>+15%</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setPercent(46)}>重置</GlassButton>
          </div>
          <GlassProgress label="小尺寸" value={20} size="sm" tone="neutral" formatValue={(v) => `${v}%`} />
          <GlassProgress label="大尺寸完成态" value={100} size="lg" tone="success" formatValue={(v) => `${v}%`} />
        </div>
      </DemoCase>

      <DemoCase
        title="不确定进度与视觉隐藏标签"
        description="省略 value 进入不确定动画态并省略 aria-valuenow；hideLabel 在隐藏可见标题的同时保留读屏可访问名称。"
        backdrop={backdrop}
        code={`import { GlassProgress } from "@glassmorphic-ui/react"

export function IndeterminateProgressDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassProgress label="等待服务器响应" tone="warning" />
      <GlassProgress label="后台任务执行中" value={72} tone="danger" hideLabel />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassProgress label="等待服务器响应" tone="warning" />
          <GlassProgress label="后台任务执行中" value={72} tone="danger" hideLabel />
        </div>
      </DemoCase>
    </div>
  )
}

export function ToastDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [progressId, setProgressId] = useState<string | null>(null)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="四种语义通知与读屏优先级"
        description="由最近的 GlassToastProvider 管理 FIFO 队列，悬停、焦点或页面隐藏时自动暂停倒计时，支持按 Escape 关闭。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassToastProvider, useGlassToast } from "@glassmorphic-ui/react"

function TriggerButtons() {
  const toast = useGlassToast()
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton onClick={() => toast.show({ title: "同步完成", description: "设置已保存。", tone: "info" })}>
        Info 通知
      </GlassButton>
      <GlassButton variant="filled" onClick={() => toast.show({ title: "发布成功", tone: "success" })}>
        Success 通知
      </GlassButton>
      <GlassButton onClick={() => toast.show({ title: "注意检查", tone: "warning" })}>
        Warning 通知
      </GlassButton>
      <GlassButton danger onClick={() => toast.show({ title: "连接中断", tone: "danger", priority: "assertive" })}>
        Danger 通知
      </GlassButton>
    </div>
  )
}

export function App() {
  return (
    <GlassToastProvider placement="top-end" maxVisible={3}>
      <TriggerButtons />
    </GlassToastProvider>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton onClick={() => toast.show({ title: '同步完成', description: '所有组件设置已保存到本地。', tone: 'info' })}>Info 通知</GlassButton>
          <GlassButton variant="filled" onClick={() => toast.show({ title: '发布成功', description: '@glassmorphic-ui/react 已完成构建。', tone: 'success' })}>Success 通知</GlassButton>
          <GlassButton onClick={() => toast.show({ title: '注意检查', description: '部分背景对比度偏低，建议使用 thick 材质。', tone: 'warning' })}>Warning 通知</GlassButton>
          <GlassButton danger onClick={() => toast.show({ title: '连接中断', description: '请检查网络后重试。', tone: 'danger', priority: 'assertive' })}>Danger 通知</GlassButton>
        </div>
      </DemoCase>

      <DemoCase
        title="常驻通知、原地更新与批量清空"
        description="传入 duration: null 创建常驻通知，可通过返回的 id 调用 toast.update() 原地更新文案、色调与超时时间。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, useGlassToast } from "@glassmorphic-ui/react"

export function PersistentToastDemo() {
  const toast = useGlassToast()
  const [taskId, setTaskId] = useState<string | null>(null)

  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton
        size="sm"
        onClick={() => {
          const id = toast.show({
            id: taskId ?? undefined,
            title: "正在打包构建…",
            description: "常驻通知，直到手动更新或关闭。",
            duration: null,
            action: <GlassButton size="sm" variant="ghost" onClick={() => toast.dismiss(id)}>撤销</GlassButton>,
          })
          setTaskId(id)
        }}
      >
        常驻 + 操作通知
      </GlassButton>
      <GlassButton
        size="sm"
        disabled={!taskId}
        onClick={() => taskId && toast.update(taskId, { title: "打包已完成", tone: "success", duration: 3000 })}
      >
        原地更新通知
      </GlassButton>
      <GlassButton size="sm" variant="ghost" onClick={() => toast.dismissAll()}>
        清空全部
      </GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton
            size="sm"
            onClick={() => {
              const id = toast.show({
                id: progressId ?? undefined,
                title: '正在打包构建…',
                description: '常驻通知，直到手动更新或关闭。',
                duration: null,
                action: <GlassButton size="sm" variant="ghost" onClick={() => toast.dismiss(id)}>撤销</GlassButton>,
              })
              setProgressId(id)
            }}
          >
            常驻 + 操作通知
          </GlassButton>
          <GlassButton
            size="sm"
            disabled={!progressId}
            onClick={() => {
              if (!progressId) return
              toast.update(progressId, { title: '打包已完成', description: '已通过 update() 原地更新，3 秒后关闭。', tone: 'success', duration: 3000 })
            }}
          >
            原地更新通知
          </GlassButton>
          <GlassButton size="sm" variant="ghost" onClick={() => toast.dismissAll()}>清空全部</GlassButton>
        </div>
      </DemoCase>
    </div>
  )
}
