'use client'

import { useState } from 'react'
import {
  GlassAlert,
  GlassAvatar,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassInput,
  GlassProgress,
  GlassResult,
  GlassSegmented,
  GlassSlider,
  GlassSpin,
  GlassStatistic,
  GlassSwitch,
  GlassTag,
  type GlassAlertTone,
  type GlassAlertVariant,
  type GlassAvatarShape,
  type GlassAvatarSize,
  type GlassAvatarStatus,
  type GlassBadgeTone,
  type GlassButtonVariant,
  type GlassProgressTone,
  type GlassResultStatus,
  type GlassStatisticTrend,
  type GlassTagTone,
  type GlassTagVariant,
  type GlassVariant,
} from '@glassmorphic-ui/react'
import type { ComponentId } from '../data/components'
import { Code, join, type StageBackdrop } from '../demos/shared'

const SUPPORTED_IDS = new Set<ComponentId>([
  'button',
  'card',
  'tag',
  'alert',
  'progress',
  'statistic',
  'result',
  'spin',
  'badge',
  'avatar',
  'input',
])

export function hasPropsPlayground(id: ComponentId): boolean {
  return SUPPORTED_IDS.has(id)
}

function ControlRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="props-control-row">
      <span className="props-control-label">{label}</span>
      <div className="props-control-input">{children}</div>
    </div>
  )
}

function ButtonPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [variant, setVariant] = useState<GlassButtonVariant>('filled')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [danger, setDanger] = useState(false)
  const [loading, setLoading] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const propsCode = [
    variant !== 'tinted' ? `variant="${variant}"` : '',
    size !== 'md' ? `size="${size}"` : '',
    danger ? 'danger' : '',
    loading ? 'loading' : '',
    disabled ? 'disabled' : '',
  ].filter(Boolean).join(' ')

  const code = `<GlassButton${propsCode ? ` ${propsCode}` : ''}>立即部署</GlassButton>`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <GlassButton variant={variant} size={size} danger={danger} loading={loading} disabled={disabled}>
          立即部署
        </GlassButton>
      }
      controls={
        <>
          <ControlRow label="variant">
            <GlassSegmented size="sm" value={variant} onChange={(v) => setVariant(v as GlassButtonVariant)} options={[{ value: 'filled', label: 'filled' }, { value: 'tinted', label: 'tinted' }, { value: 'ghost', label: 'ghost' }]} />
          </ControlRow>
          <ControlRow label="size">
            <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
          </ControlRow>
          <ControlRow label="状态开关">
            <div className="demo-row">
              <GlassSwitch size="sm" label="danger" checked={danger} onCheckedChange={setDanger} />
              <GlassSwitch size="sm" label="loading" checked={loading} onCheckedChange={setLoading} />
              <GlassSwitch size="sm" label="disabled" checked={disabled} onCheckedChange={setDisabled} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function CardPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [variant, setVariant] = useState<GlassVariant>('regular')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [radius, setRadius] = useState<'sm' | 'md' | 'lg' | 'xl'>('lg')
  const [edgeHighlight, setEdgeHighlight] = useState(true)
  const [interactive, setInteractive] = useState(true)

  const code = `<GlassCard variant="${variant}" size="${size}" radius="${radius}"${!edgeHighlight ? ' edgeHighlight={false}' : ''}${interactive ? ' interactive' : ''}>\n  <strong>动态玻璃表面</strong>\n  <p>实时预览五档材质、圆角与边缘高光。</p>\n</GlassCard>`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <GlassCard variant={variant} size={size} radius={radius} edgeHighlight={edgeHighlight} interactive={interactive} style={{ maxWidth: 340, width: '100%' }}>
          <strong>动态玻璃表面 · {variant}</strong>
          <p style={{ margin: '6px 0 0', color: 'var(--muted)', fontSize: 13 }}>实时切换画布背景观察不同材质层级的透光与可读性差异。</p>
        </GlassCard>
      }
      controls={
        <>
          <ControlRow label="variant">
            <GlassSegmented size="sm" value={variant} onChange={(v) => setVariant(v as GlassVariant)} options={[{ value: 'thin', label: 'thin' }, { value: 'regular', label: 'regular' }, { value: 'thick', label: 'thick' }, { value: 'bar', label: 'bar' }, { value: 'solid', label: 'solid' }]} />
          </ControlRow>
          <ControlRow label="radius">
            <GlassSegmented size="sm" value={radius} onChange={(v) => setRadius(v as 'sm' | 'md' | 'lg' | 'xl')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }, { value: 'xl', label: 'xl' }]} />
          </ControlRow>
          <ControlRow label="size & 交互">
            <div className="demo-row">
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSwitch size="sm" label="edgeHighlight" checked={edgeHighlight} onCheckedChange={setEdgeHighlight} />
              <GlassSwitch size="sm" label="interactive" checked={interactive} onCheckedChange={setInteractive} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function TagPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [tone, setTone] = useState<GlassTagTone>('accent')
  const [variant, setVariant] = useState<GlassTagVariant>('tinted')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [closable, setClosable] = useState(false)

  const code = `<GlassTag tone="${tone}" variant="${variant}" size="${size}"${closable ? ' closable' : ''}>Glassmorphic</GlassTag>`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={<GlassTag tone={tone} variant={variant} size={size} closable={closable}>Glassmorphic</GlassTag>}
      controls={
        <>
          <ControlRow label="tone">
            <GlassSegmented size="sm" value={tone} onChange={(v) => setTone(v as GlassTagTone)} options={[{ value: 'neutral', label: 'neutral' }, { value: 'accent', label: 'accent' }, { value: 'success', label: 'success' }, { value: 'warning', label: 'warning' }, { value: 'danger', label: 'danger' }]} />
          </ControlRow>
          <ControlRow label="variant & size">
            <div className="demo-row">
              <GlassSegmented size="sm" value={variant} onChange={(v) => setVariant(v as GlassTagVariant)} options={[{ value: 'tinted', label: 'tinted' }, { value: 'outline', label: 'outline' }, { value: 'solid', label: 'solid' }]} />
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSwitch size="sm" label="closable" checked={closable} onCheckedChange={setClosable} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function AlertPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [tone, setTone] = useState<GlassAlertTone>('info')
  const [variant, setVariant] = useState<GlassAlertVariant>('tinted')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [closable, setClosable] = useState(false)

  const code = `<GlassAlert tone="${tone}" variant="${variant}" size="${size}"${closable ? ' closable' : ''} title="系统状态提示">\n  可通过上方实时切换色调与材质强度验证可读性。\n</GlassAlert>`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <div style={{ width: '100%' }}>
          <GlassAlert tone={tone} variant={variant} size={size} closable={closable} title="系统状态提示">
            可通过下方实时切换色调与材质强度验证亮暗主题与画布下的可读性。
          </GlassAlert>
        </div>
      }
      controls={
        <>
          <ControlRow label="tone">
            <GlassSegmented size="sm" value={tone} onChange={(v) => setTone(v as GlassAlertTone)} options={[{ value: 'info', label: 'info' }, { value: 'success', label: 'success' }, { value: 'warning', label: 'warning' }, { value: 'danger', label: 'danger' }]} />
          </ControlRow>
          <ControlRow label="variant & size">
            <div className="demo-row">
              <GlassSegmented size="sm" value={variant} onChange={(v) => setVariant(v as GlassAlertVariant)} options={[{ value: 'tinted', label: 'tinted' }, { value: 'solid', label: 'solid' }]} />
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSwitch size="sm" label="closable" checked={closable} onCheckedChange={setClosable} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function ProgressPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [value, setValue] = useState(68)
  const [tone, setTone] = useState<GlassProgressTone>('info')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [indeterminate, setIndeterminate] = useState(false)

  const code = `<GlassProgress label="上传进度"${indeterminate ? '' : ` value={${value}}`} tone="${tone}" size="${size}" />`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <div style={{ width: '100%' }}>
          <GlassProgress label="上传进度" value={indeterminate ? undefined : value} tone={tone} size={size} />
        </div>
      }
      controls={
        <>
          <GlassSlider label="value" min={0} max={100} value={value} onValueChange={setValue} formatValue={(v) => `${v}%`} disabled={indeterminate} />
          <ControlRow label="tone">
            <GlassSegmented size="sm" value={tone} onChange={(v) => setTone(v as GlassProgressTone)} options={[{ value: 'neutral', label: 'neutral' }, { value: 'info', label: 'info' }, { value: 'success', label: 'success' }, { value: 'warning', label: 'warning' }, { value: 'danger', label: 'danger' }]} />
          </ControlRow>
          <ControlRow label="size & 模式">
            <div className="demo-row">
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSwitch size="sm" label="不确定状态" checked={indeterminate} onCheckedChange={setIndeterminate} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function StatisticPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [trend, setTrend] = useState<GlassStatisticTrend>('up')
  const [variant, setVariant] = useState<GlassVariant | 'plain'>('thick')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [loading, setLoading] = useState(false)

  const label = trend === 'up' ? '+18.6%' : trend === 'down' ? '-4.2%' : '0.0%'
  const code = `<GlassStatistic title="周活请求量" value={94820} suffix="req/s" trend="${trend}" trendLabel="${label}" variant="${variant}" size="${size}"${loading ? ' loading' : ''} />`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <div style={{ width: '100%', maxWidth: 320 }}>
          <GlassStatistic title="周活请求量" value={94820} suffix="req/s" trend={trend} trendLabel={label} variant={variant} size={size} loading={loading} description="来自 24 个边缘节点实时汇聚" />
        </div>
      }
      controls={
        <>
          <ControlRow label="trend">
            <GlassSegmented size="sm" value={trend} onChange={(v) => setTrend(v as GlassStatisticTrend)} options={[{ value: 'up', label: 'up' }, { value: 'down', label: 'down' }, { value: 'flat', label: 'flat' }]} />
          </ControlRow>
          <ControlRow label="variant">
            <GlassSegmented size="sm" value={variant} onChange={(v) => setVariant(v as GlassVariant | 'plain')} options={[{ value: 'regular', label: 'regular' }, { value: 'thick', label: 'thick' }, { value: 'solid', label: 'solid' }, { value: 'plain', label: 'plain' }]} />
          </ControlRow>
          <ControlRow label="size & loading">
            <div className="demo-row">
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSwitch size="sm" label="loading" checked={loading} onCheckedChange={setLoading} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function ResultPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [status, setStatus] = useState<GlassResultStatus>('success')
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('sm')

  const code = `<GlassResult status="${status}" size="${size}" title="操作状态：${status}" subTitle="可根据业务返回动态切换结果页图标与操作区。" />`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <div style={{ width: '100%' }}>
          <GlassResult
            status={status}
            size={size}
            title={`操作状态：${status}`}
            subTitle="可根据业务返回动态切换结果页图标、色调与恢复操作。"
            extra={<GlassButton size="sm" variant="filled">主要操作</GlassButton>}
          />
        </div>
      }
      controls={
        <>
          <ControlRow label="status">
            <GlassSegmented size="sm" value={status} onChange={(v) => setStatus(v as GlassResultStatus)} options={[{ value: 'success', label: 'success' }, { value: 'info', label: 'info' }, { value: 'warning', label: 'warning' }, { value: 'error', label: 'error' }, { value: '404', label: '404' }, { value: '500', label: '500' }]} />
          </ControlRow>
          <ControlRow label="size">
            <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
          </ControlRow>
        </>
      }
    />
  )
}

function SpinPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [tone, setTone] = useState<'accent' | 'neutral'>('accent')
  const [spinning, setSpinning] = useState(true)

  const code = `<GlassSpin spinning={${spinning}} size="${size}" tone="${tone}" tip="数据同步中…" />`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={<GlassSpin spinning={spinning} size={size} tone={tone} tip="数据同步中…" />}
      controls={
        <>
          <ControlRow label="size & tone">
            <div className="demo-row">
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSegmented size="sm" value={tone} onChange={(v) => setTone(v as 'accent' | 'neutral')} options={[{ value: 'accent', label: 'accent' }, { value: 'neutral', label: 'neutral' }]} />
              <GlassSwitch size="sm" label="spinning" checked={spinning} onCheckedChange={setSpinning} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function BadgePlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [count, setCount] = useState(12)
  const [tone, setTone] = useState<GlassBadgeTone>('danger')
  const [dot, setDot] = useState(false)

  const code = `<GlassBadge ${dot ? 'dot label="有新消息"' : `content={${count}}`} tone="${tone}">\n  <GlassButton size="sm">通知中心</GlassButton>\n</GlassBadge>`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <GlassBadge dot={dot} content={dot ? undefined : count} tone={tone} label={dot ? '有新消息' : undefined}>
          <GlassButton size="sm">通知中心</GlassButton>
        </GlassBadge>
      }
      controls={
        <>
          <GlassSlider label="content" min={0} max={120} value={count} onValueChange={setCount} disabled={dot} />
          <ControlRow label="tone & dot">
            <div className="demo-row">
              <GlassSegmented size="sm" value={tone} onChange={(v) => setTone(v as GlassBadgeTone)} options={[{ value: 'neutral', label: 'neutral' }, { value: 'accent', label: 'accent' }, { value: 'success', label: 'success' }, { value: 'warning', label: 'warning' }, { value: 'danger', label: 'danger' }]} />
              <GlassSwitch size="sm" label="dot 模式" checked={dot} onCheckedChange={setDot} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function AvatarPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [size, setSize] = useState<Exclude<GlassAvatarSize, number>>('md')
  const [shape, setShape] = useState<GlassAvatarShape>('circle')
  const [status, setStatus] = useState<GlassAvatarStatus>('online')

  const code = `<GlassAvatar name="Alice Lin" size="${size}" shape="${shape}" status="${status}" />`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={<GlassAvatar name="Alice Lin" size={size} shape={shape} status={status} />}
      controls={
        <>
          <ControlRow label="size & shape">
            <div className="demo-row">
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSegmented size="sm" value={shape} onChange={(v) => setShape(v as GlassAvatarShape)} options={[{ value: 'circle', label: 'circle' }, { value: 'square', label: 'square' }]} />
            </div>
          </ControlRow>
          <ControlRow label="status">
            <GlassSegmented size="sm" value={status} onChange={(v) => setStatus(v as GlassAvatarStatus)} options={[{ value: 'online', label: 'online' }, { value: 'busy', label: 'busy' }, { value: 'away', label: 'away' }, { value: 'offline', label: 'offline' }]} />
          </ControlRow>
        </>
      }
    />
  )
}

