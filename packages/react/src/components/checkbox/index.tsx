'use client'

import { forwardRef, useId, useLayoutEffect, useRef, useState, type FieldsetHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'
import { join, mergeRefs } from '../../utils/internal.js'

export type GlassCheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  indeterminate?: boolean
  label?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

const GlassCheckboxBase = forwardRef<HTMLInputElement, GlassCheckboxProps>(function GlassCheckbox({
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

export type GlassCheckboxGroupOption = {
  value: string
  label: ReactNode
  description?: ReactNode
  disabled?: boolean
}

export type GlassCheckboxGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> & {
  label?: ReactNode
  options: GlassCheckboxGroupOption[]
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (values: string[]) => void
  direction?: 'horizontal' | 'vertical'
  optionType?: 'default' | 'card'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

export const GlassCheckboxGroup = forwardRef<HTMLFieldSetElement, GlassCheckboxGroupProps>(function GlassCheckboxGroup({
  label,
  options,
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  direction = 'horizontal',
  optionType = 'default',
  size = 'md',
  disabled = false,
  className,
  ...props
}, ref) {
  const isControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue)
  const currentValues = isControlled ? controlledValue : internalValue

  const toggleValue = (val: string, checked: boolean) => {
    const next = checked
      ? Array.from(new Set([...currentValues, val]))
      : currentValues.filter((item) => item !== val)
    if (!isControlled) setInternalValue(next)
    onValueChange?.(next)
  }

  return (
    <fieldset
      {...props}
      ref={ref}
      disabled={disabled}
      className={join(
        'gm-choice-group',
        `gm-choice-group-${direction}`,
        optionType === 'card' && 'gm-choice-group-card',
        className,
      )}
    >
      {label && <legend className="gm-choice-group-legend">{label}</legend>}
      <div className="gm-choice-group-items">
        {options.map((opt) => {
          const itemDisabled = disabled || opt.disabled
          const isChecked = currentValues.includes(opt.value)
          return (
            <GlassCheckboxBase
              key={opt.value}
              value={opt.value}
              size={size}
              disabled={itemDisabled}
              checked={isChecked}
              onCheckedChange={(checked) => toggleValue(opt.value, checked)}
              className={join(
                optionType === 'card' && 'gm-choice-card',
                optionType === 'card' && isChecked && 'gm-choice-card-checked',
              )}
              label={
                opt.description ? (
                  <span className="gm-choice-card-body">
                    <span className="gm-choice-card-title">{opt.label}</span>
                    <span className="gm-choice-card-desc">{opt.description}</span>
                  </span>
                ) : opt.label
              }
            />
          )
        })}
      </div>
    </fieldset>
  )
})

export const GlassCheckbox = Object.assign(GlassCheckboxBase, {
  Group: GlassCheckboxGroup,
})
