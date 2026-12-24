'use client'

import { forwardRef, type HTMLAttributes } from 'react'
import { join } from '../../utils/internal.js'

export type GlassTagVariant = 'tinted' | 'outline' | 'solid'
export type GlassTagTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
export type GlassTagSize = 'sm' | 'md' | 'lg'

export type GlassTagProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: GlassTagVariant
  tone?: GlassTagTone
  size?: GlassTagSize
  closable?: boolean
  onClose?: () => void
  closeLabel?: string
}

export const GlassTag = forwardRef<HTMLSpanElement, GlassTagProps>(function GlassTag({
  variant = 'tinted',
  tone = 'neutral',
  size = 'md',
  closable = false,
  onClose,
  closeLabel = '移除标签',
  className,
  children,
  ...props
}, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={join('gm-tag', `gm-tag-${variant}`, `gm-tag-${tone}`, `gm-tag-${size}`, className)}
    >
      {children}
      {closable && (
        <button
          type="button"
          className="gm-tag-close"
          aria-label={closeLabel}
          onClick={(event) => {
            event.stopPropagation()
            onClose?.()
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </span>
  )
})
