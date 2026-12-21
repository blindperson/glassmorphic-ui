'use client'

import { useId, useState, type ReactNode } from 'react'

export type StageBackdrop = 'checker' | 'plain' | 'vibrant'

export const STAGE_BACKDROPS: Array<{ id: StageBackdrop; label: string; title: string }> = [
  { id: 'checker', label: '透明棋盘格', title: '透明测试底板，清晰观察毛玻璃穿透与模糊效果' },
  { id: 'plain', label: '业务纯底', title: '模拟常规纯白/深灰业务页面，所见即所得' },
  { id: 'vibrant', label: '复杂彩底', title: '高饱和渐变环境，用于压测模糊扩散与可读性' },
]

export function join(...names: Array<string | undefined | false>) {
  return names.filter(Boolean).join(' ')
}

export function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(children).then(() => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      }).catch(() => {})
    }
  }
  return (
    <div className="code-wrap">
      <pre className="code"><code>{children}</code></pre>
      <button type="button" className="code-copy" onClick={copy} aria-label="复制代码">
        {copied ? '已复制' : '复制'}
      </button>
    </div>
  )
}

export function DemoCase({
  title,
  description,
  backdrop,
  children,
  code,
}: {
  title: string
  description?: string
  backdrop: StageBackdrop
  children: ReactNode
  code: string
}) {
  const [showCode, setShowCode] = useState(false)
  const caseId = `demo-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <section
      id={caseId}
      data-toc-label={title}
      data-toc-level="3"
      className="demo-case"
    >
      <div className={join('demo-case-preview', `demo-stage-canvas-${backdrop}`)}>
        {children}
      </div>
      <div className="demo-case-footer">
        <div className="demo-case-title">
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
        <button
          type="button"
          className={join('demo-case-toggle', showCode && 'demo-case-toggle-active')}
          onClick={() => setShowCode((prev) => !prev)}
          aria-expanded={showCode}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          <span>{showCode ? '收起代码' : '查看代码'}</span>
        </button>
      </div>
      {showCode && <div className="demo-case-code"><Code>{code}</Code></div>}
    </section>
  )
}
