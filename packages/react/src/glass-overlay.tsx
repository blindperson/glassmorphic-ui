import {
  cloneElement,
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from './glass.js'
import { getFocusable, join, lockBodyScroll } from './internal.js'

export type GlassInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label: string
  hint?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
  prefix?: ReactNode
  suffix?: ReactNode
  containerClassName?: string
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(function GlassInput({
  label,
  hint,
  error,
  size = 'md',
  prefix,
  suffix,
  id: suppliedId,
  className,
  containerClassName,
  required,
  disabled,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-input-${generatedId}`
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [props['aria-describedby'], hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={join('gm-input-field', `gm-input-field-${size}`, disabled && 'gm-input-field-disabled', containerClassName)}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <div
        className={join(
          'gm-input-wrap',
          `gm-input-wrap-${size}`,
          prefix !== undefined && prefix !== null && 'gm-input-has-prefix',
          suffix !== undefined && suffix !== null && 'gm-input-has-suffix',
          Boolean(error) && 'gm-input-wrap-invalid',
          disabled && 'gm-input-wrap-disabled',
        )}
      >
        {prefix !== undefined && prefix !== null && <span className="gm-input-prefix" aria-hidden="true">{prefix}</span>}
        <input
          {...props}
          ref={ref}
          id={id}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={describedBy}
          className={join('gm-input', `gm-input-${size}`, Boolean(error) && 'gm-input-invalid', className)}
        />
        {suffix !== undefined && suffix !== null && <span className="gm-input-suffix" aria-hidden="true">{suffix}</span>}
      </div>
      {hint && <p id={hintId} className="gm-input-hint">{hint}</p>}
      {error && <p id={errorId} className="gm-input-error" role="alert">{error}</p>}
    </div>
  )
})

export type GlassTooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export type GlassTooltipProps = {
  content: ReactNode
  children: ReactElement<{
    'aria-describedby'?: string
    onKeyDown?: (event: KeyboardEvent<HTMLElement>) => void
    onBlur?: (event: FocusEvent<HTMLElement>) => void
  }>
  placement?: GlassTooltipPlacement
  className?: string
}

export function GlassTooltip({ content, children, placement = 'top', className }: GlassTooltipProps) {
  const id = `gm-tooltip-${useId()}`
  const [dismissed, setDismissed] = useState(false)
  const childDescribedBy = children.props['aria-describedby']

  const trigger = cloneElement(children, {
    'aria-describedby': [childDescribedBy, id].filter(Boolean).join(' '),
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'Escape') {
        setDismissed(true)
      }
      children.props.onKeyDown?.(event)
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      setDismissed(false)
      children.props.onBlur?.(event)
    },
  })

  return (
    <span
      className={join('gm-tooltip-wrap', dismissed && 'gm-tooltip-dismissed')}
      onPointerLeave={() => setDismissed(false)}
      onPointerEnter={() => setDismissed(false)}
    >
      {trigger}
      <span
        id={id}
        role="tooltip"
        className={join('gm-tooltip', `gm-tooltip-${placement}`, 'gm-glass-thick', className)}
      >
        {content}
      </span>
    </span>
  )
}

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
  const { theme, reduceTransparency } = useGlass()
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
