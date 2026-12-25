'use client'

import { useState, type CSSProperties, type ElementType, type FormEvent } from 'react'
import {
  GlassButton,
  GlassCard,
  GlassInput,
  GlassModal,
  GlassProvider,
  GlassSwitch,
  GlassTag,
  GlassText,
  GlassTooltip,
  useGlass,
  type GlassButtonVariant,
  type GlassTagSize,
  type GlassTagTone,
  type GlassTagVariant,
  type GlassTextEffect,
  type GlassTextTone,
  type GlassTextVariant,
  type GlassTheme,
  type GlassVariant,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

function GlassStatusBadge({ label }: { label?: string }) {
  const { theme, reduceTransparency } = useGlass()
  return (
    <GlassCard variant="regular" size="sm">
      <div className="demo-stack" style={{ gap: 8 }}>
        {label && <GlassText variant="caption" tone="muted">{label}</GlassText>}
        <div className="demo-row">
          <GlassTag tone="accent">theme: {theme}</GlassTag>
          <GlassTag tone={reduceTransparency ? 'warning' : 'success'}>
            reduceTransparency: {String(reduceTransparency)}
          </GlassTag>
        </div>
      </div>
    </GlassCard>
  )
}

function AdaptiveGlassSurface() {
  const { theme, reduceTransparency } = useGlass()
  const surfaceVariant: GlassVariant = reduceTransparency ? 'solid' : 'thin'

  return (
    <GlassCard
      variant={surfaceVariant}
      size="md"
      style={{
        boxShadow: reduceTransparency
          ? undefined
          : theme === 'dark'
            ? '0 0 36px rgb(129 227 223 / 20%)'
            : '0 0 28px rgb(15 163 157 / 18%)',
      }}
    >
      <div className="demo-stack" style={{ gap: 8 }}>
        <div className="demo-row">
          <GlassTag variant={reduceTransparency ? 'solid' : 'tinted'} tone={reduceTransparency ? 'warning' : 'accent'}>
            {reduceTransparency ? '高对比实色策略（solid）' : '环境透色策略（thin + 光晕）'}
          </GlassTag>
          <GlassTag variant="outline" tone="neutral">theme: {theme}</GlassTag>
        </div>
        <GlassText as="p" variant="body">
          {reduceTransparency
            ? '检测到 reduceTransparency = true：自动切换为 solid 材质并移除环境光晕，确保文字高对比可读。'
            : '检测到 reduceTransparency = false：启用 thin 轻薄毛玻璃并保留环境光晕装饰。'}
        </GlassText>
      </div>
    </GlassCard>
  )
}

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  )
}

function BookmarkIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  )
}

export function UseGlassDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [nestedTheme, setNestedTheme] = useState<GlassTheme>('light')
  const [nestedReduce, setNestedReduce] = useState(false)
  const [adaptiveReduce, setAdaptiveReduce] = useState(false)
  const [simulateOutside, setSimulateOutside] = useState(true)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="读取当前上下文 theme 与 reduceTransparency"
        description="useGlass() 返回最近一层 GlassProvider 的 { theme, reduceTransparency }；切换站点顶栏主题或降透明开关可观察数值实时同步。"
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
        <GlassStatusBadge label="当前读取自页面根级 GlassProvider" />
      </DemoCase>

      <DemoCase
        title="嵌套局部 Provider 覆盖（暗 / 亮实时切换）"
        description="子树重新包裹 GlassProvider 后，内部 useGlass() 仅响应最近一层配置，不会影响外部节点。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassProvider, GlassSwitch, GlassTag, useGlass, type GlassTheme } from "@glassmorphic-ui/react"

function ContextReader() {
  const { theme, reduceTransparency } = useGlass()
  return (
    <GlassCard variant="regular" size="sm">
      <GlassTag tone="accent">theme: {theme}</GlassTag>
      <GlassTag tone={reduceTransparency ? "warning" : "success"}>
        reduceTransparency: {String(reduceTransparency)}
      </GlassTag>
    </GlassCard>
  )
}

export function NestedContextDemo() {
  const [theme, setTheme] = useState<GlassTheme>("light")
  const [reduce, setReduce] = useState(false)

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
        <GlassButton size="sm" onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}>
          切换子树为 {theme === "light" ? "Dark" : "Light"}
        </GlassButton>
        <GlassSwitch label="子树降透明" checked={reduce} onCheckedChange={setReduce} />
      </div>
      <GlassProvider theme={theme} reduceTransparency={reduce} style={{ minHeight: "auto", borderRadius: 16 }}>
        <ContextReader />
      </GlassProvider>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton
              size="sm"
              variant={nestedTheme === 'light' ? 'filled' : 'ghost'}
              onClick={() => setNestedTheme('light')}
            >
              子树 Light
            </GlassButton>
            <GlassButton
              size="sm"
              variant={nestedTheme === 'dark' ? 'filled' : 'ghost'}
              onClick={() => setNestedTheme('dark')}
            >
              子树 Dark
            </GlassButton>
            <GlassSwitch
              label="子树降低透明度"
              checked={nestedReduce}
              onCheckedChange={setNestedReduce}
            />
          </div>
          <div className="demo-row" style={{ gap: 16, alignItems: 'stretch' }}>
            <GlassStatusBadge label="外部站点上下文（保持不变）" />
            <GlassProvider
              theme={nestedTheme}
              reduceTransparency={nestedReduce}
              style={{ minHeight: 'auto', borderRadius: 18 }}
            >
              <GlassStatusBadge label="嵌套子 Provider 上下文（独立覆盖）" />
            </GlassProvider>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="响应式监听降透明状态并切换渲染策略"
        description="自定义业务组件可通过 useGlass() 监听 reduceTransparency，主动将装饰性 thin 材质与阴影光晕降级为高对比 solid 表面。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCard, GlassProvider, GlassSwitch, GlassTag, GlassText, useGlass } from "@glassmorphic-ui/react"

function AdaptivePanel() {
  const { theme, reduceTransparency } = useGlass()
  return (
    <GlassCard variant={reduceTransparency ? "solid" : "thin"}>
      <GlassTag tone={reduceTransparency ? "warning" : "accent"}>
        {reduceTransparency ? "高对比实色策略" : "环境透色策略"}
      </GlassTag>
      <GlassText as="p" tone="muted">当前主题：{theme}</GlassText>
    </GlassCard>
  )
}

