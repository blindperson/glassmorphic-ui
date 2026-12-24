'use client'

import {
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassFloatButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: ReactNode
  label: string
  description?: ReactNode
  badge?: ReactNode
  variant?: 'tinted' | 'filled'
  shape?: 'circle' | 'square'
  position?: 'fixed' | 'static'
  offset?: { right?: number; bottom?: number }
}

const GlassFloatButtonBase = forwardRef<HTMLButtonElement, GlassFloatButtonProps>(function GlassFloatButton({
  icon,
  label,
  description,
  badge,
  variant = 'tinted',
  shape = 'circle',
  position = 'static',
  offset,
  className,
  style,
  type = 'button',
  ...props
}, ref) {
  const inlineStyle: CSSProperties = {
    ...(position === 'fixed'
      ? {
          right: offset?.right ?? 24,
          bottom: offset?.bottom ?? 24,
        }
      : {}),
    ...style,
  }

  return (
    <button
      {...props}
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      style={inlineStyle}
      className={join(
        'gm-float-btn',
        `gm-float-btn-${variant}`,
        `gm-float-btn-${shape}`,
        position === 'fixed' && 'gm-float-btn-fixed',
        Boolean(description) && 'gm-float-btn-has-desc',
        className,
      )}
    >
      <span className="gm-float-btn-icon" aria-hidden="true">{icon}</span>
      {description && <span className="gm-float-btn-desc">{description}</span>}
      {badge !== undefined && badge !== null && (
        <span className="gm-float-btn-badge" aria-hidden="true">{badge}</span>
      )}
    </button>
  )
})

export type GlassFloatButtonGroupProps = HTMLAttributes<HTMLDivElement> & {
  icon?: ReactNode
  closeIcon?: ReactNode
  label?: string
  trigger?: 'click'
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  direction?: 'up' | 'down' | 'left' | 'right'
  position?: 'fixed' | 'static'
  offset?: { right?: number; bottom?: number }
  variant?: 'tinted' | 'filled'
  shape?: 'circle' | 'square'
  children: ReactNode
}

export const GlassFloatButtonGroup = forwardRef<HTMLDivElement, GlassFloatButtonGroupProps>(function GlassFloatButtonGroup({
  icon = '+',
  closeIcon = '×',
  label = '快捷操作组',
  trigger,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  direction = 'up',
  position = 'static',
  offset,
  variant = 'filled',
  shape = 'circle',
  children,
  className,
  style,
  ...props
}, ref) {
  const isCollapsible = trigger === 'click'
  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = isCollapsible ? (isControlled ? controlledOpen : internalOpen) : true

  const toggle = () => {
    const next = !isOpen
    if (!isControlled) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const inlineStyle: CSSProperties = {
    ...(position === 'fixed'
      ? {
          right: offset?.right ?? 24,
          bottom: offset?.bottom ?? 24,
        }
      : {}),
    ...style,
  }

  return (
    <div
      {...props}
      ref={ref}
      role="group"
      aria-label={label}
      style={inlineStyle}
      className={join(
        'gm-float-group',
        `gm-float-group-${direction}`,
        position === 'fixed' && 'gm-float-group-fixed',
        className,
      )}
    >
      {isOpen && (
        <div className="gm-float-group-items">
          {children}
        </div>
      )}
      {isCollapsible && (
        <GlassFloatButtonBase
          icon={isOpen ? closeIcon : icon}
          label={isOpen ? `收起${label}` : `展开${label}`}
          variant={variant}
          shape={shape}
          aria-expanded={isOpen}
          onClick={toggle}
        />
      )}
    </div>
  )
})

export const GlassFloatButton = Object.assign(GlassFloatButtonBase, {
  Group: GlassFloatButtonGroup,
})
