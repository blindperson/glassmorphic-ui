'use client'

import { useState } from 'react'
import { GlassCard, GlassSwitch, GlassTag, GlassText } from '@glassmorphic-ui/react'
import { Code, STAGE_BACKDROPS, join, type StageBackdrop } from '../demos/shared'

export function Foundations() {
  const [backdrop, setBackdrop] = useState<StageBackdrop>('vibrant')
  const [localReduce, setLocalReduce] = useState(false)

  const materials = [
    { id: 'thin', blur: '12px', fill: '9%', usage: '轻量角标、浮标与辅助装饰层' },
    { id: 'regular', blur: '20px', fill: '15%', usage: '默认内容卡片与常规容器' },
    { id: 'thick', blur: '32px', fill: '23%', usage: '复杂背景上的正文阅读与浮层面板' },
    { id: 'bar', blur: '24px', fill: '18%', usage: '顶栏、底栏与 Dock 快捷操作条' },
    { id: 'solid', blur: 'None', fill: 'Solid', usage: '深层嵌套或降低透明度时的实色表面' },
  ] as const

  const colorTokens = [
    { name: '--ink', label: '主文本', swatch: 'var(--ink)' },
    { name: '--muted', label: '次文本', swatch: 'var(--muted)' },
    { name: '--solid', label: '实色降级底', swatch: 'var(--solid)' },
    { name: '--gm-control-accent', label: '交互强调色', swatch: 'var(--gm-control-accent)' },
    { name: '--gm-feedback-info-ink', label: 'Info 语义', swatch: 'var(--gm-feedback-info-ink)' },
    { name: '--gm-feedback-success-ink', label: 'Success 语义', swatch: 'var(--gm-feedback-success-ink)' },
    { name: '--gm-feedback-warning-ink', label: 'Warning 语义', swatch: 'var(--gm-feedback-warning-ink)' },
    { name: '--gm-feedback-danger-ink', label: 'Danger 语义', swatch: 'var(--gm-feedback-danger-ink)' },
  ]

  const radiiTokens = [
    { name: '--gm-radius-sm', value: '8px', usage: '小徽章、按钮内元素' },
    { name: '--gm-radius-md', value: '12px', usage: '输入框、下拉项、提示条' },
    { name: '--gm-radius-lg', value: '16px', usage: '常规卡片、表格、菜单' },
    { name: '--gm-radius-xl', value: '24px', usage: '模态框、抽屉、主视觉容器' },
  ]

  return (
    <article className="doc-page">
      <p className="eyebrow">FOUNDATIONS</p>
      <h1>以可读性约束玻璃感</h1>
      <p className="lead">玻璃效果必须服务于层级与可读性。通过五档标准材质、语义 Token 与降级边界，确保组件在明暗主题和复杂背景下都保持清晰。</p>

      <section className="doc-section">
        <h2>五档材质层级</h2>
        <div className="demo-case-toolbar">
          <div className="demo-stage-meta">
            <span className="demo-stage-label">MATERIAL SCALE</span>
            <GlassSwitch label="模拟降低透明度" size="sm" checked={localReduce} onCheckedChange={setLocalReduce} />
          </div>
          <div className="demo-stage-switch" role="group" aria-label="切换材质预览画布">
            {STAGE_BACKDROPS.map((option) => (
              <button key={option.id} type="button" aria-pressed={backdrop === option.id} onClick={() => setBackdrop(option.id)}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className={join('foundations-stage', `demo-stage-canvas-${backdrop}`, localReduce && 'gm-reduce-transparency')}>
          <div className="card-variant-grid">
            {materials.map((item) => (
              <GlassCard key={item.id} variant={item.id} className="variant-card">
                <div className="variant-card-head">
                  <GlassText variant="label" tone="accent">{item.id}</GlassText>
                  <GlassTag size="sm" tone={item.id === 'solid' ? 'neutral' : 'accent'}>
                    {item.blur === 'None' ? '实色' : `Blur ${item.blur}`}
                  </GlassTag>
                </div>
                <GlassText as="strong" variant="heading">gm-glass-{item.id}</GlassText>
                <p>{item.usage}</p>
                <dl>
                  <div><dt>Blur</dt><dd>{item.blur}</dd></div>
                  <div><dt>Fill Alpha</dt><dd>{item.fill}</dd></div>
                </dl>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="doc-section">
        <h2>语义设计 Token（实时跟随明暗主题）</h2>
        <div className="token-grid">
          {colorTokens.map((token) => (
            <div className="token-card" key={token.name}>
              <span className="token-swatch" style={{ background: token.swatch }} aria-hidden="true" />
              <div className="token-meta">
                <b>{token.label}</b>
                <code>{token.name}</code>
              </div>
            </div>
          ))}
        </div>
        <div className="radius-grid">
          {radiiTokens.map((token) => (
            <div className="radius-card" key={token.name}>
              <span className="radius-box" style={{ borderRadius: token.value }} aria-hidden="true" />
              <div className="token-meta">
                <b>{token.value}</b>
                <code>{token.name}</code>
                <small>{token.usage}</small>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="doc-section">
        <h2>自定义主题 Token</h2>
        <Code>{`/* 在项目全局样式中覆盖语义变量即可定制品牌色与圆角 */
.gm-theme-light {
  --gm-control-accent: #2563eb;
  --gm-control-accent-fill: #bfdbfe;
  --gm-control-accent-ink: #1e3a8a;
}

.gm-theme-dark {
  --gm-control-accent: #60a5fa;
  --gm-control-accent-fill: #93c5fd;
  --gm-control-accent-ink: #0f172a;
}`}</Code>
      </section>

      <section className="doc-section">
        <h2>三条材质红线</h2>
        <div className="guide-cards">
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">RULE 01</GlassText>
            <h3 className="guide-card-title">玻璃最多嵌套两层</h3>
            <p className="guide-card-text">多层叠加透明模糊会导致画面发灰、层次混浊，第三层起应切换为 <code>solid</code> 实色表面。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">RULE 02</GlassText>
            <h3 className="guide-card-title">禁止动画 backdrop-filter</h3>
            <p className="guide-card-text">过渡动效仅操作 <code>transform</code> 与 <code>opacity</code>，避免每帧重算高斯模糊引发掉帧与闪烁。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">RULE 03</GlassText>
            <h3 className="guide-card-title">正文可读性优先</h3>
            <p className="guide-card-text">不可控或高饱和背景上的长文与弹窗容器优先采用 <code>thick</code> 或 <code>solid</code>，并确保降透明时无损降级。</p>
          </GlassCard>
        </div>
      </section>
    </article>
  )
}