export function AdaptiveRenderDemo() {
  const [reduce, setReduce] = useState(false)
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassSwitch label="模拟用户开启降低透明度" checked={reduce} onCheckedChange={setReduce} />
      <GlassProvider reduceTransparency={reduce} style={{ minHeight: "auto" }}>
        <AdaptivePanel />
      </GlassProvider>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch
              label="开启子树 reduceTransparency"
              checked={adaptiveReduce}
              onCheckedChange={setAdaptiveReduce}
            />
          </div>
          <GlassProvider
            theme="dark"
            reduceTransparency={adaptiveReduce}
            style={{ minHeight: 'auto', borderRadius: 22 }}
          >
            <AdaptiveGlassSurface />
          </GlassProvider>
        </div>
      </DemoCase>

      <DemoCase
        title="Provider 外默认回退行为"
        description="useGlass() 内部通过 createContext({ theme: 'light', reduceTransparency: false }) 提供安全默认值，组件脱离 GlassProvider 挂载时不会抛错。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassTag, GlassText, useGlass } from "@glassmorphic-ui/react"

// 即使未包裹 GlassProvider，useGlass() 仍返回 { theme: "light", reduceTransparency: false }
export function StandaloneConsumer() {
  const { theme, reduceTransparency } = useGlass()

  return (
    <GlassCard variant="regular" size="sm">
      <GlassText variant="label" tone="muted">DEFAULT CONTEXT FALLBACK</GlassText>
      <GlassTag tone="accent">theme: {theme}</GlassTag>
      <GlassTag tone="success">reduceTransparency: {String(reduceTransparency)}</GlassTag>
    </GlassCard>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton
              size="sm"
              variant={simulateOutside ? 'filled' : 'ghost'}
              onClick={() => setSimulateOutside(true)}
            >
              无 Provider 默认回退值
            </GlassButton>
            <GlassButton
              size="sm"
              variant={!simulateOutside ? 'filled' : 'ghost'}
              onClick={() => setSimulateOutside(false)}
            >
              显式包裹 dark Provider
            </GlassButton>
          </div>
          {simulateOutside ? (
            <GlassProvider theme="light" reduceTransparency={false} style={{ minHeight: 'auto', borderRadius: 18 }}>
              <GlassCard variant="regular" size="md">
                <div className="demo-stack" style={{ gap: 8 }}>
                  <GlassText variant="label" tone="muted">DEFAULT CONTEXT VALUE</GlassText>
                  <div className="demo-row">
                    <GlassTag tone="accent">theme: &apos;light&apos;</GlassTag>
                    <GlassTag tone="success">reduceTransparency: false</GlassTag>
                  </div>
                  <GlassText variant="caption" tone="muted">
                    组件脱离 GlassProvider 独立渲染（如单元测试、微前端子应用）时，Hook 始终返回上述默认值而不抛出异常。
                  </GlassText>
                </div>
              </GlassCard>
            </GlassProvider>
          ) : (
            <GlassProvider theme="dark" reduceTransparency={false} style={{ minHeight: 'auto', borderRadius: 18 }}>
              <GlassStatusBadge label="已由 GlassProvider(theme='dark') 接管上下文" />
            </GlassProvider>
          )}
        </div>
      </DemoCase>
    </div>
  )
}

export function ProviderDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [reduceCompare, setReduceCompare] = useState(false)
  const [portalModalOpen, setPortalModalOpen] = useState(false)
  const [accentKey, setAccentKey] = useState<'default' | 'violet' | 'amber' | 'rose'>('violet')

  const accentPresets: Record<'default' | 'violet' | 'amber' | 'rose', { label: string; accent?: string; fill?: string }> = {
    default: { label: '默认青绿' },
    violet: { label: '曜石紫', accent: '#8b74ff', fill: '#c8beff' },
    amber: { label: '琥珀金', accent: '#e59a24', fill: '#ffd894' },
    rose: { label: '珊瑚红', accent: '#e8507a', fill: '#ffbfd0' },
  }

  const activePreset = accentPresets[accentKey]
  const customTokenStyle: CSSProperties = activePreset.accent
    ? ({
        minHeight: 'auto',
        padding: 18,
        borderRadius: 18,
        '--gm-accent-override': activePreset.accent,
        '--gm-accent-fill-override': activePreset.fill,
      } as CSSProperties)
    : { minHeight: 'auto', padding: 18, borderRadius: 18 }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="theme='light' 与 theme='dark' 并排对比"
        description="GlassProvider 在各自子树独立注入亮暗语义 Token，同一页面可同时并排呈现两种主题。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassCard, GlassProvider, GlassTag, GlassText } from "@glassmorphic-ui/react"

export function DualThemeDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
      <GlassProvider theme="light" style={{ minHeight: "auto" }}>
        <GlassCard variant="thick">
          <GlassText variant="heading">Light 作用域</GlassText>
          <GlassText as="p" tone="muted">高明度透底与深墨色正文，保持高对比。</GlassText>
          <GlassButton variant="filled" size="sm">亮色主按钮</GlassButton>
        </GlassCard>
      </GlassProvider>
      <GlassProvider theme="dark" style={{ minHeight: "auto" }}>
        <GlassCard variant="thick">
          <GlassText variant="heading">Dark 作用域</GlassText>
          <GlassText as="p" tone="muted">深蓝透底与柔光描边，适配暗环境。</GlassText>
          <GlassButton variant="filled" size="sm">暗色主按钮</GlassButton>
        </GlassCard>
      </GlassProvider>
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, width: '100%' }}>
          <GlassProvider theme="light" style={{ minHeight: 'auto', borderRadius: 22 }}>
            <GlassCard variant="thick" size="md">
              <div className="demo-stack" style={{ gap: 10 }}>
                <div className="demo-row">
                  <GlassText as="strong" variant="heading">Light 主题</GlassText>
                  <GlassTag tone="accent">theme=&quot;light&quot;</GlassTag>
                </div>
                <GlassText as="p" tone="muted">亮色语义 Token 自动配置高对比墨色字体与冷白玻璃边线。</GlassText>
                <div className="demo-row">
                  <GlassButton variant="filled" size="sm">主要操作</GlassButton>
                  <GlassButton variant="tinted" size="sm">次要操作</GlassButton>
                </div>
              </div>
            </GlassCard>
          </GlassProvider>

          <GlassProvider theme="dark" style={{ minHeight: 'auto', borderRadius: 22 }}>
            <GlassCard variant="thick" size="md">
              <div className="demo-stack" style={{ gap: 10 }}>
                <div className="demo-row">
                  <GlassText as="strong" variant="heading">Dark 主题</GlassText>
                  <GlassTag tone="accent">theme=&quot;dark&quot;</GlassTag>
                </div>
                <GlassText as="p" tone="muted">暗色语义 Token 自动切换深海蓝填充与柔和顶部边缘高光。</GlassText>
                <div className="demo-row">
                  <GlassButton variant="filled" size="sm">主要操作</GlassButton>
                  <GlassButton variant="tinted" size="sm">次要操作</GlassButton>
                </div>
              </div>
            </GlassCard>
          </GlassProvider>
        </div>
      </DemoCase>

      <DemoCase
        title="reduceTransparency 透明与实色降级实时对比"
        description="开启 reduceTransparency 后自动关闭 backdrop-filter 并回退至实色表面 Token，保障视障及低性能设备可读性。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassProvider, GlassSwitch, GlassTag, GlassText } from "@glassmorphic-ui/react"

