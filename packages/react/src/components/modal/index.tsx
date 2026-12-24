'use client'

import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { getFocusable, join, lockBodyScroll } from '../../utils/internal.js'
import { useGlass } from '../config-provider/index.js'

export type GlassModalProps = {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  title: string
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  className?: string
  closeLabel?: string
}

export function GlassModal({
  isOpen,
  onOpenChange,
  title,
  children,
  footer,
  size = 'md',
  className,
  closeLabel = '关闭对话框',
}: GlassModalProps) {
  const { theme, reduceTransparency, tokenStyle } = useGlass()
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const titleId = `gm-modal-${useId()}`

  useEffect(() => {
    if (!isOpen) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const timeout = window.setTimeout(() => {
      getFocusable(dialogRef.current).at(0)?.focus()
    }, 0)
    const unlock = lockBodyScroll()
    return () => {
      window.clearTimeout(timeout)
      unlock()
      openerRef.current?.focus()
    }
  }, [isOpen])

  if (!isOpen || typeof document === 'undefined') return null

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onOpenChange(false)
      return
    }
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusable = getFocusable(dialogRef.current)
    if (focusable.length === 0) {
      event.preventDefault()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div
      className={join('gm-modal-backdrop', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
      data-gm-theme={theme}
      data-gm-reduce-transparency={reduceTransparency || undefined}
      style={tokenStyle}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={join('gm-modal', `gm-modal-${size}`, 'gm-glass-thick', className)}
        onKeyDown={onKeyDown}
      >
        <div className="gm-modal-header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="gm-modal-close" aria-label={closeLabel} onClick={() => onOpenChange(false)}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="gm-modal-body">{children}</div>
        {footer && <div className="gm-modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
