'use client'

import {
  forwardRef,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { useGlass } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

export type GlassButtonVariant = 'tinted' | 'filled' | 'ghost'
export type GlassButtonShape = 'default' | 'round' | 'circle'
export type GlassButtonIconPosition = 'start' | 'end'

export type GlassButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: GlassButtonVariant
  size?: 'sm' | 'md' | 'lg'
  shape?: GlassButtonShape
  block?: boolean
  loading?: boolean
  danger?: boolean
  icon?: ReactNode
  iconPosition?: GlassButtonIconPosition
  /** Renders as a native anchor element styled as a glass button when provided */
  href?: string
  target?: AnchorHTMLAttributes<HTMLAnchorElement>['target']
  rel?: AnchorHTMLAttributes<HTMLAnchorElement>['rel']
}

const GlassButtonBase = forwardRef<HTMLButtonElement, GlassButtonProps>(function GlassButton({
  variant = 'tinted',
  size: suppliedSize,
  shape = 'default',
  block = false,
  loading = false,
  danger = false,
  icon,
  iconPosition = 'start',
  href,
  target,
  rel,
  className,
  type = 'button',
  disabled: suppliedDisabled,
  onClick,
  children,
  ...props
}, ref) {
  const { componentSize, componentDisabled } = useGlass()
  const size = suppliedSize ?? componentSize
  const disabled = suppliedDisabled ?? componentDisabled
  const isDisabled = Boolean(disabled || loading)
  const hasChildren = children !== undefined && children !== null && children !== false && children !== ''

  const classes = join(
    'gm-button',
    `gm-button-${variant}`,
    `gm-button-${size}`,
    shape !== 'default' && `gm-button-shape-${shape}`,
    block && 'gm-button-block',
    danger && 'gm-button-danger',
    loading && 'gm-button-loading',
    !hasChildren && 'gm-button-icon-only',
    className,
  )

  const iconEl = loading
    ? <span className="gm-button-spinner" aria-hidden="true" />
    : icon
      ? <span className="gm-button-icon" aria-hidden="true">{icon}</span>
      : null

  const inner = (
    <>
      {iconPosition === 'start' && iconEl}
      {hasChildren && (
        <span className={join('gm-button-content', loading && 'gm-button-content-loading')}>
          {children}
        </span>
      )}
      {iconPosition === 'end' && iconEl}
    </>
  )

  if (href !== undefined) {
    const safeRel = rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)
    const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (isDisabled) {
        event.preventDefault()
        return
      }
      onClick?.(event as unknown as MouseEvent<HTMLButtonElement>)
    }
    return (
      <a
        {...(props as unknown as AnchorHTMLAttributes<HTMLAnchorElement>)}
        ref={ref as unknown as React.Ref<HTMLAnchorElement>}
        href={isDisabled ? undefined : href}
        target={target}
        rel={safeRel}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : props.tabIndex}
        onClick={handleAnchorClick}
        className={join(classes, isDisabled && 'gm-button-disabled')}
      >
        {inner}
      </a>
    )
  }

  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={onClick}
      className={classes}
    >
      {inner}
    </button>
  )
})

export type GlassButtonGroupProps = HTMLAttributes<HTMLDivElement> & {
  attached?: boolean
  orientation?: 'horizontal' | 'vertical'
}

export const GlassButtonGroup = forwardRef<HTMLDivElement, GlassButtonGroupProps>(function GlassButtonGroup({
  attached = true,
  orientation = 'horizontal',
  className,
  children,
  ...props
}, ref) {
  return (
    <div
      {...props}
      ref={ref}
      role={props.role ?? 'group'}
      className={join(
        'gm-button-group',
        attached && 'gm-button-group-attached',
        `gm-button-group-${orientation}`,
        className,
      )}
    >
      {children}
    </div>
  )
})

export const GlassButton = Object.assign(GlassButtonBase, {
  Group: GlassButtonGroup,
})
