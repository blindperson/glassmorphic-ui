'use client'

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { getFocusable, join, lockBodyScroll } from '../../utils/internal.js'
import { GlassButton } from '../button/index.js'
import { useGlass } from '../config-provider/index.js'

export type GlassModalProps = {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  title: string
  children: ReactNode
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  centered?: boolean
  closable?: boolean
  maskClosable?: boolean
  onOk?: () => unknown
  okText?: string
  cancelText?: string
  okDanger?: boolean
  confirmLoading?: boolean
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
  centered = true,
  closable = true,
  maskClosable = true,
  onOk,
  okText = '确认',
  cancelText = '取消',
  okDanger = false,
  confirmLoading = false,
  className,
  closeLabel = '关闭对话框',
}: GlassModalProps) {
  const { theme, reduceTransparency, tokenStyle } = useGlass()
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const titleId = `gm-modal-${useId()}`
  const [asyncLoading, setAsyncLoading] = useState(false)
  const isConfirming = confirmLoading || asyncLoading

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

  const handleOk = async () => {
    if (!onOk || isConfirming) return
    try {
      const result = onOk()
      if (result && typeof (result as Promise<unknown>).then === 'function') {
        setAsyncLoading(true)
        await result
      }
      onOpenChange(false)
    } finally {
      setAsyncLoading(false)
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      if (!closable) return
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

  const resolvedFooter = footer !== undefined
    ? footer
    : onOk
      ? (
        <>
          <GlassButton variant="ghost" disabled={isConfirming} onClick={() => onOpenChange(false)}>
            {cancelText}
          </GlassButton>
          <GlassButton variant="filled" danger={okDanger} loading={isConfirming} onClick={() => { void handleOk() }}>
            {okText}
          </GlassButton>
        </>
      )
      : null

  return createPortal(
    <div
      className={join(
        'gm-modal-backdrop',
        !centered && 'gm-modal-backdrop-top',
        `gm-theme-${theme}`,
        reduceTransparency && 'gm-reduce-transparency',
      )}
      data-gm-theme={theme}
      data-gm-reduce-transparency={reduceTransparency || undefined}
      style={tokenStyle}
      role="presentation"
      onMouseDown={(event) => {
        if (maskClosable && event.target === event.currentTarget) onOpenChange(false)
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
          {closable && (
            <button type="button" className="gm-modal-close" aria-label={closeLabel} onClick={() => onOpenChange(false)}>
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>
        <div className="gm-modal-body">{children}</div>
        {resolvedFooter && <div className="gm-modal-footer">{resolvedFooter}</div>}
      </div>
    </div>,
    document.body,
  )
}
