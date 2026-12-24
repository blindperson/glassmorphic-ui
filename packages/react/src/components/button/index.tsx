'use client'

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { useGlass } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

export type GlassButtonVariant = 'tinted' | 'filled' | 'ghost'

export type GlassButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: GlassButtonVariant
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  danger?: boolean
  icon?: ReactNode
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(function GlassButton({
  variant = 'tinted',
  size: suppliedSize,
  loading = false,
  danger = false,
  icon,
  className,
  type = 'button',
  disabled: suppliedDisabled,
  children,
  ...props
}, ref) {
  const { componentSize, componentDisabled } = useGlass()
  const size = suppliedSize ?? componentSize
  const disabled = suppliedDisabled ?? componentDisabled
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={join(
        'gm-button',
        `gm-button-${variant}`,
        `gm-button-${size}`,
        danger && 'gm-button-danger',
        loading && 'gm-button-loading',
        className,
      )}
    >
      {loading && <span className="gm-button-spinner" aria-hidden="true" />}
      {!loading && icon && <span className="gm-button-icon" aria-hidden="true">{icon}</span>}
      <span className={join('gm-button-content', loading && 'gm-button-content-loading')}>{children}</span>
    </button>
  )
})
