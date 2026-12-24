'use client'

import { forwardRef, useEffect, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

export type GlassNotificationTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'
export type GlassNotificationPlacement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'

export type GlassNotificationProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: ReactNode
  description?: ReactNode
  tone?: GlassNotificationTone
  icon?: ReactNode | false
  timestamp?: ReactNode
  actions?: ReactNode
  closable?: boolean
  closeLabel?: string
  open?: boolean
  defaultOpen?: boolean
  onClose?: () => void
  duration?: number
  showProgress?: boolean
  floating?: boolean
  placement?: GlassNotificationPlacement
}

const defaultIcons: Record<GlassNotificationTone, string> = {
  neutral: '•',
  info: 'i',
  success: '✓',
  warning: '!',
  danger: '×',
}

export const GlassNotification = forwardRef<HTMLDivElement, GlassNotificationProps>(function GlassNotification({
  title,
  description,
  tone = 'info',
  icon,
  timestamp,
  actions,
  closable = true,
  closeLabel = '关闭通知',
  open: controlledOpen,
  defaultOpen = true,
  onClose,
  duration = 0,
  showProgress = false,
  floating = false,
  placement = 'top-right',
  className,
  style,
  ...props
}, ref) {
  const { theme, reduceTransparency, tokenStyle } = useGlass()
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = isControlled ? controlledOpen : internalOpen

  const handleClose = () => {
    if (!isControlled) setInternalOpen(false)
    onClose?.()
  }

  useEffect(() => {
    if (!isOpen || duration <= 0) return
    const timer = window.setTimeout(() => {
      if (!isControlled) setInternalOpen(false)
      onClose?.()
    }, duration)
    return () => window.clearTimeout(timer)
  }, [isOpen, duration, isControlled, onClose])

  if (!isOpen) return null

  const card = (
    <div
      {...props}
      ref={ref}
      role={tone === 'danger' ? 'alert' : 'status'}
      aria-live={tone === 'danger' ? 'assertive' : 'polite'}
      className={join(
        'gm-notification',
        `gm-feedback-${tone}`,
        floating && 'gm-notification-floating',
        className,
      )}
      style={
        showProgress && duration > 0
          ? ({ ...style, '--gm-notif-duration': `${duration}ms` } as CSSProperties)
          : style
      }
    >
      {icon !== false && (
        <span className="gm-notification-icon" aria-hidden="true">
          {icon ?? defaultIcons[tone]}
        </span>
      )}
      <div className="gm-notification-body">
        <div className="gm-notification-head">
          <strong className="gm-notification-title">{title}</strong>
          {timestamp && <span className="gm-notification-time">{timestamp}</span>}
        </div>
        {description && <div className="gm-notification-desc">{description}</div>}
        {actions && <div className="gm-notification-actions">{actions}</div>}
      </div>
      {closable && (
        <button
          type="button"
          className="gm-notification-close"
          aria-label={closeLabel}
          onClick={handleClose}
        >
          ×
        </button>
      )}
      {showProgress && duration > 0 && (
        <span className="gm-notification-progress" aria-hidden="true" />
      )}
    </div>
  )

  if (floating && typeof document !== 'undefined') {
    return createPortal(
      <div
        className={join(
          'gm-notification-portal',
          `gm-notification-portal-${placement}`,
          `gm-theme-${theme}`,
          reduceTransparency && 'gm-reduce-transparency',
        )}
        style={tokenStyle}
      >
        {card}
      </div>,
      document.body,
    )
  }

  return card
})
