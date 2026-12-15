import {
  cloneElement,
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from './glass.js'

function join(...names: Array<string | undefined | false>) {
  return names.filter(Boolean).join(' ')
}

export type GlassInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  hint?: string
  error?: string
  containerClassName?: string
}

export function GlassInput({
  label,
  hint,
  error,
  id: suppliedId,
  className,
  containerClassName,
  required,
  ...props
}: GlassInputProps) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-input-${generatedId}`
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [props['aria-describedby'], hintId, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className={join('gm-input-field', containerClassName)}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input {...props} id={id} required={required} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy} className={join('gm-input', error && 'gm-input-invalid', className)} />
      {hint && <p id={hintId} className="gm-input-hint">{hint}</p>}
      {error && <p id={errorId} className="gm-input-error" role="alert">{error}</p>}
    </div>
  )
}

export type GlassTooltipProps = {
  content: ReactNode
  children: ReactElement<{ 'aria-describedby'?: string }>
  className?: string
}

export function GlassTooltip({ content, children, className }: GlassTooltipProps) {
  const id = `gm-tooltip-${useId()}`
  const childDescribedBy = children.props['aria-describedby']
  const trigger = cloneElement(children, { 'aria-describedby': [childDescribedBy, id].filter(Boolean).join(' ') })

  return (
    <span className="gm-tooltip-wrap">
      {trigger}
      <span id={id} role="tooltip" className={join('gm-tooltip gm-glass-thick', className)}>{content}</span>
    </span>
  )
}

export type GlassModalProps = {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  title: string
  children: ReactNode
  footer?: ReactNode
  closeLabel?: string
}

function getFocusable(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((element) => !element.hasAttribute('hidden'))
}

export function GlassModal({ isOpen, onOpenChange, title, children, footer, closeLabel = '关闭对话框' }: GlassModalProps) {
  const { theme, reduceTransparency } = useGlass()
  const dialogRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const titleId = `gm-modal-${useId()}`

  useEffect(() => {
    if (!isOpen) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const timeout = window.setTimeout(() => getFocusable(dialogRef.current!).at(0)?.focus(), 0)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.clearTimeout(timeout)
      document.body.style.overflow = previousOverflow
      openerRef.current?.focus()
    }
  }, [isOpen])

  if (!isOpen || typeof document === 'undefined') return null

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') { onOpenChange(false); return }
    if (event.key !== 'Tab' || !dialogRef.current) return
    const focusable = getFocusable(dialogRef.current)
    if (focusable.length === 0) { event.preventDefault(); return }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }

  return createPortal(
    <div className={join('gm-modal-backdrop', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')} data-gm-theme={theme} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onOpenChange(false) }}>
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className="gm-modal gm-glass-thick" onKeyDown={onKeyDown}>
        <div className="gm-modal-header"><h2 id={titleId}>{title}</h2><button type="button" className="gm-modal-close" aria-label={closeLabel} onClick={() => onOpenChange(false)}>×</button></div>
        <div className="gm-modal-body">{children}</div>
        {footer && <div className="gm-modal-footer">{footer}</div>}
      </div>
    </div>,
    document.body,
  )
}
