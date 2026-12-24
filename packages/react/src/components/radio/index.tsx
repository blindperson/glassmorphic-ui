'use client'

import { forwardRef, useId, useState, type FieldsetHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassRadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: ReactNode
  size?: 'sm' | 'md' | 'lg'
}

const GlassRadioBase = forwardRef<HTMLInputElement, GlassRadioProps>(function GlassRadio({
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

export type GlassRadioGroupOption = {
  value: string
  label: ReactNode
  description?: ReactNode
  disabled?: boolean
}

export type GlassRadioGroupProps = Omit<FieldsetHTMLAttributes<HTMLFieldSetElement>, 'onChange'> & {
  label?: ReactNode
  name?: string
  options: GlassRadioGroupOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  direction?: 'horizontal' | 'vertical'
  optionType?: 'default' | 'card'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}

export const GlassRadioGroup = forwardRef<HTMLFieldSetElement, GlassRadioGroupProps>(function GlassRadioGroup({
  label,
  name: suppliedName,
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  direction = 'horizontal',
  optionType = 'default',
  size = 'md',
  disabled = false,
  className,
  ...props
}, ref) {
  const generatedId = useId()
  const name = suppliedName ?? `gm-radio-group-${generatedId}`
  const isControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = useState<string>(defaultValue ?? '')
  const currentValue = isControlled ? controlledValue : internalValue

  const selectValue = (next: string) => {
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
          const isChecked = currentValue === opt.value
          return (
            <GlassRadioBase
              key={opt.value}
              name={name}
              value={opt.value}
              size={size}
              disabled={itemDisabled}
              checked={isChecked}
              onCheckedChange={(checked) => {
                if (checked) selectValue(opt.value)
              }}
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

export const GlassRadio = Object.assign(GlassRadioBase, {
  Group: GlassRadioGroup,
})
