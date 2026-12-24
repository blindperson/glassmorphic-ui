'use client'

import { forwardRef, type MouseEvent, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassBreadcrumbItem = {
  key: string
  title: ReactNode
  href?: string
  onClick?: (event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void
}

export type GlassBreadcrumbProps = {
  items: GlassBreadcrumbItem[]
  separator?: ReactNode
  ariaLabel?: string
  className?: string
}

export const GlassBreadcrumb = forwardRef<HTMLElement, GlassBreadcrumbProps>(function GlassBreadcrumb({
  items,
  separator = '/',
  ariaLabel = 'Breadcrumb',
  className,
}, ref) {
  const lastIndex = items.length - 1

  return (
    <nav ref={ref} aria-label={ariaLabel} className={join('gm-breadcrumb', className)}>
      <ol className="gm-breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === lastIndex
          let content: ReactNode
          if (item.href) {
            content = (
              <a
                href={item.href}
                onClick={item.onClick}
                className="gm-breadcrumb-link"
                aria-current={isLast ? 'page' : undefined}
              >
                {item.title}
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
                {item.title}
              </button>
            )
          } else {
            content = (
              <span
                className="gm-breadcrumb-link gm-breadcrumb-link-inert"
                aria-current={isLast ? 'page' : undefined}
              >
                {item.title}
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
