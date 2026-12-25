'use client'

import { forwardRef, useState, type MouseEvent, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassBreadcrumbItem = {
  key: string
  title: ReactNode
  icon?: ReactNode
  href?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void
}

export type GlassBreadcrumbProps = {
  items: GlassBreadcrumbItem[]
  separator?: ReactNode
  /** Collapses middle items into an interactive ellipsis button when length exceeds maxItems */
  maxItems?: number
  ariaLabel?: string
  className?: string
}

export const GlassBreadcrumb = forwardRef<HTMLElement, GlassBreadcrumbProps>(function GlassBreadcrumb({
  items,
  separator = '/',
  maxItems,
  ariaLabel = 'Breadcrumb',
  className,
}, ref) {
  const [expanded, setExpanded] = useState(false)
  const shouldCollapse = !expanded && maxItems !== undefined && maxItems >= 2 && items.length > maxItems

  const visibleEntries: Array<GlassBreadcrumbItem | { key: '__ellipsis__'; ellipsis: true }> = shouldCollapse
    ? [
        items[0],
        { key: '__ellipsis__', ellipsis: true },
        ...items.slice(items.length - Math.max(1, maxItems - 1)),
      ]
    : items

  const lastIndex = visibleEntries.length - 1

  return (
    <nav ref={ref} aria-label={ariaLabel} className={join('gm-breadcrumb', className)}>
      <ol className="gm-breadcrumb-list">
        {visibleEntries.map((entry, index) => {
          const isLast = index === lastIndex
          if ('ellipsis' in entry) {
            return (
              <li key={entry.key} className="gm-breadcrumb-item">
                <button
                  type="button"
                  className="gm-breadcrumb-link gm-breadcrumb-ellipsis"
                  aria-label="展开全部路径"
                  onClick={() => setExpanded(true)}
                >
                  •••
                </button>
                {!isLast && <span className="gm-breadcrumb-separator" aria-hidden="true">{separator}</span>}
              </li>
            )
          }

          const item = entry
          const inner = (
            <>
              {item.icon && <span className="gm-breadcrumb-icon" aria-hidden="true">{item.icon}</span>}
              {item.title}
            </>
          )

          let content: ReactNode
          if (item.href) {
            content = (
              <a
                href={item.href}
                onClick={item.onClick}
                className="gm-breadcrumb-link"
                aria-current={isLast ? 'page' : undefined}
              >
                {inner}
              </a>
            )
          } else if (item.onClick) {
            content = (
              <button
                type="button"
                onClick={item.onClick}
                className="gm-breadcrumb-link"
                aria-current={isLast ? 'page' : undefined}
              >
                {inner}
              </button>
            )
          } else {
            content = (
              <span
                className="gm-breadcrumb-link gm-breadcrumb-link-inert"
                aria-current={isLast ? 'page' : undefined}
              >
                {inner}
              </span>
            )
          }

          return (
            <li key={item.key} className="gm-breadcrumb-item">
              {content}
              {!isLast && <span className="gm-breadcrumb-separator" aria-hidden="true">{separator}</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
})
