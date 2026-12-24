'use client'

import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { join } from '../../utils/internal.js'

export type GlassSwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  checkedLabel?: ReactNode
  uncheckedLabel?: ReactNode
}

export const GlassSwitch = forwardRef<HTMLInputElement, GlassSwitchProps>(function GlassSwitch({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  label,
  size = 'md',
  checkedLabel,
  uncheckedLabel,
  className,
  disabled,
  id: suppliedId,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-switch-${generatedId}`
  const isControlled = controlledChecked !== undefined
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const checked = isControlled ? controlledChecked : internalChecked

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return
    const next = event.target.checked
    if (!isControlled) setInternalChecked(next)
    onCheckedChange?.(next)
    props.onChange?.(event)
  }

  const stateLabel = checked ? checkedLabel : uncheckedLabel
  const hasStateLabels = Boolean(checkedLabel || uncheckedLabel)

  return (
    <label
      htmlFor={id}
      className={join('gm-switch', `gm-switch-${size}`, hasStateLabels && 'gm-switch-labeled', disabled && 'gm-switch-disabled', className)}
      aria-disabled={disabled || undefined}
    >
      <input
        {...props}
        ref={ref}
        id={id}
        type="checkbox"
        role="switch"
        aria-checked={checked}
        {...(isControlled ? { checked } : { defaultChecked })}
        onChange={onChange}
        disabled={disabled}
        className="gm-switch-input"
      />
      <span
        className="gm-switch-track"
        aria-hidden="true"
        data-checked-label={checkedLabel ? String(checkedLabel) : undefined}
        data-unchecked-label={uncheckedLabel ? String(uncheckedLabel) : undefined}
      >
        <span className="gm-switch-thumb" />
        {stateLabel && <span className="gm-switch-state-label" aria-hidden="true">{stateLabel}</span>}
      </span>
      {label && <span className="gm-switch-label">{label}</span>}
    </label>
  )
})
