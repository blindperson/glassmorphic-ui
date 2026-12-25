'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'
import type { GlassVariant } from '../config-provider/index.js'
import { GlassSkeleton } from '../skeleton/index.js'

export type GlassCardProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  variant?: GlassVariant
  interactive?: boolean
  edgeHighlight?: boolean
  bordered?: boolean
  size?: 'sm' | 'md' | 'lg'
  radius?: 'sm' | 'md' | 'lg' | 'xl'
  title?: ReactNode
  extra?: ReactNode
  cover?: ReactNode
  footer?: ReactNode
  actions?: ReactNode[]
  loading?: boolean
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(function GlassCard({
  variant = 'regular',
  interactive = false,
  edgeHighlight = true,
  bordered = true,
  size = 'md',
  radius = 'lg',
  title,
  extra,
  cover,
  footer,
  actions,
  loading = false,
  className,
  children,
  ...props
}, ref) {
  const hasHeader = title !== undefined || extra !== undefined
  const hasFooter = footer !== undefined || (actions !== undefined && actions.length > 0)
  const isStructured = hasHeader || cover !== undefined || hasFooter || loading

  return (
    <div
      {...props}
      ref={ref}
      className={join(
        `gm-glass-${variant}`,
        'gm-card',
        `gm-card-size-${size}`,
        `gm-card-radius-${radius}`,
        interactive && 'gm-card-interactive',
        edgeHighlight ? 'gm-card-edge' : 'gm-card-no-edge',
        !bordered && 'gm-card-borderless',
        isStructured && 'gm-card-structured',
        className,
      )}
    >
      {isStructured ? (
        <>
          {cover !== undefined && <div className="gm-card-cover">{cover}</div>}
          {hasHeader && (
            <div className="gm-card-header">
              {title !== undefined && <div className="gm-card-title">{title}</div>}
              {extra !== undefined && <div className="gm-card-extra">{extra}</div>}
            </div>
          )}
          <div className="gm-card-body">
            {loading ? <GlassSkeleton variant="text" lines={3} size="md" /> : children}
          </div>
          {footer !== undefined && <div className="gm-card-footer">{footer}</div>}
          {actions !== undefined && actions.length > 0 && (
            <div className="gm-card-actions">
              {actions.map((action, index) => (
                <div key={index} className="gm-card-action-item">{action}</div>
              ))}
            </div>
          )}
        </>
      ) : (
        children
      )}
    </div>
  )
})
