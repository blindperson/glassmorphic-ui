'use client'

import { useState } from 'react'
import {
  GlassAlert,
  GlassButton,
  GlassProgress,
  GlassTag,
  GlassToastProvider,
  useGlassToast,
  type GlassAlertVariant,
  type GlassToastPlacement,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function AlertDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [variant, setVariant] = useState<GlassAlertVariant>('tinted')
  const [controlledOpen, setControlledOpen] = useState(true)
  const [liveMode, setLiveMode] = useState<'polite' | 'assertive'>('polite')
  const [liveAlertCount, setLiveAlertCount] = useState(0)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="四种语义色调（tone）"
        description="提供 info / success / warning / danger 四档语义色调，每种色调均搭配独立状态图标，不单靠颜色区分语义。"
        backdrop={backdrop}
        code={`import { GlassAlert } from "@glassmorphic-ui/react"

export function AlertTonesDemo() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassAlert tone="info" title="同步提示">组件主题配置已同步到当前工作区。</GlassAlert>
      <GlassAlert tone="success" title="发布成功">版本 v0.4.0 已通过全部构建与无障碍校验。</GlassAlert>
      <GlassAlert tone="warning" title="对比度提醒">当前背景饱和度较高，正文卡片建议使用 thick 材质。</GlassAlert>
      <GlassAlert tone="danger" title="连接失败">无法访问远端配置中心，请检查网络或鉴权凭据。</GlassAlert>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassAlert tone="info" title="同步提示">组件主题配置已同步到当前工作区。</GlassAlert>
          <GlassAlert tone="success" title="发布成功">版本 v0.4.0 已通过全部构建与无障碍校验。</GlassAlert>
          <GlassAlert tone="warning" title="对比度提醒">当前背景饱和度较高，正文卡片建议使用 thick 材质。</GlassAlert>
          <GlassAlert tone="danger" title="连接失败">无法访问远端配置中心，请检查网络或鉴权凭据。</GlassAlert>
        </div>
      </DemoCase>

      <DemoCase
        title="表面变体对比（tinted vs solid）"
        description="tinted 保留通透玻璃折射感，适合轻提示；solid 采用高对比度实色底面，适合强提醒或复杂背景。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassAlert, GlassButton, type GlassAlertVariant } from "@glassmorphic-ui/react"

export function AlertVariantsDemo() {
  const [variant, setVariant] = useState<GlassAlertVariant>("tinted")

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" variant={variant === "tinted" ? "filled" : "tinted"} onClick={() => setVariant("tinted")}>
          tinted（通透玻璃）
        </GlassButton>
        <GlassButton size="sm" variant={variant === "solid" ? "filled" : "tinted"} onClick={() => setVariant("solid")}>
          solid（高对比实底）
        </GlassButton>
      </div>
      <GlassAlert tone="info" variant={variant} title="系统公告">今晚 23:00 将进行只读镜像切换，预计耗时 2 分钟。</GlassAlert>
      <GlassAlert tone="warning" variant={variant} title="配额预警">本月对象存储流量已使用 88%，请注意扩容。</GlassAlert>
      <GlassAlert tone="danger" variant={variant} title="权限受限">该操作需要管理员角色才可继续执行。</GlassAlert>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant={variant === 'tinted' ? 'filled' : 'tinted'} onClick={() => setVariant('tinted')}>
              variant=&quot;tinted&quot;
            </GlassButton>
            <GlassButton size="sm" variant={variant === 'solid' ? 'filled' : 'tinted'} onClick={() => setVariant('solid')}>
              variant=&quot;solid&quot;
            </GlassButton>
          </div>
          <GlassAlert tone="info" variant={variant} title="系统公告">
            今晚 23:00 将进行只读镜像切换，预计耗时 2 分钟。
          </GlassAlert>
          <GlassAlert tone="warning" variant={variant} title="配额预警">
            本月对象存储流量已使用 88%，请注意扩容。
          </GlassAlert>
          <GlassAlert tone="danger" variant={variant} title="权限受限">
            该操作需要管理员角色才可继续执行。
          </GlassAlert>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（sm / md / lg）与图标自定义"
        description="支持 sm / md / lg 三档内边距与字号；设置 icon={false} 可隐藏图标，或传入自定义 ReactNode 替换默认符号。"
        backdrop={backdrop}
        code={`import { GlassAlert } from "@glassmorphic-ui/react"

export function AlertSizesAndIconDemo() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassAlert size="sm" tone="info" title="小尺寸（sm）">适合表单字段下方或侧边栏紧凑提示。</GlassAlert>
      <GlassAlert size="md" tone="success" title="中尺寸（md · 默认）">常规页面横幅与操作反馈。</GlassAlert>
      <GlassAlert size="lg" tone="warning" title="大尺寸（lg）">重要风险说明与顶部全局公告栏。</GlassAlert>
      <GlassAlert tone="info" icon={false} title="隐藏图标（icon={false}）">仅保留纯文本结构，适用于极简说明块。</GlassAlert>
      <GlassAlert tone="success" icon={<span aria-hidden="true">★</span>} title="自定义图标">
        传入任意图标或 SVG 节点即可替换默认语义徽标。
      </GlassAlert>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassAlert size="sm" tone="info" title="小尺寸（sm）">适合表单字段下方或侧边栏紧凑提示。</GlassAlert>
          <GlassAlert size="md" tone="success" title="中尺寸（md · 默认）">常规页面横幅与操作反馈。</GlassAlert>
          <GlassAlert size="lg" tone="warning" title="大尺寸（lg）">重要风险说明与顶部全局公告栏。</GlassAlert>
          <GlassAlert tone="info" icon={false} title="隐藏图标（icon={false}）">仅保留纯文本结构，适用于极简说明块。</GlassAlert>
          <GlassAlert tone="success" icon={<span aria-hidden="true">★</span>} title="自定义图标">
            传入任意图标或 SVG 节点即可替换默认语义徽标。
          </GlassAlert>
        </div>
      </DemoCase>

      <DemoCase
        title="action 操作区、受控 closable 与 live 读屏策略"
        description="支持 action 挂载操作按钮、closable + open / onOpenChange 受控关闭，以及按紧急度显式设置 live='polite' 或 'assertive'。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassAlert, GlassButton } from "@glassmorphic-ui/react"

export function AlertInteractiveDemo() {
  const [open, setOpen] = useState(true)

  return (
    <div style={{ display: "grid", gap: 12 }}>
      {open ? (
        <GlassAlert
          tone="info"
          title="受控可关闭公告"
          closable
          closeLabel="关闭系统公告"
          open={open}
          onOpenChange={setOpen}
        >
          点击右侧关闭按钮（44px 触控区）后可通过下方按钮重新打开。
        </GlassAlert>
      ) : (
        <div>
          <GlassButton size="sm" onClick={() => setOpen(true)}>恢复公告</GlassButton>
        </div>
      )}
      <GlassAlert
        tone="danger"
        live="assertive"
        title="远端同步超时"
        action={<GlassButton size="sm" onClick={() => console.log("retry")}>立即重试</GlassButton>}
      >
        live="assertive" 会映射为 role="alert"，立即通知读屏用户。
      </GlassAlert>
      <GlassAlert tone="success" live="polite" defaultOpen closable title="非受控关闭（defaultOpen）">
        使用 defaultOpen 与 closable 即可开箱即用，无需维护外部状态。
      </GlassAlert>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          {controlledOpen ? (
            <GlassAlert
              tone="info"
              title="受控可关闭公告"
              closable
              closeLabel="关闭系统公告"
              open={controlledOpen}
              onOpenChange={setControlledOpen}
            >
              点击右侧关闭按钮后可通过下方按钮恢复显示。
            </GlassAlert>
          ) : (
            <div className="demo-row">
              <GlassButton size="sm" variant="filled" onClick={() => setControlledOpen(true)}>恢复公告</GlassButton>
              <GlassTag tone="neutral">当前 open = false</GlassTag>
            </div>
          )}

          <GlassAlert
            tone="danger"
            live={liveMode}
            title={liveAlertCount > 0 ? `远端同步超时（第 ${liveAlertCount} 次重试）` : '远端同步超时'}
            action={
              <GlassButton
                size="sm"
                onClick={() => {
                  setLiveAlertCount((c) => c + 1)
                  toast.show({ title: '已重新发起连接', tone: 'info' })
                }}
              >
                立即重试
              </GlassButton>
            }
          >
            当前 <code>live=&quot;{liveMode}&quot;</code>（映射为 <code>role=&quot;{liveMode === 'assertive' ? 'alert' : 'status'}&quot;</code>）。
          </GlassAlert>

          <div className="demo-row">
            <GlassButton size="sm" variant={liveMode === 'polite' ? 'filled' : 'tinted'} onClick={() => setLiveMode('polite')}>
              live=&quot;polite&quot;
            </GlassButton>
            <GlassButton size="sm" variant={liveMode === 'assertive' ? 'filled' : 'tinted'} onClick={() => setLiveMode('assertive')}>
              live=&quot;assertive&quot;
            </GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="顶部横幅模式（banner）、description 属性与 showIcon={false}"
        description="banner 模式去除圆角与左右边框，适合页面顶部全宽公告；description 可替代 children 传结构化正文。"
        backdrop={backdrop}
        code={`import { GlassAlert } from "@glassmorphic-ui/react"

export function BannerAlertDemo() {
  return (
    <div style={{ display: "grid", gap: 12, width: "100%" }}>
      <GlassAlert
        banner
        tone="warning"
        title="系统维护通知"
        description="预计于本周六 02:00 – 03:00 进行边缘缓存节点升级。"
        closable
      />
      <GlassAlert
        tone="info"
        showIcon={false}
        description="使用 showIcon={false} 可快速隐藏左侧图标，适合极简行内说明。"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassAlert
            banner
            tone="warning"
            title="系统维护通知"
            description="预计于本周六 02:00 – 03:00 进行边缘缓存节点升级。"
            closable
          />
          <GlassAlert
            tone="info"
            showIcon={false}
            description="使用 showIcon={false} 可快速隐藏左侧图标，适合极简行内说明。"
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function ProgressDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [percent, setPercent] = useState(46)
  const [storageMb, setStorageMb] = useState(320)

  const dynamicTone = percent >= 100 ? 'success' : percent < 25 ? 'warning' : 'info'

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控 value 动态增减与 formatValue"
        description="受控 value 自动规范越界与 NaN 值；formatValue 定制右侧可见数值，valueText 可为读屏提供更完整播报。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassProgress } from "@glassmorphic-ui/react"

export function ControlledProgressDemo() {
  const [percent, setPercent] = useState(46)
  const tone = percent >= 100 ? "success" : percent < 25 ? "warning" : "info"

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassProgress
        label="构件上传进度"
        value={percent}
        tone={tone}
        formatValue={(v) => (v >= 100 ? "已完成" : \`\${v}%\`)}
        valueText={\`已完成 \${percent}%\`}
      />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <GlassButton size="sm" disabled={percent <= 0} onClick={() => setPercent((p) => Math.max(0, p - 15))}>-15%</GlassButton>
        <GlassButton size="sm" variant="filled" disabled={percent >= 100} onClick={() => setPercent((p) => Math.min(100, p + 15))}>+15%</GlassButton>
        <GlassButton size="sm" variant="ghost" onClick={() => setPercent(46)}>重置</GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassProgress
            label="构件上传进度"
            value={percent}
            tone={dynamicTone}
            formatValue={(v) => (v >= 100 ? '已完成' : `${v}%`)}
            valueText={`已完成 ${percent}%`}
          />
          <div className="demo-row">
            <GlassButton size="sm" disabled={percent <= 0} onClick={() => setPercent((p) => Math.max(0, p - 15))}>-15%</GlassButton>
            <GlassButton size="sm" variant="filled" disabled={percent >= 100} onClick={() => setPercent((p) => Math.min(100, p + 15))}>+15%</GlassButton>
            <GlassButton size="sm" onClick={() => setPercent(100)}>设为完成</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setPercent(46)}>重置</GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="五种语义色调（tone）"
        description="支持 neutral / info / success / warning / danger 五种色调，分别对应默认、进行中、完成、预警与告警场景。"
        backdrop={backdrop}
        code={`import { GlassProgress } from "@glassmorphic-ui/react"

export function ProgressTonesDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassProgress label="Neutral 中性" value={35} tone="neutral" formatValue={(v) => \`\${v}%\`} />
      <GlassProgress label="Info 进行中" value={58} tone="info" formatValue={(v) => \`\${v}%\`} />
      <GlassProgress label="Success 已完成" value={100} tone="success" formatValue={(v) => \`\${v}%\`} />
      <GlassProgress label="Warning 接近配额" value={82} tone="warning" formatValue={(v) => \`\${v}%\`} />
      <GlassProgress label="Danger 超载风险" value={96} tone="danger" formatValue={(v) => \`\${v}%\`} />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassProgress label="Neutral 中性" value={35} tone="neutral" formatValue={(v) => `${v}%`} />
          <GlassProgress label="Info 进行中" value={58} tone="info" formatValue={(v) => `${v}%`} />
          <GlassProgress label="Success 已完成" value={100} tone="success" formatValue={(v) => `${v}%`} />
          <GlassProgress label="Warning 接近配额" value={82} tone="warning" formatValue={(v) => `${v}%`} />
          <GlassProgress label="Danger 超载风险" value={96} tone="danger" formatValue={(v) => `${v}%`} />
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（sm / md / lg）与自定义 min / max"
        description="提供 sm / md / lg 轨道高度，并支持非 0-100 的任意业务数值区间（自动映射为百分比与 ARIA 范围）。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassProgress } from "@glassmorphic-ui/react"

export function ProgressSizesAndRangeDemo() {
  const [storageMb, setStorageMb] = useState(320)

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassProgress label="小尺寸（sm）" size="sm" value={40} formatValue={(v) => \`\${v}%\`} />
      <GlassProgress label="中尺寸（md）" size="md" value={65} formatValue={(v) => \`\${v}%\`} />
      <GlassProgress label="大尺寸（lg）" size="lg" value={88} tone="success" formatValue={(v) => \`\${v}%\`} />
      <GlassProgress
        label="对象存储空间（自定义 min=0, max=500）"
        min={0}
        max={500}
        value={storageMb}
        tone={storageMb > 420 ? "warning" : "info"}
        formatValue={(v) => \`\${v} MB / 500 MB\`}
      />
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setStorageMb((m) => Math.max(0, m - 60))}>清理 60MB</GlassButton>
        <GlassButton size="sm" onClick={() => setStorageMb((m) => Math.min(500, m + 60))}>写入 60MB</GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassProgress label="小尺寸（sm）" size="sm" value={40} formatValue={(v) => `${v}%`} />
          <GlassProgress label="中尺寸（md · 默认）" size="md" value={65} formatValue={(v) => `${v}%`} />
          <GlassProgress label="大尺寸（lg）" size="lg" value={88} tone="success" formatValue={(v) => `${v}%`} />
          <GlassProgress
            label="对象存储空间（min=0, max=500）"
            min={0}
            max={500}
            value={storageMb}
            tone={storageMb > 420 ? 'warning' : 'info'}
            formatValue={(v) => `${v} MB / 500 MB`}
          />
          <div className="demo-row">
            <GlassButton size="sm" disabled={storageMb <= 0} onClick={() => setStorageMb((m) => Math.max(0, m - 60))}>清理 60MB</GlassButton>
            <GlassButton size="sm" disabled={storageMb >= 500} onClick={() => setStorageMb((m) => Math.min(500, m + 60))}>写入 60MB</GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="不确定加载态与 showValue / hideLabel"
        description="省略 value 进入不确定动画态并省略 aria-valuenow；showValue={false} 隐藏右侧数值，hideLabel 仅对视觉隐藏标题而保留读屏可访问名称。"
        backdrop={backdrop}
        code={`import { GlassProgress } from "@glassmorphic-ui/react"

export function IndeterminateAndMinimalProgressDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassProgress label="等待远端编译节点响应（不确定态）" tone="info" />
      <GlassProgress label="隐藏右侧数值（showValue={false}）" value={68} showValue={false} tone="warning" />
      <GlassProgress label="视觉隐藏标签但保留读屏名称（hideLabel）" value={76} hideLabel tone="success" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassProgress label="等待远端编译节点响应（省略 value 进入不确定态）" tone="info" />
          <GlassProgress label="隐藏右侧数值（showValue={false}）" value={68} showValue={false} tone="warning" />
          <div>
            <p style={{ margin: '0 0 6px', fontSize: 12.5, opacity: 0.78 }}>下方进度条启用了 <code>hideLabel</code>（视觉隐藏标题，读屏仍可通过 aria-labelledby 朗读）：</p>
            <GlassProgress label="后台任务执行中" value={76} hideLabel tone="success" formatValue={(v) => `${v}%`} />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="环形（circle）、仪表盘（dashboard）与分段步进（steps）"
        description="支持 SVG 环形进度、270° 仪表盘弧形进度、自定义 strokeColor 以及线形分段步进条。"
        backdrop={backdrop}
        code={`import { GlassProgress } from "@glassmorphic-ui/react"

export function CircularAndSteppedProgressDemo() {
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
        <GlassProgress type="circle" label="缓存命中率" value={86} tone="success" />
        <GlassProgress type="dashboard" label="CPU 负载" value={64} tone="warning" />
        <GlassProgress type="circle" label="自定义色" value={72} strokeColor="#c084fc" size="sm" />
      </div>
      <GlassProgress label="密码强度（5 格步进）" value={80} steps={5} tone="success" formatValue={() => "强"} />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 20 }}>
          <div className="demo-row" style={{ gap: 24 }}>
            <GlassProgress type="circle" label="缓存命中率" value={86} tone="success" />
            <GlassProgress type="dashboard" label="CPU 负载" value={64} tone="warning" />
            <GlassProgress type="circle" label="自定义色" value={72} strokeColor="#c084fc" size="sm" />
          </div>
          <GlassProgress label="密码强度（5 格步进）" value={80} steps={5} tone="success" formatValue={() => '强'} />
        </div>
      </DemoCase>
    </div>
  )
}

function LocalToastControls({
  placement,
  maxVisible,
}: {
  placement: GlassToastPlacement
  maxVisible: number
}) {
  const localToast = useGlassToast()
  const [seq, setSeq] = useState(1)

  const triggerBurst = () => {
    const tones = ['info', 'success', 'warning', 'danger'] as const
    const start = seq
    for (let i = 0; i < 4; i++) {
      const idx = start + i
      localToast.show({
        title: `局部队列通知 #${idx}`,
        description: `方位 ${placement} · 同时最多展示 ${maxVisible} 条，超出自动排队。`,
        tone: tones[i % tones.length],
        duration: 4500,
      })
    }
    setSeq((n) => n + 4)
  }

  return (
    <div className="demo-row">
      <GlassButton size="sm" variant="filled" onClick={triggerBurst}>
        连发 4 条通知测试排队
      </GlassButton>
      <GlassButton
        size="sm"
        onClick={() => {
          const id = seq
          setSeq((n) => n + 1)
          localToast.show({
            title: `单条局部通知 #${id}`,
            description: `当前位于 ${placement}。`,
            tone: 'info',
          })
        }}
      >
        发送 1 条
      </GlassButton>
      <GlassButton size="sm" variant="ghost" onClick={() => localToast.dismissAll()}>
        清空局部队列
      </GlassButton>
    </div>
  )
}

export function ToastDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [closedCount, setClosedCount] = useState(0)
  const [taskId, setTaskId] = useState<string | null>(null)
  const [items, setItems] = useState(['glass-tokens.css', 'GlassModal.tsx', 'GlassSelect.tsx'])
  const [placement, setPlacement] = useState<GlassToastPlacement>('bottom-end')
  const [maxVisible, setMaxVisible] = useState(2)

  const placements: GlassToastPlacement[] = [
    'top-start',
    'top-center',
    'top-end',
    'bottom-start',
    'bottom-center',
    'bottom-end',
  ]

  const removeItemWithUndo = (name: string) => {
    setItems((prev) => prev.filter((item) => item !== name))
    const toastId = toast.show({
      title: `已移除 ${name}`,
      description: '5 秒内可点击右侧按钮撤销本次删除。',
      tone: 'warning',
      duration: 5000,
      action: (
        <GlassButton
          size="sm"
          variant="filled"
          onClick={() => {
            setItems((prev) => (prev.includes(name) ? prev : [...prev, name]))
            toast.dismiss(toastId)
          }}
        >
          撤销
        </GlassButton>
      ),
    })
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="四种语义色调（tone）与 priority 读屏优先级"
        description="支持 info / success / warning / danger 四档语义色调；priority 可选 polite（role='status'）或 assertive（role='alert'），并可监听 onOpenChange。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassToastProvider, useGlassToast } from "@glassmorphic-ui/react"

function ToastToneButtons() {
  const toast = useGlassToast()

  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton onClick={() => toast.show({ title: "同步完成", description: "设置已保存到本地。", tone: "info", priority: "polite" })}>
        Info（polite）
      </GlassButton>
      <GlassButton variant="filled" onClick={() => toast.show({ title: "发布成功", description: "组件包构建完成。", tone: "success" })}>
        Success
      </GlassButton>
      <GlassButton onClick={() => toast.show({ title: "注意检查", description: "部分背景对比度偏低。", tone: "warning" })}>
        Warning
      </GlassButton>
      <GlassButton danger onClick={() => toast.show({ title: "连接中断", description: "紧急告警将立即打断读屏。", tone: "danger", priority: "assertive" })}>
        Danger（assertive）
      </GlassButton>
    </div>
  )
}

export function App() {
  return (
    <GlassToastProvider placement="top-end" maxVisible={3}>
      <ToastToneButtons />
    </GlassToastProvider>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton
              onClick={() =>
                toast.show({
                  title: '同步完成',
                  description: '所有组件设置已保存到本地。',
                  tone: 'info',
                  priority: 'polite',
                  onOpenChange: (open) => { if (!open) setClosedCount((c) => c + 1) },
                })
              }
            >
              Info（polite）
            </GlassButton>
            <GlassButton
              variant="filled"
              onClick={() =>
                toast.show({
                  title: '发布成功',
                  description: '@glassmorphic-ui/react 已完成构建。',
                  tone: 'success',
                  onOpenChange: (open) => { if (!open) setClosedCount((c) => c + 1) },
                })
              }
            >
              Success
            </GlassButton>
            <GlassButton
              onClick={() =>
                toast.show({
                  title: '注意检查',
                  description: '部分背景对比度偏低，建议使用 thick 材质。',
                  tone: 'warning',
                  onOpenChange: (open) => { if (!open) setClosedCount((c) => c + 1) },
                })
              }
            >
              Warning
            </GlassButton>
            <GlassButton
              danger
              onClick={() =>
                toast.show({
                  title: '连接中断',
                  description: 'priority="assertive" 以 role="alert" 播报。',
                  tone: 'danger',
                  priority: 'assertive',
                  onOpenChange: (open) => { if (!open) setClosedCount((c) => c + 1) },
                })
              }
            >
              Danger（assertive）
            </GlassButton>
          </div>
          <div>
            <GlassTag tone="neutral">已关闭通知计数（onOpenChange）：{closedCount}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="常驻通知（duration: 0）、原地 update 与 dismissAll"
        description="传入 duration: 0（或 null）创建不会自动消失的常驻通知，结合返回的 id 调用 toast.update() 原地刷新文案、色调与超时。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, useGlassToast } from "@glassmorphic-ui/react"

export function PersistentAndUpdateToastDemo() {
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
            description: "duration: 0 常驻通知，直到手动更新或关闭。",
            tone: "info",
            duration: 0,
          })
          setTaskId(id)
        }}
      >
        创建常驻任务
      </GlassButton>
      <GlassButton
        size="sm"
        variant="filled"
        disabled={!taskId}
        onClick={() =>
          taskId &&
          toast.update(taskId, {
            title: "构建已完成",
            description: "已原地更新为 success，将在 3 秒后自动关闭。",
            tone: "success",
            duration: 3000,
          })
        }
      >
        原地 update 为完成
      </GlassButton>
      <GlassButton size="sm" variant="ghost" onClick={() => { toast.dismissAll(); setTaskId(null) }}>
        dismissAll 清空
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
                id: taskId ?? undefined,
                title: '正在打包构建…',
                description: 'duration: 0 常驻通知，直到手动更新或关闭。',
                tone: 'info',
                duration: 0,
              })
              setTaskId(id)
            }}
          >
            创建常驻通知（duration: 0）
          </GlassButton>
          <GlassButton
            size="sm"
            variant="filled"
            disabled={!taskId}
            onClick={() => {
              if (!taskId) return
              toast.update(taskId, {
                title: '打包构建已完成',
                description: '已通过 toast.update() 原地更新，3 秒后自动关闭。',
                tone: 'success',
                duration: 3000,
              })
            }}
          >
            原地 update 为完成
          </GlassButton>
          <GlassButton
            size="sm"
            variant="ghost"
            onClick={() => {
              toast.dismissAll()
              setTaskId(null)
            }}
          >
            dismissAll 清空全部
          </GlassButton>
        </div>
      </DemoCase>

      <DemoCase
        title="带 action 操作按钮的通知（撤销与 closable）"
        description="在 action 插槽中放置撤销、重试或确认按钮；可配合 closable={false} 引导用户显式点击操作按钮关闭。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, useGlassToast } from "@glassmorphic-ui/react"

