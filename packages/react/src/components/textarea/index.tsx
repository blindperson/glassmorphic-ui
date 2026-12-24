'use client'

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type TextareaHTMLAttributes,
} from 'react'
import { join, mergeRefs } from '../../utils/internal.js'

export type GlassTextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> & {
  label: string
  hint?: string
  error?: string
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
  autoResize?: boolean
  containerClassName?: string
}

export const GlassTextarea = forwardRef<HTMLTextAreaElement, GlassTextareaProps>(function GlassTextarea({
  label,
  hint,
  error,
  size = 'md',
  showCount = false,
  autoResize = false,
  id: suppliedId,
  className,
  containerClassName,
  required,
  disabled,
  maxLength,
  value,
  defaultValue,
  onChange,
  rows = 3,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-textarea-${generatedId}`
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [props['aria-describedby'], hintId, errorId].filter(Boolean).join(' ') || undefined

  const innerRef = useRef<HTMLTextAreaElement>(null)
  const isControlled = value !== undefined
  const [internalLength, setInternalLength] = useState(() => String(defaultValue ?? '').length)
  const currentLength = isControlled ? String(value ?? '').length : internalLength

  const resize = () => {
    const el = innerRef.current
    if (!autoResize || !el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }

  useEffect(() => {
    resize()
  }, [value, autoResize])

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (!isControlled) setInternalLength(event.target.value.length)
    resize()
    onChange?.(event)
  }

  return (
    <div className={join('gm-textarea-field', `gm-textarea-field-${size}`, disabled && 'gm-textarea-field-disabled', containerClassName)}>
      <div className="gm-textarea-header">
        <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
        {showCount && (
          <span className="gm-textarea-count" aria-live="polite">
            {maxLength !== undefined ? `${currentLength} / ${maxLength}` : currentLength}
          </span>
        )}
      </div>
      <textarea
        {...props}
        ref={mergeRefs(innerRef, ref)}
        id={id}
        rows={rows}
        required={required}
        disabled={disabled}
        maxLength={maxLength}
        {...(isControlled ? { value } : { defaultValue })}
        onChange={handleChange}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={describedBy}
        className={join(
          'gm-textarea',
          `gm-textarea-${size}`,
          autoResize && 'gm-textarea-autoresize',
          Boolean(error) && 'gm-textarea-invalid',
          className,
        )}
      />
      {hint && <p id={hintId} className="gm-input-hint">{hint}</p>}
      {error && <p id={errorId} className="gm-input-error" role="alert">{error}</p>}
    </div>
  )
})