export function ReduceTransparencyDemo() {
  const [reduce, setReduce] = useState(false)

  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassSwitch label="切换右侧面板 reduceTransparency" checked={reduce} onCheckedChange={setReduce} />
      <GlassProvider theme="dark" reduceTransparency={reduce} style={{ minHeight: "auto" }}>
        <GlassCard variant="regular">
          <GlassTag tone={reduce ? "warning" : "accent"}>
            {reduce ? "实色降级（无 blur）" : "毛玻璃透色（blur 20px）"}
          </GlassTag>
          <GlassText as="p" tone="muted">在彩底或棋盘格画布下切换开关，对比背景透出差异。</GlassText>
          <GlassButton size="sm" variant="filled">查看控件降级</GlassButton>
        </GlassCard>
      </GlassProvider>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch
              label="实时切换降透明（当前作用于下方交互面板）"
              checked={reduceCompare}
              onCheckedChange={setReduceCompare}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            <GlassProvider theme="dark" reduceTransparency={false} style={{ minHeight: 'auto', borderRadius: 22 }}>
              <GlassCard variant="regular" size="md">
                <div className="demo-stack" style={{ gap: 8 }}>
                  <GlassTag tone="accent">对照：reduceTransparency=false</GlassTag>
                  <GlassText as="strong" variant="heading">常规玻璃表面</GlassText>
                  <GlassText tone="muted">保留 backdrop-filter 模糊与半透明填充。</GlassText>
                </div>
              </GlassCard>
            </GlassProvider>

            <GlassProvider theme="dark" reduceTransparency={reduceCompare} style={{ minHeight: 'auto', borderRadius: 22 }}>
              <GlassCard variant="regular" size="md">
                <div className="demo-stack" style={{ gap: 8 }}>
                  <GlassTag tone={reduceCompare ? 'warning' : 'success'}>
                    交互：reduceTransparency={String(reduceCompare)}
                  </GlassTag>
                  <GlassText as="strong" variant="heading">
                    {reduceCompare ? '已切换为实色降级' : '当前为常规玻璃'}
                  </GlassText>
                  <GlassText tone="muted">
                    {reduceCompare ? '背景不再透出，所有控件使用实底颜色确保最高对比度。' : '切换上方开关查看实色降级对比效果。'}
                  </GlassText>
                </div>
              </GlassCard>
            </GlassProvider>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="局部暗色嵌套与 Portal 浮层主题继承"
        description="在亮色页面中嵌套暗色 GlassProvider，内部的 Tooltip 与挂载至 document.body 的 Modal Portal 会自动继承最近一层 theme。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassModal, GlassProvider, GlassText, GlassTooltip } from "@glassmorphic-ui/react"

export function ScopedPortalDemo() {
  const [open, setOpen] = useState(false)

  return (
    <GlassProvider theme="light" style={{ minHeight: "auto" }}>
      <GlassCard variant="thick">
        <GlassText variant="label" tone="muted">外层 Light 页面区域</GlassText>
        <GlassProvider theme="dark" style={{ minHeight: "auto", marginTop: 12 }}>
          <GlassCard variant="regular">
            <GlassText variant="heading">嵌套 Dark 媒体卡片</GlassText>
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <GlassTooltip content="Tooltip 继承嵌套 Dark 主题">
                <GlassButton size="sm">悬停查看 Tooltip</GlassButton>
              </GlassTooltip>
              <GlassButton size="sm" variant="filled" onClick={() => setOpen(true)}>
                打开 Portal Modal
              </GlassButton>
            </div>
            <GlassModal isOpen={open} onOpenChange={setOpen} title="自动继承 Dark 主题">
              <GlassText as="p">即使通过 Portal 挂载到 body，依然沿用触发处最近的 GlassProvider 主题。</GlassText>
            </GlassModal>
          </GlassCard>
        </GlassProvider>
      </GlassCard>
    </GlassProvider>
  )
}`}
      >
        <GlassProvider theme="light" style={{ minHeight: 'auto', width: '100%', borderRadius: 22 }}>
          <GlassCard variant="thick" size="md">
            <div className="demo-stack" style={{ gap: 12 }}>
              <div className="demo-row">
                <GlassText variant="label" tone="muted">外层 Light 作用域</GlassText>
                <GlassTag tone="neutral">theme=&quot;light&quot;</GlassTag>
              </div>
              <GlassProvider theme="dark" style={{ minHeight: 'auto', borderRadius: 18 }}>
                <GlassCard variant="regular" size="md">
                  <div className="demo-stack" style={{ gap: 10 }}>
                    <div className="demo-row">
                      <GlassText as="strong" variant="heading">嵌套 Dark 卡片区</GlassText>
                      <GlassTag tone="accent">theme=&quot;dark&quot;</GlassTag>
                    </div>
                    <GlassText tone="muted">
                      内部 Tooltip 与通过 Portal 挂载至 document.body 的 Modal 会自动读取此处 Dark 上下文。
                    </GlassText>
                    <div className="demo-row">
                      <GlassTooltip content="自动继承暗色局部作用域样式">
                        <GlassButton size="sm">悬停 / 聚焦 Tooltip</GlassButton>
                      </GlassTooltip>
                      <GlassButton size="sm" variant="filled" onClick={() => setPortalModalOpen(true)}>
                        打开暗色 Portal Modal
                      </GlassButton>
                    </div>
                    <GlassModal
                      isOpen={portalModalOpen}
                      onOpenChange={setPortalModalOpen}
                      title="Portal 自动继承 Dark 主题"
                      size="sm"
                      footer={(
                        <GlassButton size="sm" variant="filled" onClick={() => setPortalModalOpen(false)}>
                          我知道了
                        </GlassButton>
                      )}
                    >
                      <GlassText as="p" tone="muted">
                        本对话框通过 React Portal 挂载于 body 顶层，但内部自动调用 useGlass() 同步了嵌套 GlassProvider 的 dark 主题。
                      </GlassText>
                    </GlassModal>
                  </div>
                </GlassCard>
              </GlassProvider>
            </div>
          </GlassCard>
        </GlassProvider>
      </DemoCase>

      <DemoCase
        title="自定义 style 覆盖局部 Token（--gm-accent-override）"
        description="通过 GlassProvider 的 style 传入 --gm-accent-override 与 --gm-accent-fill-override，可在局部作用域定制品牌强调色而不污染全局。"
        backdrop={backdrop}
        code={`import type { CSSProperties } from "react"
import { GlassButton, GlassCard, GlassProvider, GlassSwitch, GlassText } from "@glassmorphic-ui/react"

export function CustomTokenProviderDemo() {
  const brandStyle = {
    "--gm-accent-override": "#8b74ff",
    "--gm-accent-fill-override": "#c8beff",
  } as CSSProperties

  return (
    <GlassProvider theme="dark" style={brandStyle}>
      <GlassCard variant="thick">
        <GlassText variant="label" tone="accent">CUSTOM ACCENT SCOPE</GlassText>
        <GlassText as="p" tone="muted">按钮、开关与强调文本同步切换为曜石紫。</GlassText>
        <GlassButton variant="filled" size="sm">品牌主按钮</GlassButton>
        <GlassSwitch label="强调色开关" defaultChecked />
      </GlassCard>
    </GlassProvider>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {(['default', 'violet', 'amber', 'rose'] as const).map((key) => (
              <GlassButton
                key={key}
                size="sm"
                variant={accentKey === key ? 'filled' : 'ghost'}
                onClick={() => setAccentKey(key)}
              >
                {accentPresets[key].label}
              </GlassButton>
            ))}
          </div>
          <GlassProvider theme="dark" style={customTokenStyle}>
            <GlassCard variant="thick" size="md">
              <div className="demo-stack" style={{ gap: 10 }}>
                <GlassText variant="label" tone="accent">
                  ACCENT: {activePreset.accent ?? '默认 Token (#81e3df)'}
                </GlassText>
                <GlassText as="strong" variant="heading">局部品牌主题作用域</GlassText>
                <GlassText tone="muted">
                  强调色文字、filled 主按钮与开启态开关均消费 --gm-accent-override 变量。
                </GlassText>
                <div className="demo-row">
                  <GlassButton variant="filled" size="sm">品牌主按钮</GlassButton>
                  <GlassSwitch label="开启态开关" defaultChecked />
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
  const [semanticTag, setSemanticTag] = useState<'h2' | 'h3' | 'p' | 'span' | 'strong'>('h3')
  const [selectedEffect, setSelectedEffect] = useState<GlassTextEffect>('shimmer')

  const variants: Array<{ id: GlassTextVariant; sample: string; note: string }> = [
    { id: 'display', sample: 'Glass UI', note: '超大展示标题' },
    { id: 'title', sample: 'Material Typography', note: '页面主标题' },
    { id: 'heading', sample: '清晰层级优先于装饰', note: '区块标题' },
    { id: 'body', sample: '正文保持舒适行高与稳定对比度，适配亮暗主题与复杂背景。', note: '标准正文' },
    { id: 'label', sample: 'SECTION LABEL', note: '大写标签与眉题' },
    { id: 'caption', sample: '辅助说明与元数据注脚 · 更新于 2 分钟前', note: '说明注脚' },
  ]

  const tones: Array<{ id: GlassTextTone; text: string }> = [
    { id: 'default', text: 'Default — 主要正文与标题文字' },
    { id: 'muted', text: 'Muted — 次级说明与辅助元数据' },
    { id: 'accent', text: 'Accent — 品牌强调与高亮信息' },
    { id: 'success', text: 'Success — 校验通过或部署成功' },
    { id: 'danger', text: 'Danger — 错误警告或危险提示' },
  ]

  const effects: Array<{ id: GlassTextEffect; label: string; desc: string }> = [
    { id: 'none', label: 'none', desc: '常规实色文字' },
    { id: 'gradient', label: 'gradient', desc: '多段线性渐变' },
    { id: 'glow', label: 'glow', desc: '柔和环境光晕' },
    { id: 'shimmer', label: 'shimmer', desc: '流动高光扫过' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="全部 6 档排版层级 variant"
        description="提供 display / title / heading / body / label / caption 六档预设排版层级，涵盖大屏展示到微元信息。"
        backdrop={backdrop}
        code={`import { GlassText } from "@glassmorphic-ui/react"

export function TextVariantsDemo() {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <GlassText variant="display">Glass UI</GlassText>
      <GlassText variant="title">Material Typography</GlassText>
      <GlassText variant="heading">清晰层级优先于装饰</GlassText>
      <GlassText variant="body">正文保持舒适行高与稳定对比度。</GlassText>
      <GlassText variant="label" tone="muted">SECTION LABEL</GlassText>
      <GlassText variant="caption" tone="muted">辅助说明与元数据注脚</GlassText>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 14 }}>
          {variants.map((item) => (
            <div key={item.id} className="demo-stack" style={{ gap: 4 }}>
              <GlassText variant="caption" tone="accent">
                variant=&quot;{item.id}&quot; · {item.note}
              </GlassText>
              <GlassText variant={item.id}>{item.sample}</GlassText>
            </div>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="as 语义标签与视觉层级分离"
        description="as 控制实际渲染的 HTML 标签（h2 / h3 / p / span / strong 等），与视觉 variant 完全正交，保证文档大纲无障碍合规。"
        backdrop={backdrop}
        code={`import { GlassText } from "@glassmorphic-ui/react"

export function SemanticTextDemo() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      {/* 语义为 h2，视觉采用较克制的 label 样式 */}
      <GlassText as="h2" variant="label" tone="accent">RELEASE HIGHLIGHTS</GlassText>
      {/* 语义为 p，视觉采用醒目的 heading 样式 */}
      <GlassText as="p" variant="heading">让大纲层级与设计视觉解耦</GlassText>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {(['h2', 'h3', 'p', 'span', 'strong'] as const).map((tag) => (
              <GlassButton
                key={tag}
                size="sm"
                variant={semanticTag === tag ? 'filled' : 'ghost'}
                onClick={() => setSemanticTag(tag)}
              >
                as=&quot;{tag}&quot;
              </GlassButton>
            ))}
          </div>
          <GlassCard variant="regular" size="md">
            <div className="demo-stack" style={{ gap: 8 }}>
              <GlassTag tone="accent">当前 DOM 元素：&lt;{semanticTag}&gt; · variant=&quot;heading&quot;</GlassTag>
              <GlassText as={semanticTag as ElementType} variant="heading">
                视觉层级保持 heading，语义标签已切换为 &lt;{semanticTag}&gt;
              </GlassText>
              <GlassText as="p" variant="caption" tone="muted">
                例如卡片标题在页面中是三级标题（as=&quot;h3&quot;），但视觉只需使用 variant=&quot;label&quot; 或 variant=&quot;heading&quot;。
              </GlassText>
            </div>
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="全部 5 种语义色调 tone"
        description="提供 default / muted / accent / success / danger 五种高对比语义色调，适配亮暗主题与降低透明度模式。"
        backdrop={backdrop}
        code={`import { GlassText } from "@glassmorphic-ui/react"

export function TextTonesDemo() {
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <GlassText tone="default">Default — 主要正文与标题文字</GlassText>
      <GlassText tone="muted">Muted — 次级说明与辅助元数据</GlassText>
      <GlassText tone="accent">Accent — 品牌强调与高亮信息</GlassText>
      <GlassText tone="success">Success — 校验通过或部署成功</GlassText>
      <GlassText tone="danger">Danger — 错误警告或危险提示</GlassText>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 10 }}>
          {tones.map((item) => (
            <div key={item.id} className="demo-row" style={{ justifyContent: 'space-between', width: '100%' }}>
              <GlassText variant="body" tone={item.id}>{item.text}</GlassText>
              <GlassTag size="sm" variant="outline" tone="neutral">tone=&quot;{item.id}&quot;</GlassTag>
            </div>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="全部 4 种文字特效 effect 实时切换对比"
        description="支持 none / gradient / glow / shimmer 四种光效；在 reduceTransparency 或 prefers-reduced-motion 偏好下自动平稳降级。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassText, type GlassTextEffect } from "@glassmorphic-ui/react"

export function TextEffectDemo() {
  const [effect, setEffect] = useState<GlassTextEffect>("shimmer")

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {(["none", "gradient", "glow", "shimmer"] as const).map((item) => (
          <GlassButton
            key={item}
            size="sm"
            variant={effect === item ? "filled" : "ghost"}
            onClick={() => setEffect(item)}
          >
            {item}
          </GlassButton>
        ))}
      </div>
      <GlassText as="p" variant="title" tone={effect === "glow" ? "accent" : "default"} effect={effect}>
        Depth without the weight.
      </GlassText>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {effects.map((item) => (
              <GlassButton
                key={item.id}
                size="sm"
                variant={selectedEffect === item.id ? 'filled' : 'ghost'}
                onClick={() => setSelectedEffect(item.id)}
              >
                effect=&quot;{item.label}&quot;
              </GlassButton>
            ))}
          </div>
          <GlassCard variant="regular" size="md">
            <div className="demo-stack" style={{ gap: 6 }}>
              <GlassText variant="caption" tone="muted">
                当前选中：{effects.find((e) => e.id === selectedEffect)?.desc}
              </GlassText>
              <GlassText
                as="p"
                variant="title"
                tone={selectedEffect === 'glow' ? 'accent' : 'default'}
                effect={selectedEffect}
              >
                Depth without the weight.
              </GlassText>
            </div>
          </GlassCard>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
            {effects.map((item) => (
              <GlassCard key={item.id} variant="thin" size="sm">
                <div className="demo-stack" style={{ gap: 4 }}>
                  <GlassText variant="caption" tone="muted">{item.label}</GlassText>
                  <GlassText
                    variant="heading"
                    tone={item.id === 'glow' ? 'accent' : 'default'}
                    effect={item.id}
                  >
                    Glassmorphic
                  </GlassText>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="综合排版卡片组合"
        description="将 GlassText 的层级、色调与光效组合于 thick 材质卡片中，构建具备明确信息主次的产品发布卡片。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassCard, GlassTag, GlassText } from "@glassmorphic-ui/react"

export function EditorialCardDemo() {
  return (
    <GlassCard variant="thick" size="lg">
      <div style={{ display: "grid", gap: 10 }}>
        <GlassText variant="label" tone="accent">DESIGN SYSTEM · V2.4</GlassText>
        <GlassText as="h3" variant="title" effect="gradient">环境取色与可读性契约</GlassText>
        <GlassText as="p" variant="body" tone="muted">
          厚玻璃表面结合高对比语义 Token，让标题、正文与状态说明在复杂动态背景下同样清晰易读。
        </GlassText>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <GlassTag tone="success">WCAG AA 已验证</GlassTag>
          <GlassText variant="caption" tone="muted">支持 Light / Dark / 降低透明度</GlassText>
        </div>
        <div>
          <GlassButton variant="filled" size="sm">阅读设计规范</GlassButton>
        </div>
      </div>
    </GlassCard>
  )
}`}
      >
        <GlassCard variant="thick" size="lg" style={{ width: '100%' }}>
          <div className="demo-stack" style={{ gap: 10 }}>
            <GlassText variant="label" tone="accent">DESIGN SYSTEM · V2.4</GlassText>
            <GlassText as="h3" variant="title" effect="gradient">环境取色与可读性契约</GlassText>
            <GlassText as="p" variant="body" tone="muted">
              厚玻璃表面结合高对比语义 Token，让标题、正文与状态说明在复杂动态背景下同样清晰易读。
            </GlassText>
            <div className="demo-row">
              <GlassTag tone="success">WCAG AA 已验证</GlassTag>
              <GlassText variant="caption" tone="success">无障碍基线通过</GlassText>
              <GlassText variant="caption" tone="muted">· 更新于今日</GlassText>
            </div>
            <div className="demo-row">
              <GlassButton variant="filled" size="sm">阅读设计规范</GlassButton>
              <GlassButton variant="ghost" size="sm">查看更新日志</GlassButton>
            </div>
          </div>
        </GlassCard>
      </DemoCase>

      <DemoCase
        title="单/多行省略（ellipsis）、一键复制（copyable）与行内排版修饰"
        description="支持单行截断、多行 line-clamp、内置剪贴板复制按钮，以及 code / mark / delete / underline / strong 装饰。"
        backdrop={backdrop}
        code={`import { GlassText } from "@glassmorphic-ui/react"

export function TypographyDecoratorDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <GlassText copyable code>pnpm add @glassmorphic-ui/react</GlassText>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <GlassText mark>高亮标记</GlassText>
        <GlassText delete tone="muted">已废弃属性</GlassText>
        <GlassText underline>下划线强调</GlassText>
        <GlassText strong tone="accent">粗体重点</GlassText>
      </div>
      <GlassText as="p" ellipsis tone="muted">
        这是一段超出单行宽度的说明文字，设置 ellipsis 后会自动截断并在尾部显示省略号。
      </GlassText>
      <GlassText as="p" ellipsis={{ rows: 2 }} tone="muted">
        这是一段多行长文描述：Glassmorphic UI 在动态或复杂背景上坚持可读性优先原则，所有正文容器默认推荐 thick 或 solid 材质，并完整支持降低透明度降级与键盘无障碍。
      </GlassText>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassText copyable code>pnpm add @glassmorphic-ui/react</GlassText>
          <div className="demo-row">
            <GlassText mark>高亮标记</GlassText>
            <GlassText delete tone="muted">已废弃属性</GlassText>
            <GlassText underline>下划线强调</GlassText>
            <GlassText strong tone="accent">粗体重点</GlassText>
          </div>
          <GlassText as="p" ellipsis tone="muted">
            这是一段超出单行宽度的说明文字，设置 ellipsis 后会自动截断并在尾部显示省略号。
          </GlassText>
          <GlassText as="p" ellipsis={{ rows: 2 }} tone="muted">
            这是一段多行长文描述：Glassmorphic UI 在动态或复杂背景上坚持可读性优先原则，所有正文容器默认推荐 thick 或 solid 材质，并完整支持降低透明度降级与键盘无障碍。
          </GlassText>
        </div>
      </DemoCase>
    </div>
  )
}

export function TagDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const initialTags = ['React', 'TypeScript', 'A11y', 'Tokens']
  const [closableTags, setClosableTags] = useState(initialTags)
  const [lastRemoved, setLastRemoved] = useState<string | null>(null)

  const allFilters = [
    { id: 'foundation', label: '基础材质', tone: 'accent' as GlassTagTone, count: 6 },
    { id: 'form', label: '表单控件', tone: 'success' as GlassTagTone, count: 11 },
    { id: 'feedback', label: '状态反馈', tone: 'warning' as GlassTagTone, count: 6 },
    { id: 'overlay', label: '浮层交互', tone: 'danger' as GlassTagTone, count: 7 },
    { id: 'layout', label: '布局容器', tone: 'neutral' as GlassTagTone, count: 2 },
  ]
  const [activeFilterIds, setActiveFilterIds] = useState<string[]>(['foundation', 'form'])

  const toggleFilter = (id: string) => {
    setActiveFilterIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const matchedCount = activeFilterIds.length === 0
    ? allFilters.reduce((sum, item) => sum + item.count, 0)
    : allFilters.filter((item) => activeFilterIds.includes(item.id)).reduce((sum, item) => sum + item.count, 0)

  const tones: GlassTagTone[] = ['neutral', 'accent', 'success', 'warning', 'danger']
  const variants: GlassTagVariant[] = ['tinted', 'outline', 'solid']
  const sizes: GlassTagSize[] = ['sm', 'md', 'lg']

  return (
    <div className="demo-case-list">
      <DemoCase
        title="全部 5 种语义色调 tone"
        description="提供 neutral / accent / success / warning / danger 五种语义色调，始终结合清晰文本传达状态含义。"
        backdrop={backdrop}
        code={`import { GlassTag } from "@glassmorphic-ui/react"

export function TagTonesDemo() {
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <GlassTag tone="neutral">Neutral · 默认</GlassTag>
      <GlassTag tone="accent">Accent · 新增</GlassTag>
      <GlassTag tone="success">Success · 稳定</GlassTag>
      <GlassTag tone="warning">Warning · 测试中</GlassTag>
      <GlassTag tone="danger">Danger · 已弃用</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassTag tone="neutral">Neutral · 默认</GlassTag>
          <GlassTag tone="accent">Accent · 新增</GlassTag>
          <GlassTag tone="success">Success · 稳定</GlassTag>
          <GlassTag tone="warning">Warning · 测试中</GlassTag>
          <GlassTag tone="danger">Danger · 已弃用</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="全部 3 种表面变体 variant 矩阵"
        description="tinted（玻璃浅底）、outline（描边轻量）、solid（实色强调）与五种语义色调完整组合矩阵。"
        backdrop={backdrop}
        code={`import { GlassTag, type GlassTagTone, type GlassTagVariant } from "@glassmorphic-ui/react"

const variants: GlassTagVariant[] = ["tinted", "outline", "solid"]
const tones: GlassTagTone[] = ["neutral", "accent", "success", "warning", "danger"]

export function TagMatrixDemo() {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {variants.map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tones.map((tone) => (
            <GlassTag key={\`\${variant}-\${tone}\`} variant={variant} tone={tone}>
              {variant} · {tone}
            </GlassTag>
          ))}
        </div>
      ))}
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 12 }}>
          {variants.map((variant) => (
            <div key={variant} className="demo-stack" style={{ gap: 6 }}>
              <GlassText variant="caption" tone="muted">variant=&quot;{variant}&quot;</GlassText>
              <div className="demo-row">
                {tones.map((tone) => (
                  <GlassTag key={`${variant}-${tone}`} variant={variant} tone={tone}>
                    {tone}
                  </GlassTag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸 size（sm / md / lg）"
        description="通过 size 控制胶囊高度、内边距与字号，满足紧凑表格标签到大卡片重点标记。"
        backdrop={backdrop}
        code={`import { GlassTag } from "@glassmorphic-ui/react"

export function TagSizesDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <GlassTag size="sm" tone="accent">Small (sm)</GlassTag>
      <GlassTag size="md" tone="accent">Medium (md)</GlassTag>
      <GlassTag size="lg" tone="accent">Large (lg)</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 12 }}>
          <div className="demo-row">
            {sizes.map((size) => (
              <GlassTag key={size} size={size} tone="accent">
                size=&quot;{size}&quot;
              </GlassTag>
            ))}
          </div>
          <div className="demo-row">
            {sizes.map((size) => (
              <GlassTag key={`solid-${size}`} size={size} variant="solid" tone="success">
                solid · {size}
              </GlassTag>
            ))}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="可关闭标签 closable / onClose / closeLabel 与一键重置"
        description="closable 渲染具备扩展触控区域的原生关闭按钮，并通过 closeLabel 为读屏器提供明确的操作名称。"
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
          tone="accent"
          closable
          closeLabel={\`移除 \${tag} 标签\`}
          onClose={() => setTags((prev) => prev.filter((item) => item !== tag))}
        >
          {tag}
        </GlassTag>
      ))}
      {tags.length < initial.length && (
        <GlassButton size="sm" variant="ghost" onClick={() => setTags(initial)}>
          一键重置
        </GlassButton>
      )}
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 10 }}>
          <div className="demo-row">
            {closableTags.map((tag) => (
              <GlassTag
                key={tag}
                tone="accent"
                closable
                closeLabel={`移除 ${tag} 标签`}
                onClose={() => {
                  setClosableTags((prev) => prev.filter((item) => item !== tag))
                  setLastRemoved(tag)
                }}
              >
                {tag}
              </GlassTag>
            ))}
            {closableTags.length === 0 && (
              <GlassText variant="caption" tone="muted">所有标签均已移除</GlassText>
            )}
            {closableTags.length < initialTags.length && (
              <GlassButton
                size="sm"
                variant="ghost"
                onClick={() => {
                  setClosableTags(initialTags)
                  setLastRemoved(null)
                }}
              >
                一键重置
              </GlassButton>
            )}
          </div>
          <GlassText variant="caption" tone="muted">
            剩余 {closableTags.length} / {initialTags.length} 个标签
            {lastRemoved ? ` · 最近触发 onClose：${lastRemoved}` : ''}
          </GlassText>
        </div>
      </DemoCase>

      <DemoCase
        title="标签组筛选交互场景"
        description="使用原生按钮切换分类筛选条件，下方使用 closable GlassTag 展示已激活的筛选芯片，兼顾语义规范与便捷清除。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassTag, GlassText } from "@glassmorphic-ui/react"

const categories = [
  { id: "foundation", label: "基础材质", tone: "accent" as const, count: 6 },
  { id: "form", label: "表单控件", tone: "success" as const, count: 11 },
  { id: "feedback", label: "状态反馈", tone: "warning" as const, count: 6 },
]

export function TagFilterSceneDemo() {
  const [active, setActive] = useState<string[]>(["foundation", "form"])
  const toggle = (id: string) =>
    setActive((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  return (
    <GlassCard variant="thick" size="md">
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <GlassButton
              key={cat.id}
              size="sm"
              variant={active.includes(cat.id) ? "filled" : "tinted"}
              aria-pressed={active.includes(cat.id)}
              onClick={() => toggle(cat.id)}
            >
              {cat.label} ({cat.count})
            </GlassButton>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          <GlassText variant="caption" tone="muted">已选条件：</GlassText>
          {active.map((id) => {
            const item = categories.find((c) => c.id === id)
            if (!item) return null
            return (
              <GlassTag
                key={id}
                tone={item.tone}
                closable
                closeLabel={\`取消筛选 \${item.label}\`}
                onClose={() => toggle(id)}
              >
                {item.label}
              </GlassTag>
            )
          })}
        </div>
      </div>
    </GlassCard>
  )
}`}
      >
        <GlassCard variant="thick" size="md" style={{ width: '100%' }}>
          <div className="demo-stack" style={{ gap: 12 }}>
            <div className="demo-row">
              {allFilters.map((cat) => {
                const selected = activeFilterIds.includes(cat.id)
                return (
                  <GlassButton
                    key={cat.id}
                    size="sm"
                    variant={selected ? 'filled' : 'tinted'}
                    aria-pressed={selected}
                    onClick={() => toggleFilter(cat.id)}
                  >
                    {cat.label} ({cat.count})
                  </GlassButton>
                )
              })}
            </div>
            <div className="demo-row">
              <GlassText variant="caption" tone="muted">已启用筛选：</GlassText>
              {activeFilterIds.length === 0 ? (
                <GlassTag variant="outline" tone="neutral">全部组件</GlassTag>
              ) : (
                activeFilterIds.map((id) => {
                  const item = allFilters.find((cat) => cat.id === id)
                  if (!item) return null
                  return (
                    <GlassTag
                      key={id}
                      tone={item.tone}
                      closable
                      closeLabel={`取消筛选 ${item.label}`}
                      onClose={() => toggleFilter(id)}
                    >
                      {item.label}
                    </GlassTag>
                  )
                })
              )}
              {activeFilterIds.length > 0 && (
                <GlassButton size="sm" variant="ghost" onClick={() => setActiveFilterIds([])}>
                  清空筛选
                </GlassButton>
              )}
            </div>
            <GlassText variant="caption" tone="muted">
              当前匹配组件数量：{matchedCount} 个
            </GlassText>
          </div>
        </GlassCard>
      </DemoCase>

      <DemoCase
        title="可勾选标签（checkable）、前置图标（icon）与无边框模式（bordered={false}）"
        description="开启 checkable 自动渲染原生 button + aria-pressed 满足无障碍筛选语义，同时支持前置图标与无描边极简态。"
        backdrop={backdrop}
        code={`import { GlassTag } from "@glassmorphic-ui/react"

export function CheckableTagDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <GlassTag checkable defaultChecked icon="⚛">React 19</GlassTag>
      <GlassTag checkable icon="▲">Next.js 16</GlassTag>
      <GlassTag checkable tone="success" defaultChecked icon="✓">WCAG AA</GlassTag>
      <GlassTag tone="accent" icon="✦" bordered={false}>无边框标签</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassTag checkable defaultChecked icon="⚛">React 19</GlassTag>
          <GlassTag checkable icon="▲">Next.js 16</GlassTag>
          <GlassTag checkable tone="success" defaultChecked icon="✓">WCAG AA</GlassTag>
          <GlassTag tone="accent" icon="✦" bordered={false}>无边框标签</GlassTag>
        </div>
      </DemoCase>
    </div>
  )
}

export function CardDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [highlightEnabled, setHighlightEnabled] = useState(true)
  const [bookmarked, setBookmarked] = useState(false)
  const [detailClicks, setDetailClicks] = useState(0)

  const variants = [
    { id: 'thin', blur: '12px', fill: '9%', usage: '轻量浮层' },
    { id: 'regular', blur: '20px', fill: '15%', usage: '默认内容卡片' },
    { id: 'thick', blur: '32px', fill: '23%', usage: '高可读性面板' },
    { id: 'bar', blur: '24px', fill: '18%', usage: '导航与工具栏' },
    { id: 'solid', blur: 'None', fill: 'Solid', usage: '透明度降级' },
  ] as const

  const sizes: Array<{ id: 'sm' | 'md' | 'lg'; padding: string; desc: string }> = [
    { id: 'sm', padding: '14px', desc: '紧凑指标块 / 侧栏摘要' },
    { id: 'md', padding: '23px', desc: '默认业务内容卡片' },
    { id: 'lg', padding: '32px', desc: '大留白展示面板 / 弹窗衬底' },
  ]

  const radii: Array<{ id: 'sm' | 'md' | 'lg' | 'xl'; px: string }> = [
    { id: 'sm', px: '10px' },
    { id: 'md', px: '16px' },
    { id: 'lg', px: '22px' },
    { id: 'xl', px: '28px' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="五档玻璃材质层级 variant（thin / regular / thick / bar / solid）"
        description="切换顶部画布（透明棋盘格 / 业务纯底 / 复杂彩底），直观对比五档材质的模糊半径与填充不透明度。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassText } from "@glassmorphic-ui/react"

const variants = ["thin", "regular", "thick", "bar", "solid"] as const

export function CardVariantsDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
      {variants.map((variant) => (
        <GlassCard key={variant} variant={variant}>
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
            <GlassCard key={item.id} variant={item.id} className="variant-card">
              <div className="variant-card-head">
                <GlassText variant="label" tone="accent">{item.id}</GlassText>
                <span>{item.usage}</span>
              </div>
              <GlassText as="strong" variant="heading">GlassCard</GlassText>
              <p>观察背景色块穿过表面时的清晰度与扩散范围。</p>
              <dl>
                <div><dt>Blur</dt><dd>{item.blur}</dd></div>
                <div><dt>Fill</dt><dd>{item.fill}</dd></div>
              </dl>
            </GlassCard>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="三档内边距尺寸 size（sm / md / lg）"
        description="size 控制卡片内边距密度：sm 为 14px、md 为 23px（默认）、lg 为 32px。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassText } from "@glassmorphic-ui/react"

export function CardSizesDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
      <GlassCard size="sm">
        <GlassText variant="label" tone="accent">size="sm" · 14px</GlassText>
        <GlassText as="p" tone="muted">适合紧凑信息块。</GlassText>
      </GlassCard>
      <GlassCard size="md">
        <GlassText variant="label" tone="accent">size="md" · 23px</GlassText>
        <GlassText as="p" tone="muted">默认业务卡片留白。</GlassText>
      </GlassCard>
      <GlassCard size="lg">
        <GlassText variant="label" tone="accent">size="lg" · 32px</GlassText>
        <GlassText as="p" tone="muted">大留白内容面板。</GlassText>
      </GlassCard>
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, width: '100%', alignItems: 'start' }}>
          {sizes.map((item) => (
            <GlassCard key={item.id} variant="regular" size={item.id}>
              <div className="demo-stack" style={{ gap: 6 }}>
                <GlassTag tone="accent">size=&quot;{item.id}&quot; ({item.padding})</GlassTag>
                <GlassText variant="body">{item.desc}</GlassText>
              </div>
            </GlassCard>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="四档圆角尺寸 radius（sm / md / lg / xl）"
        description="通过 radius 匹配不同容器层级：sm（10px）、md（16px）、lg（22px，默认）、xl（28px）。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassText } from "@glassmorphic-ui/react"

export function CardRadiusDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 14 }}>
      <GlassCard radius="sm"><GlassText variant="label">radius="sm" (10px)</GlassText></GlassCard>
      <GlassCard radius="md"><GlassText variant="label">radius="md" (16px)</GlassText></GlassCard>
      <GlassCard radius="lg"><GlassText variant="label">radius="lg" (22px)</GlassText></GlassCard>
      <GlassCard radius="xl"><GlassText variant="label">radius="xl" (28px)</GlassText></GlassCard>
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, width: '100%' }}>
          {radii.map((item) => (
            <GlassCard key={item.id} variant="thick" size="md" radius={item.id}>
              <div className="demo-stack" style={{ gap: 4 }}>
                <GlassText variant="label" tone="accent">radius=&quot;{item.id}&quot;</GlassText>
                <GlassText variant="caption" tone="muted">圆角 {item.px}</GlassText>
              </div>
            </GlassCard>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="边缘高光 edgeHighlight 开关对比"
        description="默认开启顶部折射高光（edgeHighlight={true}）；设为 false 可移除顶部内发光线，适合扁平嵌套容器。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCard, GlassSwitch, GlassText } from "@glassmorphic-ui/react"

export function CardEdgeHighlightDemo() {
  const [edgeHighlight, setEdgeHighlight] = useState(true)

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassSwitch label="开启 edgeHighlight" checked={edgeHighlight} onCheckedChange={setEdgeHighlight} />
      <GlassCard variant="regular" edgeHighlight={edgeHighlight}>
        <GlassText variant="heading">edgeHighlight={String(edgeHighlight)}</GlassText>
        <GlassText as="p" tone="muted">留意卡片顶部 1px 玻璃折射高光线的变化。</GlassText>
      </GlassCard>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch
              label="切换左侧卡片 edgeHighlight"
              checked={highlightEnabled}
              onCheckedChange={setHighlightEnabled}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            <GlassCard variant="regular" size="md" edgeHighlight={highlightEnabled}>
              <div className="demo-stack" style={{ gap: 6 }}>
                <GlassTag tone={highlightEnabled ? 'accent' : 'neutral'}>
                  交互：edgeHighlight={String(highlightEnabled)}
                </GlassTag>
                <GlassText as="strong" variant="heading">
                  {highlightEnabled ? '含顶部折射高光' : '无边缘高光'}
                </GlassText>
                <GlassText tone="muted">切换上方开关观察卡片顶边 1px 高光描边差异。</GlassText>
              </div>
            </GlassCard>
            <GlassCard variant="regular" size="md" edgeHighlight={false}>
              <div className="demo-stack" style={{ gap: 6 }}>
                <GlassTag tone="neutral">固定对照：edgeHighlight=false</GlassTag>
                <GlassText as="strong" variant="heading">静谧无高光表面</GlassText>
                <GlassText tone="muted">仅保留环境阴影，适合弱化视觉边界的次级容器。</GlassText>
              </div>
            </GlassCard>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="interactive 悬停反馈与内部原生按钮组合"
        description="interactive 仅提供悬停位移与按压缩放反馈，不赋予 div 按钮语义；真实可执行操作应放入内部原生 GlassButton 或链接。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassTag, GlassText } from "@glassmorphic-ui/react"

export function InteractiveCardDemo() {
  const [saved, setSaved] = useState(false)

  return (
    <GlassCard variant="thick" interactive>
      <div style={{ display: "grid", gap: 10 }}>
        <GlassTag tone="accent">interactive={"{true}"}</GlassTag>
        <GlassText as="h3" variant="heading">悬停感知卡片容器</GlassText>
        <GlassText as="p" tone="muted">
          卡片本身保持 div 语义，所有可触发操作由内部原生 button 承接，确保键盘 Tab 与读屏体验一致。
        </GlassText>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <GlassButton size="sm" variant="filled">查看详情</GlassButton>
          <GlassButton size="sm" variant="tinted" aria-pressed={saved} onClick={() => setSaved((v) => !v)}>
            {saved ? "已收藏" : "收藏"}
          </GlassButton>
        </div>
      </div>
    </GlassCard>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, width: '100%' }}>
          <GlassCard variant="thick" size="md" interactive>
            <div className="demo-stack" style={{ gap: 10 }}>
              <GlassTag tone="accent">interactive=true（移入悬停）</GlassTag>
              <GlassText as="strong" variant="heading">可感知卡片 + 原生操作</GlassText>
              <GlassText tone="muted">
                卡片仅做视觉反馈，交互由下方原生按钮承接（已点击详情 {detailClicks} 次）。
              </GlassText>
              <div className="demo-row">
                <GlassButton size="sm" variant="filled" onClick={() => setDetailClicks((c) => c + 1)}>
                  查看详情
                </GlassButton>
                <GlassButton
                  size="sm"
                  variant="tinted"
                  icon={<BookmarkIcon />}
                  aria-pressed={bookmarked}
                  onClick={() => setBookmarked((v) => !v)}
                >
                  {bookmarked ? '已收藏' : '收藏'}
                </GlassButton>
              </div>
            </div>
          </GlassCard>

          <GlassCard variant="thick" size="md" interactive={false}>
            <div className="demo-stack" style={{ gap: 10 }}>
              <GlassTag tone="neutral">interactive=false（静态对照）</GlassTag>
              <GlassText as="strong" variant="heading">静态内容卡片</GlassText>
              <GlassText tone="muted">
                默认不随鼠标悬停浮动，适合阅读文章、数据报表与表单分区容器。
              </GlassText>
            </div>
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="结构化插槽（title / extra / cover / actions / footer）与 loading 骨架态"
        description="对标 Ant Design Card：无需手写分割线与布局容器，直接传入标题栏、封面图、操作栏与 loading 骨架切换。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassTag } from "@glassmorphic-ui/react"

export function StructuredCardDemo() {
  const [loading, setLoading] = useState(false)
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 420 }}>
      <GlassButton size="sm" onClick={() => setLoading((v) => !v)}>
        {loading ? "展示真实内容" : "切换骨架加载态"}
      </GlassButton>
      <GlassCard
        variant="thick"
        title="边缘节点 eu-central-1"
        extra={<GlassTag size="sm" tone="success">在线</GlassTag>}
        loading={loading}
        cover={
          <div style={{ height: 96, background: "linear-gradient(120deg, #1b3670, #69499c, #27888f)", display: "grid", placeItems: "center", color: "#fff", fontWeight: 700 }}>
            COVER · GLASS SURFACE
          </div>
        }
        actions={[
          <GlassButton key="a" size="sm" variant="ghost">查看日志</GlassButton>,
          <GlassButton key="b" size="sm" variant="filled">立即部署</GlassButton>,
        ]}
      >
        当前共 24 个在线实例，平均 P95 延迟 18ms，已启用自动透明度降级。
      </GlassCard>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassCard
            variant="thick"
            title="边缘节点 eu-central-1"
            extra={<GlassTag size="sm" tone="success">在线</GlassTag>}
            cover={
              <div style={{ height: 92, background: 'linear-gradient(120deg, #1b3670, #69499c, #27888f)', display: 'grid', placeItems: 'center', color: '#fff', fontSize: 12, fontWeight: 800, letterSpacing: '.1em' }}>
                COVER · GLASS SURFACE
              </div>
            }
            actions={[
              <GlassButton key="a" size="sm" variant="ghost">查看日志</GlassButton>,
              <GlassButton key="b" size="sm" variant="filled">立即部署</GlassButton>,
            ]}
          >
            <GlassText tone="muted">当前共 24 个在线实例，平均 P95 延迟 18ms，已启用自动透明度降级。</GlassText>
          </GlassCard>
          <GlassCard variant="thick" title="数据加载中（loading=true）" loading bordered={false}>
            加载完成后展示正文
          </GlassCard>
        </div>
      </DemoCase>
    </div>
  )
}

export function ButtonDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [dangerPreview, setDangerPreview] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [submitCount, setSubmitCount] = useState(0)
  const [formName, setFormName] = useState('Glassmorphic Workspace')
  const [formMessage, setFormMessage] = useState<string>('点击「提交表单」或「重置」测试原生 button type。')

  const variants: GlassButtonVariant[] = ['filled', 'tinted', 'ghost']

  const triggerAsyncSubmit = () => {
    setSubmitting(true)
    setSubmitCount((c) => c + 1)
    window.setTimeout(() => {
      setSubmitting(false)
    }, 1500)
  }

  const handleFormSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormMessage(`已提交表单（type="submit"），当前工作区名称：${formName || '未命名'}`)
  }

  const handleFormReset = () => {
    setFormName('Glassmorphic Workspace')
    setFormMessage('已触发原生重置（type="reset"），表单已恢复默认值。')
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="三种视觉变体 variant（filled / tinted / ghost）"
        description="按页面主次层级选择 filled（主操作）、tinted（默认玻璃次操作）与 ghost（轻量低干扰操作）。"
        backdrop={backdrop}
        code={`import { GlassButton } from "@glassmorphic-ui/react"

export function ButtonVariantsDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton variant="filled">主要操作 (filled)</GlassButton>
      <GlassButton variant="tinted">次要操作 (tinted)</GlassButton>
      <GlassButton variant="ghost">幽灵按钮 (ghost)</GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled">主要操作 (filled)</GlassButton>
          <GlassButton variant="tinted">次要操作 (tinted)</GlassButton>
          <GlassButton variant="ghost">幽灵按钮 (ghost)</GlassButton>
        </div>
      </DemoCase>

      <DemoCase
        title="危险操作 danger 叠加三种变体"
        description="danger 属性可与 filled / tinted / ghost 任意组合，用于删除、停用等不可逆风险提示。"
        backdrop={backdrop}
        code={`import { GlassButton } from "@glassmorphic-ui/react"

export function ButtonDangerDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton variant="filled" danger>永久删除 (filled)</GlassButton>
      <GlassButton variant="tinted" danger>移除成员 (tinted)</GlassButton>
      <GlassButton variant="ghost" danger>撤销授权 (ghost)</GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch
              label="启用 danger 危险态"
              checked={dangerPreview}
              onCheckedChange={setDangerPreview}
            />
          </div>
          <div className="demo-row">
            {variants.map((variant) => (
              <GlassButton key={variant} variant={variant} danger={dangerPreview} icon={dangerPreview ? <TrashIcon /> : undefined}>
                {dangerPreview ? `危险 ${variant}` : `常规 ${variant}`}
              </GlassButton>
            ))}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸 size（sm / md / lg）"
        description="提供 sm（36px）、md（44px 触控基线，默认）与 lg（48px）三档高度，适配工具栏与重点转化区。"
        backdrop={backdrop}
        code={`import { GlassButton } from "@glassmorphic-ui/react"

export function ButtonSizesDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <GlassButton size="sm" variant="filled">Small (sm)</GlassButton>
      <GlassButton size="md" variant="filled">Medium (md)</GlassButton>
      <GlassButton size="lg" variant="filled">Large (lg)</GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant="filled">Small (sm)</GlassButton>
            <GlassButton size="md" variant="filled">Medium (md)</GlassButton>
            <GlassButton size="lg" variant="filled">Large (lg)</GlassButton>
          </div>
          <div className="demo-row">
            <GlassButton size="sm" variant="tinted">Small (sm)</GlassButton>
            <GlassButton size="md" variant="tinted">Medium (md)</GlassButton>
            <GlassButton size="lg" variant="tinted">Large (lg)</GlassButton>
          </div>
          <div className="demo-row">
            <GlassButton size="sm" variant="ghost">Small (sm)</GlassButton>
            <GlassButton size="md" variant="ghost">Medium (md)</GlassButton>
            <GlassButton size="lg" variant="ghost">Large (lg)</GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="前置图标 icon 与仅图标按钮（带 aria-label）"
        description="通过 icon 插槽在文字前插入图标；仅图标按钮必须提供 aria-label 并保障 44×44px 触控目标。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTooltip } from "@glassmorphic-ui/react"

export function ButtonIconDemo() {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
      <GlassButton variant="filled" icon="+">新建项目</GlassButton>
      <GlassButton variant="tinted" icon="↓">导出报告</GlassButton>
      <GlassTooltip content="搜索组件">
        <GlassButton variant="tinted" aria-label="搜索组件" style={{ width: 44, padding: 0 }}>
          🔍
        </GlassButton>
      </GlassTooltip>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton variant="filled" icon={<PlusIcon />}>新建项目</GlassButton>
            <GlassButton variant="tinted" icon={<DownloadIcon />}>导出报告</GlassButton>
            <GlassButton variant="ghost" icon={<SearchIcon />}>快速检索</GlassButton>
          </div>
          <div className="demo-row">
            <GlassText variant="caption" tone="muted">仅图标按钮（均含 aria-label 与 44px 触控区）：</GlassText>
            <GlassTooltip content="搜索组件">
              <GlassButton variant="tinted" aria-label="搜索组件" style={{ width: 44, padding: 0 }}>
                <SearchIcon />
              </GlassButton>
            </GlassTooltip>
            <GlassTooltip content="下载资源">
              <GlassButton variant="filled" aria-label="下载资源" style={{ width: 44, padding: 0 }}>
                <DownloadIcon />
              </GlassButton>
            </GlassTooltip>
            <GlassTooltip content="删除条目">
              <GlassButton variant="ghost" danger aria-label="删除条目" style={{ width: 44, padding: 0 }}>
                <TrashIcon />
              </GlassButton>
            </GlassTooltip>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="加载状态 loading 与异步提交防重入"
        description="loading 自动设置 aria-busy='true' 并禁用按钮，连续点击不会重复触发回调；减少动效偏好下停止 spinner 旋转。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton } from "@glassmorphic-ui/react"

export function ButtonLoadingDemo() {
  const [loading, setLoading] = useState(false)

  const handleSubmit = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1500)
  }

  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassButton variant="filled" loading={loading} onClick={handleSubmit}>
        {loading ? "提交中…" : "点击模拟异步提交"}
      </GlassButton>
      <GlassButton variant="tinted" loading>持续加载态</GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton variant="filled" loading={submitting} onClick={triggerAsyncSubmit}>
              {submitting ? '提交中…' : '点击模拟异步提交'}
            </GlassButton>
            <GlassButton variant="tinted" loading>Tinted 加载中</GlassButton>
            <GlassButton variant="ghost" loading>Ghost 加载中</GlassButton>
          </div>
          <GlassText variant="caption" tone="muted">
            已成功触发提交次数：{submitCount}（加载期间按钮已禁用，重复点击不会累加）
          </GlassText>
        </div>
      </DemoCase>

      <DemoCase
        title="禁用态 disabled 与原生表单 type（submit / reset / button）"
        description="默认 type='button' 避免表单中意外提交；配合原生 form 可按需显式声明 type='submit'、type='reset' 与 disabled。"
        backdrop={backdrop}
        code={`import { useState, type FormEvent } from "react"
import { GlassButton, GlassCard, GlassInput, GlassText } from "@glassmorphic-ui/react"

export function ButtonFormDemo() {
  const [name, setName] = useState("Glassmorphic Workspace")
  const [status, setStatus] = useState("等待提交")

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus(\`已提交：\${name}\`)
  }

  return (
    <GlassCard variant="thick">
      <form onSubmit={onSubmit} onReset={() => { setName("Glassmorphic Workspace"); setStatus("已重置") }}>
        <div style={{ display: "grid", gap: 12 }}>
          <GlassInput label="工作区名称" value={name} onChange={(e) => setName(e.target.value)} />
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <GlassButton type="submit" variant="filled">提交表单</GlassButton>
            <GlassButton type="reset" variant="tinted">重置</GlassButton>
            <GlassButton type="button" variant="ghost" disabled>不可用操作</GlassButton>
          </div>
          <GlassText variant="caption" tone="muted">{status}</GlassText>
        </div>
      </form>
    </GlassCard>
  )
}`}
      >
        <GlassCard variant="thick" size="md" style={{ width: '100%' }}>
          <form onSubmit={handleFormSubmit} onReset={handleFormReset}>
            <div className="demo-stack" style={{ gap: 12 }}>
              <GlassInput
                label="工作区名称"
                value={formName}
                onChange={(event) => setFormName(event.target.value)}
                placeholder="输入工作区名称"
              />
              <div className="demo-row">
                <GlassButton type="submit" variant="filled">提交表单 (submit)</GlassButton>
                <GlassButton type="reset" variant="tinted">重置 (reset)</GlassButton>
                <GlassButton
                  type="button"
                  variant="ghost"
                  onClick={() => setFormMessage('点击了普通按钮（type="button"），不会触发表单提交。')}
                >
                  仅提示 (button)
                </GlassButton>
                <GlassButton variant="filled" disabled>禁用 filled</GlassButton>
                <GlassButton variant="tinted" disabled>禁用 tinted</GlassButton>
              </div>
              <GlassText variant="caption" tone="accent">{formMessage}</GlassText>
            </div>
          </form>
        </GlassCard>
      </DemoCase>

      <DemoCase
        title="按钮形态（shape）、后置图标、通栏（block）、链接（href）与按钮组"
        description="支持 round 胶囊与 circle 纯圆形按钮、iconPosition='end'、block 撑满宽度、href 原生 <a> 链接及 GlassButton.Group。"
        backdrop={backdrop}
        code={`import { GlassButton } from "@glassmorphic-ui/react"

export function ExtendedButtonDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 420 }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <GlassButton variant="filled" shape="round">胶囊按钮</GlassButton>
        <GlassButton shape="circle" icon="✦" aria-label="收藏" />
        <GlassButton variant="filled" icon="→" iconPosition="end">下一步</GlassButton>
        <GlassButton href="#api" variant="ghost">跳转 API 锚点</GlassButton>
      </div>
      <GlassButton variant="filled" block>通栏提交按钮（block）</GlassButton>
      <GlassButton.Group>
        <GlassButton>左对齐</GlassButton>
        <GlassButton variant="filled">居中</GlassButton>
        <GlassButton>右对齐</GlassButton>
      </GlassButton.Group>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <div className="demo-row">
            <GlassButton variant="filled" shape="round">胶囊按钮</GlassButton>
            <GlassButton shape="circle" icon="✦" aria-label="收藏" />
            <GlassButton variant="filled" icon="→" iconPosition="end">下一步</GlassButton>
            <GlassButton href="#api" variant="ghost">跳转 API 锚点</GlassButton>
          </div>
          <GlassButton variant="filled" block>通栏提交按钮（block）</GlassButton>
          <GlassButton.Group>
            <GlassButton>左对齐</GlassButton>
            <GlassButton variant="filled">居中</GlassButton>
            <GlassButton>右对齐</GlassButton>
          </GlassButton.Group>
        </div>
      </DemoCase>
    </div>
  )
}
