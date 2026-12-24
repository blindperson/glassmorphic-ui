'use client'

import { useState, type ReactElement, type ReactNode } from 'react'
import { join, type FloatingPlacement } from '../../utils/internal.js'
import { GlassButton } from '../button/index.js'
import { GlassPopover } from '../popover/index.js'

export type GlassPopconfirmProps = {
  title: ReactNode
  description?: ReactNode
  children: ReactElement
  okText?: string
  cancelText?: string
  okDanger?: boolean
  confirmLoading?: boolean
  onConfirm?: () => unknown
  onCancel?: () => void
  placement?: FloatingPlacement
  open?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  className?: string
}

export function GlassPopconfirm({
  title,
  description,
  children,
  okText = '确认',
  cancelText = '取消',
  okDanger = false,
  confirmLoading = false,
  onConfirm,
  onCancel,
  placement = 'top-start',
  open: controlledOpen,
  onOpenChange,
  disabled = false,
  className,
}: GlassPopconfirmProps) {
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(false)
  const [asyncLoading, setAsyncLoading] = useState(false)
  const isOpen = isControlled ? controlledOpen : internalOpen
  const isLoading = confirmLoading || asyncLoading

  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const handleCancel = () => {
    onCancel?.()
    setOpen(false)
  }

  const handleConfirm = async () => {
    if (!onConfirm) {
      setOpen(false)
      return
    }
    try {
      const result = onConfirm()
      if (result && typeof (result as Promise<void>).then === 'function') {
        setAsyncLoading(true)
        await result
      }
      setOpen(false)
    } finally {
      setAsyncLoading(false)
    }
  }

  const body = (
    <div className="gm-popconfirm">
      <div className="gm-popconfirm-row">
        <span className={join('gm-popconfirm-icon', okDanger && 'gm-popconfirm-icon-danger')} aria-hidden="true">!</span>
        <div className="gm-popconfirm-copy">
          <div className="gm-popconfirm-title">{title}</div>
          {description !== undefined && description !== null && (
            <div className="gm-popconfirm-description">{description}</div>
          )}
        </div>
      </div>
      <div className="gm-popconfirm-actions">
        <GlassButton size="sm" variant="ghost" disabled={isLoading} onClick={handleCancel}>
          {cancelText}
        </GlassButton>
        <GlassButton size="sm" variant="filled" danger={okDanger} loading={isLoading} onClick={handleConfirm}>
          {okText}
        </GlassButton>
      </div>
    </div>
  )

  return (
    <GlassPopover
      open={isOpen}
      onOpenChange={(next) => {
        if (!next && isLoading) return
        setOpen(next)
      }}
      placement={placement}
      disabled={disabled}
      className={className}
      contentClassName="gm-popconfirm-surface"
      content={body}
    >
      {children}
    </GlassPopover>
  )
}
