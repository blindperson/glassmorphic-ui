'use client'

import { forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassBadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
export type GlassBadgeSize = 'sm' | 'md' | 'lg'

export type GlassBadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, 'content'> & {
  content?: ReactNode
  dot?: boolean
  max?: number
  showZero?: boolean
  tone?: GlassBadgeTone
  size?: GlassBadgeSize
  children?: ReactNode
  label?: string
}

export const GlassBadge = forwardRef<HTMLSpanElement, GlassBadgeProps>(function GlassBadge({
  content,
  dot = false,
  max = 99,
  showZero = false,
  tone = 'danger',
  size = 'md',
  children,
  label,
  className,
  ...props
}, ref) {
  const safeMax = Number.isFinite(max) && max >= 0 ? Math.floor(max) : 99
  const numericContent = typeof content === 'number'
  const normalizedContent = numericContent
    ? Number.isFinite(content) && content >= 0 ? content : 0
    : content
  const isVisible = dot || (normalizedContent !== null && normalizedContent !== undefined && !(numericContent && normalizedContent === 0 && !showZero))
  const displayedContent = dot
    ? undefined
    : numericContent && typeof normalizedContent === 'number' && normalizedContent > safeMax
      ? `${safeMax}+`
      : normalizedContent
  const hasChildren = children !== undefined && children !== null
  const hideVisualBadge = Boolean(label) || dot

  return (
    <span
      {...props}
      ref={ref}
      className={join('gm-badge-wrapper', hasChildren && 'gm-badge-has-children', className)}
    >
      {children}
      {isVisible && (
        <>
          <span
            className={join(
              'gm-badge',
              `gm-badge-${tone}`,
              `gm-badge-${size}`,
              dot && 'gm-badge-dot',
            )}
            aria-hidden={hideVisualBadge || undefined}
          >
            {displayedContent}
          </span>
          {label && <span className="gm-sr-only">{label}</span>}
        </>
      )}
    </span>
  )
})
