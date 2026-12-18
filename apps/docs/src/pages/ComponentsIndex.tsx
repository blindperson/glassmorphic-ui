import { GlassAlert } from '@glassmorphic-ui/react'
import { CATEGORIES, componentDocs, navigateComponent } from '../data/components'

export function ComponentsIndex({ missingSlug }: { missingSlug?: string }) {
  return (
    <article className="doc-page">
      <p className="eyebrow">COMPONENTS</p>
      <h1>组件</h1>
      <p className="lead">从材质基础到完整浮层交互。每个组件页面包含可切换背景的 Live Demo、完整示例代码、API 与无障碍策略。</p>
      {missingSlug && (
        <div style={{ marginTop: 16 }}>
          <GlassAlert tone="warning" title={`未找到组件 “${missingSlug}”`}>已为你展示全部可用组件目录。</GlassAlert>
        </div>
      )}
      {CATEGORIES.map((category) => (
        <section className="doc-section" key={category}>
          <h2>{category}</h2>
          <div className="component-grid">
            {componentDocs.filter((doc) => doc.category === category).map((doc) => (
              <button className="component-link" key={doc.id} onClick={() => navigateComponent(doc.id)}>
                <span>{doc.category}</span>
                <b>{doc.title}</b>
                <small>{doc.description}</small>
              </button>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
