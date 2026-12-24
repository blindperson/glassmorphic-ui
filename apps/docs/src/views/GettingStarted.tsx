'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { GlassButton, GlassCard, GlassText } from '@glassmorphic-ui/react'
import { componentDocs } from '../data/components'
import { Code } from '../demos/shared'

export function GettingStarted() {
  const router = useRouter()
  const [pm, setPm] = useState<'pnpm' | 'npm' | 'yarn'>('pnpm')
  const installCmd = pm === 'pnpm'
    ? 'pnpm add @glassmorphic-ui/react'
    : pm === 'npm'
      ? 'npm install @glassmorphic-ui/react'
      : 'yarn add @glassmorphic-ui/react'

  return (
    <article className="doc-page">
      <p className="eyebrow">GETTING STARTED</p>
      <h1>三步快速接入</h1>
      <p className="lead">导入组件包与独立 CSS 样式（不强制要求 Tailwind CSS），在应用根部包裹 <code>GlassProvider</code> 即可统一控制明暗主题与透明度降级。</p>

      <section className="doc-section">
        <h2>1. 安装组件包</h2>
        <div className="guide-toolbar">
          <span className="demo-stage-note">支持 React 18+、Next.js App Router 与 TypeScript 严格模式</span>
          <div className="demo-stage-switch" role="group" aria-label="选择包管理器">
            {(['pnpm', 'npm', 'yarn'] as const).map((tool) => (
              <button key={tool} type="button" aria-pressed={pm === tool} onClick={() => setPm(tool)}>
                {tool}
              </button>
            ))}
          </div>
        </div>
        <Code>{installCmd}</Code>
      </section>

      <section className="doc-section">
        <h2>2. 根部初始化与最小示例</h2>
        <Code>{`import { GlassButton, GlassCard, GlassProvider, GlassToastProvider } from "@glassmorphic-ui/react"
import "@glassmorphic-ui/react/styles.css"

export function App() {
  return (
    <GlassProvider theme="dark">
      <GlassToastProvider>
        <GlassCard variant="thick">
          <GlassButton variant="filled">开始使用</GlassButton>
        </GlassCard>
      </GlassToastProvider>
    </GlassProvider>
  )
}`}</Code>
      </section>

      <section className="doc-section">
        <h2>3. 接入要点</h2>
        <div className="guide-cards">
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">01 · 独立样式</GlassText>
            <h3 className="guide-card-title">无需依赖 Tailwind</h3>
            <p className="guide-card-text"><code>@glassmorphic-ui/react/styles.css</code> 已内置全部标准 CSS 材质类；若项目使用 Tailwind v4，也可按需导入 <code>@glassmorphic-ui/react/tokens.css</code> 与 <code>@glassmorphic-ui/react/tailwind.css</code>。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">02 · SSR 与 Portal</GlassText>
            <h3 className="guide-card-title">内置 &apos;use client&apos; 与 SSR 防护</h3>
            <p className="guide-card-text">组件包已声明 <code>&apos;use client&apos;</code>，Portal 浮层内置 <code>document</code> 守卫与主题同步，可直接用于 Next.js App Router。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">03 · 可靠降级</GlassText>
            <h3 className="guide-card-title">默认响应系统偏好</h3>
            <p className="guide-card-text">传入 <code>reduceTransparency</code> 可手动切换实色表面，同时自动遵循系统 <code>prefers-reduced-transparency</code> 与 <code>prefers-reduced-motion</code>。</p>
          </GlassCard>
        </div>
      </section>

      <div className="hero-actions">
        <GlassButton variant="filled" onClick={() => router.push('/foundations')}>查看设计基础 →</GlassButton>
        <GlassButton onClick={() => router.push('/components')}>浏览全部 {componentDocs.length} 个组件</GlassButton>
      </div>
    </article>
  )
}