function InputPlayground({ backdrop }: { backdrop: StageBackdrop }) {
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [hasError, setHasError] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const code = `<GlassInput label="API 端点" size="${size}" placeholder="https://api.glass.dev"${hasError ? ' error="请输入合法的 HTTPS 地址"' : ' hint="用于实时拉取设计 Token"'}${disabled ? ' disabled' : ''} />`

  return (
    <PlaygroundShell
      backdrop={backdrop}
      code={code}
      preview={
        <div style={{ width: '100%', maxWidth: 360 }}>
          <GlassInput
            label="API 端点"
            size={size}
            placeholder="https://api.glass.dev"
            hint={hasError ? undefined : '用于实时拉取设计 Token'}
            error={hasError ? '请输入合法的 HTTPS 地址' : undefined}
            disabled={disabled}
          />
        </div>
      }
      controls={
        <>
          <ControlRow label="size & 状态">
            <div className="demo-row">
              <GlassSegmented size="sm" value={size} onChange={(v) => setSize(v as 'sm' | 'md' | 'lg')} options={[{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }, { value: 'lg', label: 'lg' }]} />
              <GlassSwitch size="sm" label="error" checked={hasError} onCheckedChange={setHasError} />
              <GlassSwitch size="sm" label="disabled" checked={disabled} onCheckedChange={setDisabled} />
            </div>
          </ControlRow>
        </>
      }
    />
  )
}

function PlaygroundShell({
  backdrop,
  preview,
  controls,
  code,
}: {
  backdrop: StageBackdrop
  preview: React.ReactNode
  controls: React.ReactNode
  code: string
}) {
  return (
    <div className="props-playground">
      <div className={join('props-playground-stage', `demo-stage-canvas-${backdrop}`)}>
        {preview}
      </div>
      <div className="props-playground-controls">{controls}</div>
      <div className="props-playground-code">
        <Code>{code}</Code>
      </div>
    </div>
  )
}

export function PropsPlayground({ id, backdrop }: { id: ComponentId; backdrop: StageBackdrop }) {
  if (id === 'button') return <ButtonPlayground backdrop={backdrop} />
  if (id === 'card') return <CardPlayground backdrop={backdrop} />
  if (id === 'tag') return <TagPlayground backdrop={backdrop} />
  if (id === 'alert') return <AlertPlayground backdrop={backdrop} />
  if (id === 'progress') return <ProgressPlayground backdrop={backdrop} />
  if (id === 'statistic') return <StatisticPlayground backdrop={backdrop} />
  if (id === 'result') return <ResultPlayground backdrop={backdrop} />
  if (id === 'spin') return <SpinPlayground backdrop={backdrop} />
  if (id === 'badge') return <BadgePlayground backdrop={backdrop} />
  if (id === 'avatar') return <AvatarPlayground backdrop={backdrop} />
  if (id === 'input') return <InputPlayground backdrop={backdrop} />
  return null
}
