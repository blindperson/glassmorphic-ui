'use client'

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { join } from '../utils/internal.js'

export type GlassRadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const GlassRadio = forwardRef<HTMLInputElement, GlassRadioProps>(function GlassRadio({
  checked,
  defaultChecked,
  onCheckedChange,
  label,
  size = 'md',
  className,
  disabled,
  id: suppliedId,
  onChange: consumerOnChange,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-radio-${generatedId}`
  const isControlled = checked !== undefined

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return
    onCheckedChange?.(event.currentTarget.checked)
    consumerOnChange?.(event)
  }

  return (
    <label
      htmlFor={id}
      className={join('gm-radio', `gm-radio-${size}`, disabled && 'gm-radio-disabled', className)}
      aria-disabled={disabled || undefined}
    >
      <input
        {...props}
        ref={ref}
        id={id}
        type="radio"
        {...(isControlled ? { checked } : { defaultChecked })}
        onChange={onChange}
        disabled={disabled}
        className="gm-radio-input"
      />
      <span className="gm-radio-circle" aria-hidden="true">
        <span className="gm-radio-dot" />
      </span>
      {label && <span className="gm-radio-label">{label}</span>}
    </label>
  )
})
