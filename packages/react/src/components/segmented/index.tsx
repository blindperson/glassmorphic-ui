'use client'

import {
  forwardRef,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassSegmentedOption = {
  value: string
  label: ReactNode
  icon?: ReactNode
  disabled?: boolean
}

export type GlassSegmentedProps = {
  options: GlassSegmentedOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
  disabled?: boolean
  ariaLabel?: string
  className?: string
}

export const GlassSegmented = forwardRef<HTMLDivElement, GlassSegmentedProps>(function GlassSegmented({
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  size = 'md',
  block = false,
  disabled = false,
  ariaLabel = '分段选择',
  className,
}, ref) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const isControlled = controlledValue !== undefined
  const firstEnabled = options.find((opt) => !opt.disabled)?.value ?? options[0]?.value ?? ''
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled)
  const selectedValue = isControlled ? controlledValue : internalValue

  const enabledIndexes = useMemo(
    () => options.map((opt, idx) => (disabled || opt.disabled ? -1 : idx)).filter((idx) => idx !== -1),
    [options, disabled],
  )

  const selectedIndex = options.findIndex((opt) => opt.value === selectedValue)
  const tabbableIndex = selectedIndex >= 0 && enabledIndexes.includes(selectedIndex)
    ? selectedIndex
    : (enabledIndexes[0] ?? -1)

  const selectIndex = (index: number, shouldFocus = false) => {
    const option = options[index]
    if (!option || disabled || option.disabled) return
    if (!isControlled) setInternalValue(option.value)
    onChange?.(option.value)
    if (shouldFocus) itemRefs.current[index]?.focus()
  }

  const moveSelection = (currentIndex: number, direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return
    const pos = enabledIndexes.indexOf(currentIndex)
    const nextPos = pos < 0
      ? (direction === 1 ? 0 : enabledIndexes.length - 1)
      : (pos + direction + enabledIndexes.length) % enabledIndexes.length
    selectIndex(enabledIndexes[nextPos], true)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault()
        moveSelection(index, 1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault()
        moveSelection(index, -1)
        break
      case 'Home':
        event.preventDefault()
        if (enabledIndexes.length > 0) selectIndex(enabledIndexes[0], true)
        break
      case 'End':
        event.preventDefault()
        if (enabledIndexes.length > 0) selectIndex(enabledIndexes[enabledIndexes.length - 1], true)
        break
    }
  }

  return (
    <div
      ref={ref}
      role="radiogroup"
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      className={join(
        'gm-segmented',
        `gm-segmented-${size}`,
        block && 'gm-segmented-block',
        disabled && 'gm-segmented-disabled',
        className,
      )}
    >
      {options.map((option, index) => {
        const isSelected = option.value === selectedValue
        const isItemDisabled = disabled || Boolean(option.disabled)
        return (
          <button
            key={option.value}
            ref={(el) => { itemRefs.current[index] = el }}
            type="button"
            role="radio"
            aria-checked={isSelected}
            tabIndex={!isItemDisabled && index === tabbableIndex ? 0 : -1}
            disabled={isItemDisabled}
            className={join(
              'gm-segmented-item',
              isSelected && 'gm-segmented-item-selected',
              isItemDisabled && 'gm-segmented-item-disabled',
            )}
            onClick={() => selectIndex(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {option.icon && <span className="gm-segmented-icon" aria-hidden="true">{option.icon}</span>}
            <span className="gm-segmented-label">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
})