export function ActionToastDemo() {
  const toast = useGlassToast()
  const [items, setItems] = useState(["glass-tokens.css", "GlassModal.tsx"])

  const remove = (name: string) => {
    setItems((prev) => prev.filter((item) => item !== name))
    const id = toast.show({
      title: \`已移除 \${name}\`,
      description: "点击右侧按钮可立即撤销删除。",
      tone: "warning",
      duration: 5000,
      action: (
        <GlassButton
          size="sm"
          variant="filled"
          onClick={() => {
            setItems((prev) => [...prev, name])
            toast.dismiss(id)
          }}
        >
          撤销
        </GlassButton>
      ),
    })
  }

  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      {items.map((name) => (
        <GlassButton key={name} size="sm" onClick={() => remove(name)}>删除 {name}</GlassButton>
      ))}
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {items.map((name) => (
              <GlassButton key={name} size="sm" onClick={() => removeItemWithUndo(name)}>
                删除 {name}
              </GlassButton>
            ))}
            {items.length === 0 && (
              <GlassButton
                size="sm"
                variant="filled"
                onClick={() => setItems(['glass-tokens.css', 'GlassModal.tsx', 'GlassSelect.tsx'])}
              >
                恢复示例文件
              </GlassButton>
            )}
          </div>
          <div className="demo-row">
            <GlassButton
              size="sm"
              variant="ghost"
              onClick={() => {
                const id = toast.show({
                  title: '检测到新版本 v0.5.0',
                  description: '此通知设置 closable={false}，点击按钮确认后关闭。',
                  tone: 'info',
                  closable: false,
                  duration: 0,
                  action: (
                    <GlassButton size="sm" variant="filled" onClick={() => toast.dismiss(id)}>
                      知道了
                    </GlassButton>
                  ),
                })
              }}
            >
              触发 closable=&#123;false&#125; + action
            </GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="局部 GlassToastProvider（placement 与 maxVisible）"
        description="独立挂载局部 GlassToastProvider 可自定义六个屏幕方位（placement）、同时可见上限（maxVisible）与默认停留时长（duration）。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import {
  GlassButton,
  GlassToastProvider,
  useGlassToast,
  type GlassToastPlacement,
} from "@glassmorphic-ui/react"

function LocalTriggers({ placement, maxVisible }: { placement: GlassToastPlacement; maxVisible: number }) {
  const toast = useGlassToast()
  return (
    <GlassButton
      size="sm"
      variant="filled"
      onClick={() => {
        for (let i = 1; i <= 4; i++) {
          toast.show({
            title: \`队列通知 #\${i}\`,
            description: \`方位 \${placement} · 上限 \${maxVisible}\`,
            tone: "info",
          })
        }
      }}
    >
      连发 4 条通知
    </GlassButton>
  )
}

export function LocalToastProviderDemo() {
  const [placement, setPlacement] = useState<GlassToastPlacement>("bottom-end")
  const [maxVisible, setMaxVisible] = useState(2)

  return (
    <GlassToastProvider placement={placement} maxVisible={maxVisible} duration={4500} viewportLabel="局部演示通知">
      <LocalTriggers placement={placement} maxVisible={maxVisible} />
    </GlassToastProvider>
  )
}`}
      >
        <GlassToastProvider placement={placement} maxVisible={maxVisible} duration={4500} viewportLabel="局部演示通知">
          <div className="demo-stack">
            <div className="demo-row">
              {placements.map((pos) => (
                <GlassButton
                  key={pos}
                  size="sm"
                  variant={placement === pos ? 'filled' : 'tinted'}
                  onClick={() => setPlacement(pos)}
                >
                  {pos}
                </GlassButton>
              ))}
            </div>
            <div className="demo-row">
              <GlassTag tone="neutral">maxVisible 上限：</GlassTag>
              {[1, 2, 3].map((n) => (
                <GlassButton
                  key={n}
                  size="sm"
                  variant={maxVisible === n ? 'filled' : 'tinted'}
                  onClick={() => setMaxVisible(n)}
                >
                  {n} 条
                </GlassButton>
              ))}
            </div>
            <LocalToastControls placement={placement} maxVisible={maxVisible} />
          </div>
        </GlassToastProvider>
      </DemoCase>
    </div>
  )
}
