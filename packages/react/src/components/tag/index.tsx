'use client'

import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react'
import { useGlass } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

export type GlassTagVariant = 'tinted' | 'outline' | 'solid'
export type GlassTagTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
export type GlassTagSize = 'sm' | 'md' | 'lg'

export type GlassTagProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: GlassTagVariant
  tone?: GlassTagTone
  size?: GlassTagSize
  icon?: ReactNode
  bordered?: boolean
  closable?: boolean
  onClose?: () => void
  closeLabel?: string
  /** Renders as an accessible native toggle button (CheckableTag) when true */
  checkable?: boolean
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
}

export const GlassTag = forwardRef<HTMLSpanElement, GlassTagProps>(function GlassTag({
  variant = 'tinted',
  tone = 'neutral',
  size: suppliedSize,
  icon,
  bordered = true,
  closable = false,
  onClose,
  closeLabel = '移除标签',
  checkable = false,
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  disabled: suppliedDisabled,
  className,
  children,
  onClick,
  ...props
}, ref) {
  const { componentSize, componentDisabled } = useGlass()
  const size = suppliedSize ?? componentSize
  const disabled = suppliedDisabled ?? componentDisabled

  const isControlled = controlledChecked !== undefined
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const isChecked = isControlled ? controlledChecked : internalChecked

  if (checkable) {
    const toggle = () => {
      if (disabled) return
      const next = !isChecked
      if (!isControlled) setInternalChecked(next)
      onCheckedChange?.(next)
    }
    return (
      <button
        {...(props as unknown as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        ref={ref as unknown as React.Ref<HTMLButtonElement>}
        type="button"
        disabled={disabled}
        aria-pressed={isChecked}
        onClick={(event) => {
          toggle()
          onClick?.(event as unknown as React.MouseEvent<HTMLSpanElement>)
        }}
        className={join(
          'gm-tag',
          'gm-tag-checkable',
          isChecked ? 'gm-tag-solid' : `gm-tag-${variant}`,
          `gm-tag-${isChecked ? (tone === 'neutral' ? 'accent' : tone) : tone}`,
          `gm-tag-${size}`,
          !bordered && 'gm-tag-borderless',
          isChecked && 'gm-tag-checked',
          className,
        )}
      >
        {icon && <span className="gm-tag-icon" aria-hidden="true">{icon}</span>}
        {children}
      </button>
    )
  }

  return (
    <span
      {...props}
      ref={ref}
      onClick={onClick}
      className={join(
        'gm-tag',
        `gm-tag-${variant}`,
        `gm-tag-${tone}`,
        `gm-tag-${size}`,
        !bordered && 'gm-tag-borderless',
        className,
      )}
    >
      {icon && <span className="gm-tag-icon" aria-hidden="true">{icon}</span>}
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
