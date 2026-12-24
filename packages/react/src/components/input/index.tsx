'use client'

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { useGlass } from '../config-provider/index.js'
import { join } from '../../utils/internal.js'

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
  size: suppliedSize,
  prefix,
  suffix,
  id: suppliedId,
  className,
  containerClassName,
  required,
  disabled: suppliedDisabled,
  ...props
}, ref) {
  const { componentSize, componentDisabled } = useGlass()
  const size = suppliedSize ?? componentSize
  const disabled = suppliedDisabled ?? componentDisabled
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
