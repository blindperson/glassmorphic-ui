'use client'

import { forwardRef, useId, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'
import { GlassSkeleton } from '../skeleton/index.js'

export type GlassListItem = {
  key: string
  title: ReactNode
  description?: ReactNode
  avatar?: ReactNode
  actions?: ReactNode[]
  onClick?: () => void
}

export type GlassListGrid = {
  columns?: 1 | 2 | 3 | 4
  gap?: number
}

export type GlassListProps = {
  items: GlassListItem[]
  bordered?: boolean
  split?: boolean
  loading?: boolean
  header?: ReactNode
  footer?: ReactNode
  emptyText?: ReactNode
  grid?: GlassListGrid
  className?: string
} & Omit<HTMLAttributes<HTMLUListElement>, 'className'>

export const GlassList = forwardRef<HTMLUListElement, GlassListProps>(function GlassList({
  items,
  bordered = false,
  split = true,
  loading = false,
  header,
  footer,
  emptyText = '暂无列表数据',
  grid,
  className,
  style,
  ...props
}, ref) {
  const baseId = `gm-list-${useId()}`
  const gridStyle: CSSProperties | undefined = grid
    ? {
        ...style,
        '--gm-list-cols': String(grid.columns ?? 2),
        ...(grid.gap !== undefined ? { gap: `${grid.gap}px` } : {}),
      } as CSSProperties
    : style

  const listNode = (
    <ul
      {...props}
      ref={ref}
      style={gridStyle}
      aria-busy={loading || undefined}
      className={join(
        'gm-list',
        bordered && !header && !footer && 'gm-list-bordered',
        split && !grid && 'gm-list-split',
        Boolean(grid) && 'gm-list-grid',
        className,
      )}
      aria-label={props['aria-label'] ?? '列表'}
    >
      {loading ? (
        Array.from({ length: 3 }, (_, idx) => (
          <li key={`sk-${idx}`} className="gm-list-item gm-list-skeleton-item">
            <GlassSkeleton variant="text" lines={2} size="sm" />
          </li>
        ))
      ) : items.length === 0 ? (
        <li className="gm-list-empty">{emptyText}</li>
      ) : (
        items.map((item, index) => {
          const hasActions = Boolean(item.actions?.length)
          const mainBody = (
            <>
              {item.avatar && <span className="gm-list-item-avatar">{item.avatar}</span>}
              <span className="gm-list-item-content">
                <span className="gm-list-item-title">{item.title}</span>
                {item.description && <span className="gm-list-item-description">{item.description}</span>}
              </span>
            </>
          )
          return (
            <li
              key={item.key}
              id={`${baseId}-item-${index}`}
              className={join('gm-list-item', item.onClick && 'gm-list-item-clickable')}
            >
              <div className="gm-list-item-wrap">
                {item.onClick ? (
                  <button type="button" className="gm-list-item-main gm-list-item-button" onClick={item.onClick}>
                    {mainBody}
                  </button>
                ) : (
                  <div className="gm-list-item-main">{mainBody}</div>
                )}
                {hasActions && (
                  <div className="gm-list-item-actions">
                    {item.actions?.map((action, actionIndex) => (
                      <span key={actionIndex} className="gm-list-item-action">{action}</span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          )
        })
      )}
    </ul>
  )

  if (!header && !footer) return listNode

  return (
    <div className={join('gm-list-shell', bordered && 'gm-list-bordered')}>
      {header && <div className="gm-list-header">{header}</div>}
      {listNode}
      {footer && <div className="gm-list-footer">{footer}</div>}
    </div>
  )
})
