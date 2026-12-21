'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { GlassAlert } from '@glassmorphic-ui/react'
import { CATEGORIES, componentDocs, componentHref } from '../data/components'
import { PageToc } from '../components/PageToc'

export function ComponentsIndex({ missingSlug }: { missingSlug?: string }) {
  const articleRef = useRef<HTMLElement>(null)

  return (
    <div className="doc-with-toc">
      <article ref={articleRef} className="doc-page">
        <p className="eyebrow">COMPONENTS</p>
        <h1>组件</h1>
        <p className="lead">从材质基础到完整浮层交互。每个组件页面包含可切换背景的 Live Demo、完整示例代码、API 与无障碍策略。</p>
        {missingSlug && (
          <div style={{ marginTop: 16 }}>
            <GlassAlert tone="warning" title={`未找到组件 “${missingSlug}”`}>已为你展示全部可用组件目录。</GlassAlert>
          </div>
        )}
        {CATEGORIES.map((category, index) => (
          <section
            id={`category-${index}`}
            data-toc-label={category}
            data-toc-level="2"
            className="doc-section"
            key={category}
          >
            <h2>{category}</h2>
            <div className="component-grid">
              {componentDocs.filter((doc) => doc.category === category).map((doc) => (
                <Link className="component-link" key={doc.id} href={componentHref(doc.id)}>
                  <span>{doc.category}</span>
                  <b>{doc.title}</b>
                  <small>{doc.description}</small>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </article>
      <PageToc containerRef={articleRef} watchKey="components-index" title="组件分类" />
    </div>
  )
}
