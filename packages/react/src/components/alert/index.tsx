'use client'

import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassAlertTone = 'info' | 'success' | 'warning' | 'danger'
export type GlassAlertVariant = 'tinted' | 'solid'
export type GlassAlertSize = 'sm' | 'md' | 'lg'

export type GlassAlertProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'title'> & {
  tone?: GlassAlertTone
  variant?: GlassAlertVariant
  size?: GlassAlertSize
  title?: ReactNode
  description?: ReactNode
  children?: ReactNode
  icon?: ReactNode | false
  showIcon?: boolean
  banner?: boolean
  action?: ReactNode
  closable?: boolean
  closeLabel?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  live?: 'off' | 'polite' | 'assertive'
}

const alertIcons: Record<GlassAlertTone, string> = {
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '×',
}

export const GlassAlert = forwardRef<HTMLDivElement, GlassAlertProps>(function GlassAlert({
  tone = 'info',
  variant = 'tinted',
  size = 'md',
  title,
  description,
  children,
  icon,
  showIcon = true,
  banner = false,
  action,
  closable = false,
  closeLabel = '关闭提示',
  open: controlledOpen,
  defaultOpen = true,
  onOpenChange,
  live = 'off',
  className,
  ...props
}, ref) {
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = isControlled ? controlledOpen : internalOpen

  if (!isOpen) return null

  const close = () => {
    if (!isControlled) setInternalOpen(false)
    onOpenChange?.(false)
  }

  const body = description ?? children
  const shouldShowIcon = showIcon && icon !== false

  const liveProps = live === 'off'
    ? {}
    : {
        role: live === 'assertive' ? 'alert' : 'status',
        'aria-live': live,
        'aria-atomic': true as const,
      }

  return (
    <div
      {...props}
      {...liveProps}
      ref={ref}
      className={join(
        'gm-alert',
        `gm-alert-${tone}`,
        `gm-alert-${variant}`,
        `gm-alert-${size}`,
        banner && 'gm-alert-banner',
        className,
      )}
    >
      {shouldShowIcon && (
        icon === undefined
          ? <span className="gm-alert-icon" aria-hidden="true">{alertIcons[tone]}</span>
          : <span className="gm-alert-icon">{icon}</span>
      )}
      <div className="gm-alert-content">
        {title !== undefined && title !== null && <div className="gm-alert-title">{title}</div>}
        {body !== undefined && body !== null && <div className="gm-alert-description">{body}</div>}
      </div>
      {action !== undefined && action !== null && <div className="gm-alert-action">{action}</div>}
      {closable && (
        <button type="button" className="gm-alert-close" aria-label={closeLabel} onClick={close}>
          <span aria-hidden="true">×</span>
        </button>
      )}
    </div>
  )
})
