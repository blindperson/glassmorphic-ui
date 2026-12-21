'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassCard,
  GlassProvider,
  GlassSwitch,
  GlassTag,
  GlassText,
  useGlass,
  type GlassTheme,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

function GlassStatusBadge() {
  const { theme, reduceTransparency } = useGlass()
  return (
    <GlassCard variant="regular" size="sm">
      <div className="demo-row">
        <GlassTag tone="accent">theme: {theme}</GlassTag>
        <GlassTag tone={reduceTransparency ? 'warning' : 'success'}>
          reduceTransparency: {String(reduceTransparency)}
        </GlassTag>
      </div>
    </GlassCard>
  )
}

export function UseGlassDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="读取最近的 GlassProvider 上下文"
        description="useGlass() 返回最近的 GlassProvider 状态；切换页面顶部主题或透明降级按钮可观察数值实时同步。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassTag, useGlass } from "@glassmorphic-ui/react"

export function ThemeInspector() {
  const { theme, reduceTransparency } = useGlass()
  return (
    <GlassCard variant="regular" size="sm">
      <GlassTag tone="accent">theme: {theme}</GlassTag>
      <GlassTag tone={reduceTransparency ? "warning" : "success"}>
        reduceTransparency: {String(reduceTransparency)}
      </GlassTag>
    </GlassCard>
  )
}`}
      >
        <GlassStatusBadge />
      </DemoCase>

      <DemoCase
        title="嵌套 Provider 局部覆盖"
        description="在子树中重新包裹 GlassProvider 时，内部组件调用 useGlass() 会读取最近一层配置，不影响外部。"
        backdrop={backdrop}
        code={`import { GlassProvider, useGlass } from "@glassmorphic-ui/react"

function Reader() {
  const { theme, reduceTransparency } = useGlass()
  return <span>{theme} / {String(reduceTransparency)}</span>
}

export function NestedProviderDemo() {
  return (
    <GlassProvider theme="light" reduceTransparency>
      <Reader />
    </GlassProvider>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 16 }}>
          <div className="demo-stack" style={{ width: 'auto' }}>
            <GlassText variant="label" tone="muted">站点当前上下文</GlassText>
            <GlassStatusBadge />
          </div>
          <div className="demo-stack" style={{ width: 'auto' }}>
            <GlassText variant="label" tone="muted">局部覆盖（light + 降透明）</GlassText>
            <GlassProvider theme="light" reduceTransparency style={{ minHeight: 'auto', borderRadius: 16 }}>
              <GlassStatusBadge />
            </GlassProvider>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function ProviderDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [localTheme, setLocalTheme] = useState<GlassTheme>('dark')
  const [localReduce, setLocalReduce] = useState(false)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="独立子树主题与降透明作用域"
        description="GlassProvider 为子树注入语义 CSS Token，并将 theme 与 reduceTransparency 自动同步给内部 Portal 浮层。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassProvider, GlassSwitch, type GlassTheme } from "@glassmorphic-ui/react"

export function ScopedProviderDemo() {
  const [theme, setTheme] = useState<GlassTheme>("dark")
  const [reduce, setReduce] = useState(false)

  return (
    <GlassProvider theme={theme} reduceTransparency={reduce}>
      <GlassCard variant="thick">
        <GlassSwitch label="降低透明度" checked={reduce} onCheckedChange={setReduce} />
        <GlassButton variant="filled" onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}>
          切换为 {theme === "dark" ? "Light" : "Dark"}
        </GlassButton>
      </GlassCard>
    </GlassProvider>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant={localTheme === 'light' ? 'filled' : 'ghost'} onClick={() => setLocalTheme('light')}>子树 Light</GlassButton>
            <GlassButton size="sm" variant={localTheme === 'dark' ? 'filled' : 'ghost'} onClick={() => setLocalTheme('dark')}>子树 Dark</GlassButton>
            <GlassSwitch label="子树降低透明度" checked={localReduce} onCheckedChange={setLocalReduce} />
          </div>
          <GlassProvider
            theme={localTheme}
            reduceTransparency={localReduce}
            style={{ minHeight: 'auto', padding: 18, borderRadius: 18 }}
          >
            <GlassCard variant="thick" size="md">
              <div className="demo-stack">
                <GlassText as="strong" variant="heading">局部作用域预览</GlassText>
                <GlassText tone="muted">
                  当前子树主题：<code>{localTheme}</code> · 降低透明度：<code>{String(localReduce)}</code>
                </GlassText>
                <div className="demo-row">
                  <GlassButton variant="filled" size="sm">主要操作</GlassButton>
                  <GlassButton size="sm">次要操作</GlassButton>
                  <GlassTag tone="accent">Token 自动生效</GlassTag>
                </div>
              </div>
            </GlassCard>
          </GlassProvider>
        </div>
      </DemoCase>
    </div>
  )
}

