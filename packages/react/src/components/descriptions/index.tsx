'use client'

import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import type { GlassVariant } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

export type GlassDescriptionItem = {
  key?: string
  label: ReactNode
  value: ReactNode
  span?: number
}

export type GlassDescriptionsProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title?: ReactNode
  extra?: ReactNode
  items: GlassDescriptionItem[]
  columns?: 1 | 2 | 3 | 4
  bordered?: boolean
  layout?: 'horizontal' | 'vertical'
  size?: 'sm' | 'md'
  variant?: GlassVariant | 'plain'
}

export const GlassDescriptions = forwardRef<HTMLDivElement, GlassDescriptionsProps>(function GlassDescriptions({
  title,
  extra,
  items,
  columns = 2,
  bordered = false,
  layout = 'horizontal',
  size = 'md',
  variant = 'thick',
  className,
  style,
  ...props
}, ref) {
  const surfaceClass = variant === 'plain' ? 'gm-descriptions-plain' : `gm-glass-${variant}`
  const gridStyle: CSSProperties = {
    '--gm-desc-cols': String(columns),
  } as CSSProperties

  return (
    <div
      {...props}
      ref={ref}
      className={join(
        'gm-descriptions',
        `gm-descriptions-${size}`,
        `gm-descriptions-${layout}`,
        bordered && 'gm-descriptions-bordered',
        surfaceClass,
        className,
      )}
      style={style}
    >
      {(title || extra) && (
        <div className="gm-descriptions-header">
          {title && <div className="gm-descriptions-title">{title}</div>}
          {extra && <div className="gm-descriptions-extra">{extra}</div>}
        </div>
      )}
      <dl className="gm-descriptions-grid" style={gridStyle}>
        {items.map((item, index) => {
          const span = item.span ? Math.min(Math.max(1, item.span), columns) : undefined
          return (
            <div
              key={item.key ?? `desc-${index}`}
              className="gm-descriptions-item"
              style={span ? ({ '--gm-desc-span': String(span) } as CSSProperties) : undefined}
            >
              <dt className="gm-descriptions-label">{item.label}</dt>
              <dd className="gm-descriptions-value">{item.value}</dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
})
