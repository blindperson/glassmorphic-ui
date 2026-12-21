'use client'

import { useEffect, useState, type RefObject } from 'react'
import { join } from '../demos/shared'

export type TocItem = {
  id: string
  label: string
  level: 2 | 3
}

export function PageToc({
  containerRef,
  watchKey,
  title = '本页目录',
}: {
  containerRef: RefObject<HTMLElement | null>
  watchKey?: string
  title?: string
}) {
  const [items, setItems] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const nodes = Array.from(container.querySelectorAll<HTMLElement>('[data-toc-label][id]'))
    const collected: TocItem[] = nodes.map((node) => ({
      id: node.id,
      label: node.dataset.tocLabel ?? '',
      level: (node.dataset.tocLevel === '3' ? 3 : 2) as 2 | 3,
    })).filter((item) => item.id && item.label)

    setItems(collected)
    setActiveId(collected[0]?.id ?? '')

    if (collected.length === 0) return

    const updateActiveFromScroll = () => {
      const scrollY = window.scrollY
      const nearBottom = window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40
      if (nearBottom) {
        setActiveId(collected[collected.length - 1].id)
        return
      }
      const offset = 120
      let current = collected[0].id
      for (const node of nodes) {
        const top = node.getBoundingClientRect().top
        if (top <= offset) current = node.id
        else break
      }
      setActiveId(current)
    }

    updateActiveFromScroll()
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true })
    window.addEventListener('resize', updateActiveFromScroll)
    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll)
      window.removeEventListener('resize', updateActiveFromScroll)
    }
  }, [containerRef, watchKey])

  const jumpTo = (id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' })
    setActiveId(id)
  }

  const scrollToTop = () => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  if (items.length === 0) {
    return <aside className="doc-toc" aria-label={title} />
  }

  return (
    <aside className="doc-toc" aria-label={title}>
      <div className="doc-toc-inner">
        <p className="doc-toc-title">{title}</p>
        <nav aria-label={title}>
          <ul className="doc-toc-list">
            {items.map((item) => {
              const isActive = item.id === activeId
              return (
                <li key={item.id} className={join('doc-toc-item', item.level === 3 && 'doc-toc-item-sub')}>
                  <a
                    href={`#${item.id}`}
                    className={join('doc-toc-link', isActive && 'doc-toc-link-active')}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => {
                      event.preventDefault()
                      jumpTo(item.id)
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
        <button type="button" className="doc-toc-top" onClick={scrollToTop}>
          ↑ 返回顶部
        </button>
      </div>
    </aside>
  )
}
