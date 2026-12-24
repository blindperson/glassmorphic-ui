'use client'

import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassListItem = {
  key: string
  title: ReactNode
  description?: ReactNode
  avatar?: ReactNode
  actions?: ReactNode[]
  onClick?: () => void
}

export type GlassListProps = {
  items: GlassListItem[]
  bordered?: boolean
  split?: boolean
  className?: string
} & Omit<HTMLAttributes<HTMLUListElement>, 'className'>

export const GlassList = forwardRef<HTMLUListElement, GlassListProps>(function GlassList({
  items,
  bordered = false,
  split = true,
  className,
  ...props
}, ref) {
  const baseId = `gm-list-${useId()}`

  return (
    <ul
      {...props}
      ref={ref}
      className={join('gm-list', bordered && 'gm-list-bordered', split && 'gm-list-split', className)}
      aria-label={props['aria-label'] ?? '列表'}
    >
      {items.map((item, index) => {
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
      })}
    </ul>
  )
})
