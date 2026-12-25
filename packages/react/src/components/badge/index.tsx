'use client'

import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassBadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
export type GlassBadgeSize = 'sm' | 'md' | 'lg'
export type GlassBadgeStatus = 'default' | 'processing' | 'success' | 'warning' | 'error'

export type GlassBadgeProps = Omit<HTMLAttributes<HTMLSpanElement>, 'content'> & {
  content?: ReactNode
  dot?: boolean
  /** Inline status dot mode (Ant Design Badge status + text) */
  status?: GlassBadgeStatus
  text?: ReactNode
  /** Pulsing halo on dot / processing status */
  pulse?: boolean
  /** Pixel [x, y] offset when attached to children */
  offset?: [number, number]
  max?: number
  showZero?: boolean
  tone?: GlassBadgeTone
  size?: GlassBadgeSize
  children?: ReactNode
  label?: string
}

const statusToTone: Record<GlassBadgeStatus, GlassBadgeTone> = {
  default: 'neutral',
  processing: 'accent',
  success: 'success',
  warning: 'warning',
  error: 'danger',
}

export const GlassBadge = forwardRef<HTMLSpanElement, GlassBadgeProps>(function GlassBadge({
  content,
  dot = false,
  status,
  text,
  pulse = false,
  offset,
  max = 99,
  showZero = false,
  tone = 'danger',
  size = 'md',
  children,
  label,
  className,
  ...props
}, ref) {
  const hasChildren = children !== undefined && children !== null

  // Inline status dot + text mode
  if (status && !hasChildren) {
    const resolvedTone = statusToTone[status]
    const shouldPulse = pulse || status === 'processing'
    return (
      <span {...props} ref={ref} className={join('gm-badge-status', `gm-badge-status-${size}`, className)}>
        <span
          className={join(
            'gm-badge-status-dot',
            `gm-badge-${resolvedTone}`,
            shouldPulse && 'gm-badge-pulse',
          )}
          aria-hidden="true"
        />
        {text !== undefined && text !== null && <span className="gm-badge-status-text">{text}</span>}
        {label && <span className="gm-sr-only">{label}</span>}
      </span>
    )
  }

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
  const hideVisualBadge = Boolean(label) || dot
  const badgeStyle: CSSProperties | undefined = offset && hasChildren
    ? { right: -offset[0], top: offset[1] }
    : undefined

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
              pulse && 'gm-badge-pulse',
            )}
            style={badgeStyle}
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
