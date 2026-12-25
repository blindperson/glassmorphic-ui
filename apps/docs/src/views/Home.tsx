'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { GlassButton, GlassCard, GlassText } from '@glassmorphic-ui/react'
import { componentDocs, componentHref } from '../data/components'
import { withBasePath } from '../lib/paths'

export function Home() {
  const router = useRouter()
  return (
    <article className="home-page">
      <section className="home-hero">
        <div className="home-orb home-orb-one" aria-hidden="true" />
        <div className="home-orb home-orb-two" aria-hidden="true" />
        <div className="home-copy">
          <p className="eyebrow">GLASSMORPHIC UI · REACT</p>
          <GlassText as="h1" variant="display">
            让界面拥有<br />
            <GlassText as="span" variant="display" effect="shimmer">光、深度与呼吸感。</GlassText>
          </GlassText>
          <p className="lead">一套以可读性和无障碍为边界的动态玻璃组件库。真实透明、环境取色、边缘高光，并在不支持透明效果时可靠降级。</p>
          <div className="hero-actions">
            <GlassButton variant="filled" size="lg" onClick={() => router.push('/getting-started')}>开始使用 <span aria-hidden="true">→</span></GlassButton>
            <GlassButton size="lg" onClick={() => router.push('/components')}>浏览组件</GlassButton>
          </div>
          <div className="home-metrics">
            <span><b>60</b> 公开 API</span>
            <span><b>5</b> 材质层级</span>
            <span><b>A11y</b> 默认内建</span>
          </div>
        </div>
        <div className="home-showcase" aria-label="玻璃组件预览">
          <GlassCard variant="thin" className="floating-card floating-card-back"><span>THIN SURFACE</span><b>Ambient layer</b></GlassCard>
          <GlassCard variant="thick" className="floating-card floating-card-main" edgeHighlight>
            <div className="floating-card-head">
              <img src={withBasePath('/brand/glassmorphic-ui-logo.svg')} alt="" width={40} height={40} className="floating-card-logo" />
              <span>LIVE MATERIAL</span>
            </div>
            <h2>Depth without<br />the weight.</h2>
            <p>环境色穿透表面，同时让正文保持清晰。</p>
            <GlassButton variant="filled" onClick={() => router.push('/components')}>Explore components</GlassButton>
          </GlassCard>
          <GlassCard variant="bar" className="floating-bar"><i /><span>Accessible fallback ready</span></GlassCard>
        </div>
      </section>
      <section className="home-pillars">
        <GlassCard variant="regular"><span>01</span><b>真实环境玻璃</b><p>不是静态半透明色块，而是模糊、饱和、反射和边缘光共同形成的材质。</p></GlassCard>
        <GlassCard variant="regular"><span>02</span><b>交互语义内建</b><p>键盘、焦点、ARIA、Portal 与触控行为作为组件契约的一部分。</p></GlassCard>
        <GlassCard variant="regular"><span>03</span><b>可靠降级</b><p>尊重减少动效与降低透明度偏好，复杂背景优先保证内容可读。</p></GlassCard>
      </section>
      <section className="home-components">
        <div>
          <p className="eyebrow">COMPONENTS</p>
          <h2>从表面到完整交互</h2>
          <p>所有组件都在真实复杂背景中提供 Live Demo、API 和无障碍说明。</p>
        </div>
        <GlassButton onClick={() => router.push('/components')}>查看全部组件</GlassButton>
        <div className="home-component-strip">
          {componentDocs.filter((doc) => doc.id !== 'use-glass').slice(0, 6).map((doc) => (
            <Link key={doc.id} href={componentHref(doc.id)}>
              <span>{doc.category}</span>
              <b>{doc.title}</b>
            </Link>
          ))}
        </div>
      </section>
    </article>
  )
}
