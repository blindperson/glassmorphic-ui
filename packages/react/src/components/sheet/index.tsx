'use client'

import { useEffect, useId, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { getFocusable, join, lockBodyScroll } from '../../utils/internal.js'
import { useGlass } from '../config-provider/index.js'

export type GlassSheetProps = {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  title: string
  children: ReactNode
  extra?: ReactNode
  footer?: ReactNode
  side?: 'right' | 'left' | 'top' | 'bottom'
  size?: 'sm' | 'md' | 'lg'
  closable?: boolean
  maskClosable?: boolean
  className?: string
  closeLabel?: string
}

export function GlassSheet({
  isOpen,
  onOpenChange,
  title,
  children,
  extra,
  footer,
  side = 'right',
  size = 'md',
  closable = true,
  maskClosable = true,
  className,
  closeLabel = '关闭侧栏',
}: GlassSheetProps) {
  const { theme, reduceTransparency, tokenStyle } = useGlass()
  const sheetRef = useRef<HTMLElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const titleId = `gm-sheet-${useId()}`

  useEffect(() => {
    if (!isOpen) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const timeout = window.setTimeout(() => {
      getFocusable(sheetRef.current).at(0)?.focus()
    }, 0)
    const unlock = lockBodyScroll()
    return () => {
      window.clearTimeout(timeout)
      unlock()
      openerRef.current?.focus()
    }
  }, [isOpen])

  if (!isOpen || typeof document === 'undefined') return null

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      if (!closable) return
      event.stopPropagation()
      onOpenChange(false)
      return
    }
    if (event.key !== 'Tab' || !sheetRef.current) return
    const focusable = getFocusable(sheetRef.current)
    if (!focusable.length) {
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
      className={join('gm-sheet-backdrop', `gm-sheet-backdrop-${side}`, `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
      data-gm-theme={theme}
      data-gm-reduce-transparency={reduceTransparency || undefined}
      style={tokenStyle}
      role="presentation"
      onMouseDown={(event) => {
        if (maskClosable && event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <aside
        ref={sheetRef}
        className={join('gm-sheet', `gm-sheet-${side}`, `gm-sheet-size-${size}`, 'gm-glass-thick', className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
      >
        <header className="gm-sheet-header">
          <h2 id={titleId}>{title}</h2>
          <div className="gm-sheet-header-actions">
            {extra}
            {closable && (
              <button type="button" className="gm-modal-close" aria-label={closeLabel} onClick={() => onOpenChange(false)}>
                <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
        </header>
        <div className="gm-sheet-body">{children}</div>
        {footer && <footer className="gm-sheet-footer">{footer}</footer>}
      </aside>
    </div>,
    document.body,
  )
}