export function TextDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="排版层级与语义元素分离"
        description="as 控制实际 DOM 语义标签（h1~h6、p、span），variant 独立控制字号与字重，两者互不耦合。"
        backdrop={backdrop}
        code={`import { GlassText } from "@glassmorphic-ui/react"

export function TextHierarchyDemo() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <GlassText as="h2" variant="title">Material Typography</GlassText>
      <GlassText as="h3" variant="heading">清晰层级优先于装饰</GlassText>
      <GlassText as="p" variant="body">正文保持舒适行高与稳定对比度，适配亮暗主题。</GlassText>
      <GlassText variant="label" tone="muted">SECTION LABEL</GlassText>
      <GlassText variant="caption" tone="muted">辅助说明与元数据注脚</GlassText>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 10 }}>
          <GlassText as="h2" variant="title">Material Typography</GlassText>
          <GlassText as="h3" variant="heading">清晰层级优先于装饰</GlassText>
          <GlassText as="p" variant="body">正文保持舒适行高与稳定对比度，在明暗主题与复杂背景下都保持稳定可读。</GlassText>
          <GlassText variant="label" tone="muted">SECTION LABEL</GlassText>
          <GlassText variant="caption" tone="muted">辅助说明与元数据注脚</GlassText>
        </div>
      </DemoCase>

      <DemoCase
        title="语义色调与特色光效"
        description="支持 default / muted / accent / success / danger 色调，以及 gradient / glow / shimmer 特效（降透明与减少动效下自动降级）。"
        backdrop={backdrop}
        code={`import { GlassText } from "@glassmorphic-ui/react"

export function TextEffectsDemo() {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <GlassText as="h2" variant="title" effect="shimmer">Depth without the weight.</GlassText>
      <GlassText variant="heading" tone="accent" effect="glow">环境光正在穿过文字</GlassText>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <GlassText variant="label" tone="default">Default</GlassText>
        <GlassText variant="label" tone="muted">Muted</GlassText>
        <GlassText variant="label" tone="accent">Accent</GlassText>
        <GlassText variant="label" tone="success">Success</GlassText>
        <GlassText variant="label" tone="danger">Danger</GlassText>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 12 }}>
          <GlassText as="h2" variant="title" effect="shimmer">Depth without the weight.</GlassText>
          <GlassText variant="heading" tone="accent" effect="glow">环境光正在穿过文字</GlassText>
          <div className="demo-row">
            <GlassText variant="label" tone="default">Default</GlassText>
            <GlassText variant="label" tone="muted">Muted</GlassText>
            <GlassText variant="label" tone="accent">Accent</GlassText>
            <GlassText variant="label" tone="success">Success</GlassText>
            <GlassText variant="label" tone="danger">Danger</GlassText>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function TagDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const initialTags = ['React', 'TypeScript', 'A11y', 'Tokens']
  const [tags, setTags] = useState(initialTags)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="语义色调与三种表面强度"
        description="提供 neutral / accent / success / warning / danger 五种色调与 tinted / outline / solid 三档表面强度，亮暗主题均具备高对比度。"
        backdrop={backdrop}
        code={`import { GlassTag } from "@glassmorphic-ui/react"

export function TagTonesDemo() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <GlassTag tone="neutral">Neutral</GlassTag>
        <GlassTag tone="accent">New</GlassTag>
        <GlassTag tone="success">Stable</GlassTag>
        <GlassTag tone="warning">Beta</GlassTag>
        <GlassTag tone="danger">Deprecated</GlassTag>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <GlassTag variant="tinted" tone="accent">Tinted</GlassTag>
        <GlassTag variant="outline" tone="accent">Outline</GlassTag>
        <GlassTag variant="solid" tone="accent">Solid</GlassTag>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassTag tone="neutral">Neutral</GlassTag>
            <GlassTag tone="accent">New</GlassTag>
            <GlassTag tone="success">Stable</GlassTag>
            <GlassTag tone="warning">Beta</GlassTag>
            <GlassTag tone="danger">Deprecated</GlassTag>
          </div>
          <div className="demo-row">
            <GlassTag variant="tinted" tone="accent">Tinted</GlassTag>
            <GlassTag variant="outline" tone="accent">Outline</GlassTag>
            <GlassTag variant="solid" tone="accent">Solid</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸与可关闭标签"
        description="closable 渲染带扩展触控区域与自定义 closeLabel 的原生关闭按钮。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTag } from "@glassmorphic-ui/react"

const initial = ["React", "TypeScript", "A11y", "Tokens"]

export function ClosableTagDemo() {
  const [tags, setTags] = useState(initial)
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
      {tags.map((tag) => (
        <GlassTag
          key={tag}
          closable
          closeLabel={\`移除 \${tag}\`}
          onClose={() => setTags((prev) => prev.filter((item) => item !== tag))}
        >
          {tag}
        </GlassTag>
      ))}
      {tags.length < initial.length && (
        <GlassButton size="sm" variant="ghost" onClick={() => setTags(initial)}>重置标签</GlassButton>
      )}
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassTag size="sm">Small</GlassTag>
            <GlassTag size="md">Medium</GlassTag>
            <GlassTag size="lg">Large</GlassTag>
          </div>
          <div className="demo-row">
            {tags.map((tag) => (
              <GlassTag
                key={tag}
                tone="accent"
                closable
                closeLabel={`移除 ${tag}`}
                onClose={() => setTags((prev) => prev.filter((item) => item !== tag))}
              >
                {tag}
              </GlassTag>
            ))}
            {tags.length < initialTags.length && (
              <GlassButton size="sm" variant="ghost" onClick={() => setTags(initialTags)}>重置标签</GlassButton>
            )}
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function CardDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const variants = [
    { id: 'thin', blur: '12px', fill: '9%', usage: '轻量浮层' },
    { id: 'regular', blur: '20px', fill: '15%', usage: '默认内容卡片' },
    { id: 'thick', blur: '32px', fill: '23%', usage: '高可读性面板' },
    { id: 'bar', blur: '24px', fill: '18%', usage: '导航与工具栏' },
    { id: 'solid', blur: 'None', fill: 'Solid', usage: '透明度降级' },
  ] as const

  return (
    <div className="demo-case-list">
      <DemoCase
        title="五档玻璃材质层级"
        description="切换顶部预览画布（透明棋盘格 / 业务纯底 / 复杂彩底），直观对比 thin 到 solid 的模糊半径与填充不透明度。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassText } from "@glassmorphic-ui/react"

const variants = ["thin", "regular", "thick", "bar", "solid"] as const

export function CardVariantsDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
      {variants.map((variant) => (
        <GlassCard key={variant} variant={variant} interactive>
          <GlassText variant="label" tone="accent">{variant}</GlassText>
          <GlassText as="p" tone="muted">观察背景穿透表面时的清晰度与扩散范围。</GlassText>
        </GlassCard>
      ))}
    </div>
  )
}`}
      >
        <div className="card-variant-grid" style={{ width: '100%' }}>
          {variants.map((item) => (
            <GlassCard key={item.id} variant={item.id} interactive className="variant-card">
              <div className="variant-card-head"><GlassText variant="label" tone="accent">{item.id}</GlassText><span>{item.usage}</span></div>
              <GlassText as="strong" variant="heading">GlassCard</GlassText>
              <p>观察背景色块穿过表面时的清晰度与扩散范围。</p>
              <dl><div><dt>Blur</dt><dd>{item.blur}</dd></div><div><dt>Fill</dt><dd>{item.fill}</dd></div></dl>
            </GlassCard>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="尺寸、圆角与边缘高光控制"
        description="通过 size 与 radius 调整内边距和圆角；传入 edgeHighlight={false} 可关闭顶部内发光高光。"
        backdrop={backdrop}
        code={`import { GlassCard } from "@glassmorphic-ui/react"

export function CardOptionsDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <GlassCard size="sm" radius="sm"><b>SM · radius sm</b></GlassCard>
      <GlassCard size="md" radius="md" edgeHighlight={false}><b>MD · 无边缘高光</b></GlassCard>
      <GlassCard size="lg" radius="xl" interactive><b>LG · xl · interactive</b></GlassCard>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassCard size="sm" radius="sm"><b>SM · radius sm</b></GlassCard>
          <GlassCard size="md" radius="md" edgeHighlight={false}><b>MD · 无边缘高光</b></GlassCard>
          <GlassCard size="lg" radius="xl" interactive><b>LG · xl · interactive</b></GlassCard>
        </div>
      </DemoCase>
    </div>
  )
}

export function ButtonDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [submitting, setSubmitting] = useState(false)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="视觉变体、危险态与禁用状态"
        description="支持 filled / tinted / ghost 三种视觉优先级，可叠加 danger 与原生 disabled。"
        backdrop={backdrop}
        code={`import { GlassButton } from "@glassmorphic-ui/react"

export function ButtonVariantsDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton variant="filled">主要操作</GlassButton>
      <GlassButton variant="tinted">次要操作</GlassButton>
      <GlassButton variant="ghost">幽灵按钮</GlassButton>
      <GlassButton variant="filled" danger>危险填充</GlassButton>
      <GlassButton variant="tinted" danger>危险次要</GlassButton>
      <GlassButton disabled>禁用按钮</GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled">主要操作</GlassButton>
          <GlassButton variant="tinted">次要操作</GlassButton>
          <GlassButton variant="ghost">幽灵按钮</GlassButton>
          <GlassButton variant="filled" danger>危险填充</GlassButton>
          <GlassButton variant="tinted" danger>危险次要</GlassButton>
          <GlassButton disabled>禁用按钮</GlassButton>
        </div>
      </DemoCase>

      <DemoCase
        title="尺寸、前置图标与加载状态"
        description="loading 自动设置 aria-busy 并禁用按钮，防止重复提交；减少动效偏好下停止旋转动画。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton } from "@glassmorphic-ui/react"

export function ButtonLoadingDemo() {
  const [loading, setLoading] = useState(false)

  const submit = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <GlassButton size="sm" icon="✦">小尺寸</GlassButton>
      <GlassButton size="md" icon="✦">中尺寸</GlassButton>
      <GlassButton size="lg" icon="✦">大尺寸</GlassButton>
      <GlassButton variant="filled" loading={loading} onClick={submit}>
        {loading ? "提交中…" : "点击模拟提交"}
      </GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" icon="✦">小尺寸</GlassButton>
            <GlassButton size="md" icon="✦">中尺寸</GlassButton>
            <GlassButton size="lg" icon="✦">大尺寸</GlassButton>
          </div>
          <div className="demo-row">
            <GlassButton loading>加载中</GlassButton>
            <GlassButton variant="filled" loading={submitting} onClick={() => { setSubmitting(true); window.setTimeout(() => setSubmitting(false), 1500) }}>
              {submitting ? '提交中…' : '点击模拟提交'}
            </GlassButton>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}
