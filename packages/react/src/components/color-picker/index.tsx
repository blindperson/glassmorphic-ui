'use client'

import { forwardRef, useEffect, useId, useState, type InputHTMLAttributes } from 'react'
import { join } from '../../utils/internal.js'

function normalizeHex(value: string) {
  const trimmed = value.trim()
  const hex = trimmed.startsWith('#') ? trimmed.slice(1) : trimmed
  if (/^[0-9a-fA-F]{6}$/.test(hex)) return `#${hex.toLowerCase()}`
  if (/^[0-9a-fA-F]{3}$/.test(hex)) return `#${hex.split('').map((c) => c + c).join('').toLowerCase()}`
  return null
}

export type GlassColorPickerProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'onChange'> & {
  value?: string
  defaultValue?: string
  onChange?: (color: string) => void
  presets?: string[]
  label?: string
}

export const GlassColorPicker = forwardRef<HTMLInputElement, GlassColorPickerProps>(function GlassColorPicker({
  value: controlledValue,
  defaultValue = '#81e3df',
  onChange,
  presets = ['#81e3df', '#a4eee0', '#ff8fa3', '#ffd188', '#b4c6ff', '#ffffff', '#101a37', '#7de1dc'],
  label,
  disabled,
  className,
  id: suppliedId,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-color-picker-${generatedId}`
  const labelId = `${id}-label`
  const helperId = `${id}-helper`
  const isControlled = controlledValue !== undefined
  const safeDefault = normalizeHex(defaultValue) ?? '#81e3df'
  const [internalValue, setInternalValue] = useState(safeDefault)
  const currentValue = normalizeHex(isControlled ? controlledValue : internalValue) ?? safeDefault
  const [hexDraft, setHexDraft] = useState(currentValue)

  useEffect(() => {
    setHexDraft(currentValue)
  }, [currentValue])

  const commit = (raw: string) => {
    const normalized = normalizeHex(raw)
    if (!normalized) return
    if (!isControlled) setInternalValue(normalized)
    setHexDraft(normalized)
    onChange?.(normalized)
  }

  const onHexChange = (raw: string) => {
    setHexDraft(raw)
    const normalized = normalizeHex(raw)
    if (normalized) {
      if (!isControlled) setInternalValue(normalized)
      onChange?.(normalized)
    }
  }

  const onHexBlur = () => {
    const normalized = normalizeHex(hexDraft)
    if (normalized) commit(normalized)
    else setHexDraft(currentValue)
  }

  return (
    <div className={join('gm-color-picker', disabled && 'gm-color-picker-disabled', className)}>
      {label && <label id={labelId} htmlFor={id} className="gm-color-picker-label">{label}</label>}
      <div className="gm-color-picker-row">
        <div className="gm-color-picker-swatch-wrap">
          <input
            {...props}
            ref={ref}
            id={id}
            type="color"
            value={currentValue}
            disabled={disabled}
            onChange={(event) => commit(event.target.value)}
            className="gm-color-picker-native"
            aria-describedby={helperId}
          />
          <span className="gm-color-picker-swatch" style={{ background: currentValue }} aria-hidden="true" />
        </div>
        <input
          type="text"
          value={hexDraft}
          disabled={disabled}
          onChange={(event) => onHexChange(event.target.value)}
          onBlur={onHexBlur}
          className="gm-color-picker-hex"
          aria-label={`${label ?? '颜色'} 十六进制值`}
          spellCheck={false}
        />
      </div>
      <div className="gm-color-picker-presets" role="group" aria-label="预设颜色">
        {presets.map((preset) => {
          const normalizedPreset = normalizeHex(preset)
          const isActive = normalizedPreset !== null && normalizedPreset === currentValue
          return (
            <button
              key={preset}
              type="button"
              className={join('gm-color-preset', isActive && 'gm-color-preset-active')}
              style={{ background: preset }}
              aria-label={`选择 ${preset}`}
              aria-pressed={isActive}
              disabled={disabled}
              onClick={() => commit(preset)}
            />
          )
        })}
      </div>
      <span id={helperId} className="gm-color-picker-value" aria-live="polite">{currentValue}</span>
    </div>
  )
})
