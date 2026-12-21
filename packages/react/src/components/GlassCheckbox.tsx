'use client'

import { forwardRef, useId, useLayoutEffect, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { join, mergeRefs } from '../utils/internal.js'

export type GlassCheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  indeterminate?: boolean
  label?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const GlassCheckbox = forwardRef<HTMLInputElement, GlassCheckboxProps>(function GlassCheckbox({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  indeterminate = false,
  label,
  size = 'md',
  className,
  disabled,
  id: suppliedId,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-checkbox-${generatedId}`
  const inputRef = useRef<HTMLInputElement>(null)
  const isControlled = controlledChecked !== undefined
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const checked = isControlled ? controlledChecked : internalChecked

  useLayoutEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate
  }, [indeterminate, checked])

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return
    const next = event.target.checked
    if (!isControlled) setInternalChecked(next)
    onCheckedChange?.(next)
    props.onChange?.(event)
  }

  return (
    <label
      htmlFor={id}
      className={join('gm-checkbox', `gm-checkbox-${size}`, disabled && 'gm-checkbox-disabled', className)}
      aria-disabled={disabled || undefined}
    >
      <input
        {...props}
        ref={mergeRefs(inputRef, ref)}
        id={id}
        type="checkbox"
        {...(isControlled ? { checked } : { defaultChecked })}
        onChange={onChange}
        disabled={disabled}
        className="gm-checkbox-input"
      />
      <span className="gm-checkbox-box" aria-hidden="true">
        <svg className="gm-checkbox-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline className="gm-checkbox-check-mark" points="3.5 8.5 6.5 11.5 12.5 4.5" />
          <line className="gm-checkbox-indeterminate-mark" x1="4" y1="8" x2="12" y2="8" />
        </svg>
      </span>
      {label && <span className="gm-checkbox-label">{label}</span>}
    </label>
  )
})
