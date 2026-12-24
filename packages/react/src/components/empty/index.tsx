'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassEmptySize = 'sm' | 'md' | 'lg'
export type GlassEmptyVariant = 'plain' | 'contained'
export type GlassEmptyTone = 'neutral' | 'error'

export type GlassEmptyProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title?: ReactNode
  description?: ReactNode
  icon?: ReactNode | false
  action?: ReactNode
  size?: GlassEmptySize
  variant?: GlassEmptyVariant
  tone?: GlassEmptyTone
}

export const GlassEmpty = forwardRef<HTMLDivElement, GlassEmptyProps>(function GlassEmpty({
  title,
  description,
  icon,
  action,
  size = 'md',
  variant = 'plain',
  tone = 'neutral',
  className,
  ...props
}, ref) {
  const resolvedTitle = title === undefined ? (tone === 'error' ? '加载失败' : '暂无数据') : title
  const defaultIcon = tone === 'error' ? '!' : '◇'

  return (
    <div
      {...props}
      ref={ref}
      className={join('gm-empty', `gm-empty-${size}`, `gm-empty-${variant}`, `gm-empty-${tone}`, className)}
    >
      {icon !== false && (
        icon === undefined
          ? <div className="gm-empty-icon" aria-hidden="true">{defaultIcon}</div>
          : <div className="gm-empty-icon">{icon}</div>
      )}
      <div className="gm-empty-content">
        {resolvedTitle !== null && <div className="gm-empty-title">{resolvedTitle}</div>}
        {description !== undefined && description !== null && <div className="gm-empty-description">{description}</div>}
      </div>
      {action !== undefined && action !== null && <div className="gm-empty-action">{action}</div>}
    </div>
  )
})
