import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from './glass.js'
import { computeFloatingPosition, join, mergeRefs } from './internal.js'

// ---------------------------------------------------------------------------
// GlassSwitch
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// GlassCheckbox
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// GlassRadio
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// GlassSlider
// ---------------------------------------------------------------------------

function normalizeSliderValue(value: number, min: number, max: number) {
  const fallback = Number.isFinite(min) ? min : 0
  if (!Number.isFinite(value)) return fallback
  if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) return fallback
  return Math.min(max, Math.max(min, value))
}

export type GlassSliderProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'
> & {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  label: ReactNode
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  formatValue?: (value: number) => ReactNode
  hint?: ReactNode
  error?: ReactNode
}

export const GlassSlider = forwardRef<HTMLInputElement, GlassSliderProps>(function GlassSlider({
  value: controlledValue,
  defaultValue = 0,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  size = 'md',
  showValue = true,
  formatValue,
  hint,
  error,
  className,
  id: suppliedId,
  onChange: consumerOnChange,
  style,
  'aria-describedby': consumerDescribedBy,
  'aria-invalid': consumerInvalid,
  'aria-valuetext': consumerValueText,
  ...props
}, ref) {
  const generatedId = useId()
  const id = suppliedId ?? `gm-slider-${generatedId}`
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const isControlled = controlledValue !== undefined
  const safeMin = Number.isFinite(min) ? min : 0
  const safeMax = Number.isFinite(max) && max >= safeMin ? max : safeMin
  const safeStep = Number.isFinite(step) && step > 0 ? step : 1
  const [internalValue, setInternalValue] = useState(() => normalizeSliderValue(defaultValue, safeMin, safeMax))
  const currentValue = isControlled ? controlledValue : internalValue
  const normalizedValue = normalizeSliderValue(currentValue, safeMin, safeMax)
  const percent = safeMax <= safeMin ? 0 : Math.min(100, Math.max(0, ((normalizedValue - safeMin) / (safeMax - safeMin)) * 100))
  const displayedValue = formatValue ? formatValue(normalizedValue) : normalizedValue
  const formattedValueText = formatValue && typeof displayedValue === 'string' && displayedValue !== String(normalizedValue)
    ? displayedValue
    : undefined
  const describedBy = [consumerDescribedBy, hint ? hintId : undefined, error ? errorId : undefined]
    .filter(Boolean)
    .join(' ') || undefined
  const sliderStyle = { ...style, '--gm-slider-percent': `${percent}%` } as CSSProperties

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const valueAsNumber = event.currentTarget.valueAsNumber
    const rawNextValue = Number.isFinite(valueAsNumber) ? valueAsNumber : Number(event.currentTarget.value)
    const nextValue = normalizeSliderValue(rawNextValue, safeMin, safeMax)
    if (!isControlled) setInternalValue(nextValue)
    onValueChange?.(nextValue)
    consumerOnChange?.(event)
  }

  return (
    <div className={join('gm-slider', `gm-slider-${size}`, Boolean(error) && 'gm-slider-error', className)}>
      <div className="gm-slider-header">
        <label htmlFor={id} className="gm-slider-label">{label}</label>
        {showValue && <output htmlFor={id} className="gm-slider-value">{displayedValue}</output>}
      </div>
      <input
        {...props}
        ref={ref}
        id={id}
        type="range"
        min={safeMin}
        max={safeMax}
        step={safeStep}
        {...(isControlled ? { value: normalizedValue } : { defaultValue: normalizedValue })}
        onChange={onChange}
        className="gm-slider-input"
        style={sliderStyle}
        aria-describedby={describedBy}
        aria-invalid={error ? true : consumerInvalid}
        aria-valuetext={consumerValueText ?? formattedValueText}
      />
      {hint && <div id={hintId} className="gm-slider-hint">{hint}</div>}
      {error && <div id={errorId} className="gm-slider-error-message" role="alert">{error}</div>}
    </div>
  )
})

// ---------------------------------------------------------------------------
// GlassSelect
// ---------------------------------------------------------------------------

export type GlassSelectOption = {
  value: string
  label: ReactNode
  disabled?: boolean
}

export type GlassSelectProps = {
  options: GlassSelectOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  placeholder?: string
  label?: string
  hint?: ReactNode
  error?: ReactNode
  id?: string
  name?: string
  required?: boolean
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  clearable?: boolean
  className?: string
  'aria-label'?: string
  'aria-describedby'?: string
}

export const GlassSelect = forwardRef<HTMLButtonElement, GlassSelectProps>(function GlassSelect({
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  placeholder = '请选择',
  label,
  hint,
  error,
  id: suppliedId,
  name,
  required,
  disabled,
  size = 'md',
  clearable = false,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': consumerDescribedBy,
}, ref) {
  const { theme, reduceTransparency } = useGlass()
  const generatedId = useId()
  const id = suppliedId ?? `gm-select-${generatedId}`
  const labelId = `${id}-label`
  const listboxId = `${id}-listbox`
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [consumerDescribedBy, hintId, errorId].filter(Boolean).join(' ') || undefined

  const isControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue ?? '')
  const selectedValue = isControlled ? controlledValue : internalValue

  const [isOpen, setIsOpen] = useState(false)
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [popupStyle, setPopupStyle] = useState<CSSProperties>({ position: 'fixed', top: 0, left: 0, width: 200 })
  const controlRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const clearPendingRef = useRef(false)
  const listboxRef = useRef<HTMLUListElement>(null)
  const optionRefs = useRef<Array<HTMLLIElement | null>>([])

  const selectedIndex = options.findIndex((option) => option.value === selectedValue)
  const selectedOption = options[selectedIndex]

  const enabledIndexes = useMemo(() => options
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index !== -1), [options])

  const updatePopupPosition = useCallback(() => {
    const triggerRect = controlRef.current?.getBoundingClientRect()
    if (!triggerRect) return
    const width = Math.max(triggerRect.width, 160)
    const measuredHeight = listboxRef.current?.offsetHeight || Math.min(260, options.length * 46 + 12)
    const { top, left } = computeFloatingPosition(triggerRect, width, measuredHeight, { offset: 6, margin: 12 })
    setPopupStyle({ position: 'fixed', top, left, width })
  }, [options.length])

  const close = useCallback((restoreFocus = true) => {
    setIsOpen(false)
    setHighlightedIndex(-1)
    if (restoreFocus) triggerRef.current?.focus()
  }, [])

  const selectIndex = (index: number) => {
    const option = options[index]
    if (!option || option.disabled) return
    if (!isControlled) setInternalValue(option.value)
    onChange?.(option.value)
    close()
  }

  useLayoutEffect(() => {
    if (!isOpen) return
    updatePopupPosition()
  }, [isOpen, updatePopupPosition])

  useEffect(() => {
    if (!isOpen) return
    const onClickOutside = (event: globalThis.MouseEvent) => {
      const target = event.target as Node
      if (!listboxRef.current?.contains(target) && !controlRef.current?.contains(target)) {
        close(false)
      }
    }
    const onReposition = (event: Event) => {
      if (event.target instanceof Node && listboxRef.current?.contains(event.target)) return
      updatePopupPosition()
    }
    document.addEventListener('mousedown', onClickOutside)
    window.addEventListener('resize', onReposition)
    window.addEventListener('scroll', onReposition, true)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      window.removeEventListener('resize', onReposition)
      window.removeEventListener('scroll', onReposition, true)
    }
  }, [isOpen, close, updatePopupPosition])

  useEffect(() => {
    if (!isOpen) return
    const highlightedOption = options[highlightedIndex]
    if (!highlightedOption || highlightedOption.disabled) {
      const fallbackIndex = selectedIndex >= 0 && !options[selectedIndex]?.disabled
        ? selectedIndex
        : enabledIndexes[0] ?? -1
      setHighlightedIndex(fallbackIndex)
    }
  }, [isOpen, highlightedIndex, options, selectedIndex, enabledIndexes])

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0) {
      const element = optionRefs.current[highlightedIndex]
      if (element && typeof element.scrollIntoView === 'function') {
        element.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [isOpen, highlightedIndex])

  const moveHighlight = (direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return
    const current = highlightedIndex >= 0 ? highlightedIndex : selectedIndex
    const currentEnabledIndex = enabledIndexes.indexOf(current)
    const nextEnabledIndex = currentEnabledIndex < 0
      ? (direction === 1 ? 0 : enabledIndexes.length - 1)
      : (currentEnabledIndex + direction + enabledIndexes.length) % enabledIndexes.length
    setHighlightedIndex(enabledIndexes[nextEnabledIndex])
  }

  const openList = () => {
    setIsOpen(true)
    setHighlightedIndex(selectedIndex >= 0 && !options[selectedIndex]?.disabled ? selectedIndex : enabledIndexes[0] ?? -1)
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault()
        if (!isOpen) openList()
        else moveHighlight(event.key === 'ArrowDown' ? 1 : -1)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (isOpen && highlightedIndex >= 0) selectIndex(highlightedIndex)
        else openList()
        break
      case 'Escape':
        if (isOpen) { event.preventDefault(); close() }
        break
      case 'Home':
        if (isOpen) { event.preventDefault(); setHighlightedIndex(enabledIndexes[0] ?? -1) }
        break
      case 'End':
        if (isOpen) { event.preventDefault(); setHighlightedIndex(enabledIndexes[enabledIndexes.length - 1] ?? -1) }
        break
      case 'Tab':
        if (isOpen) close(false)
        break
    }
  }

  const onOptionClick = (event: MouseEvent<HTMLLIElement>, index: number) => {
    event.preventDefault()
    selectIndex(index)
  }

  const onOptionMouseEnter = (index: number) => {
    if (!options[index]?.disabled) setHighlightedIndex(index)
  }

  const onListboxKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    switch (event.key) {
      case 'ArrowDown': event.preventDefault(); moveHighlight(1); break
      case 'ArrowUp': event.preventDefault(); moveHighlight(-1); break
      case 'Home': event.preventDefault(); setHighlightedIndex(enabledIndexes[0] ?? -1); break
      case 'End': event.preventDefault(); setHighlightedIndex(enabledIndexes[enabledIndexes.length - 1] ?? -1); break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (highlightedIndex >= 0) selectIndex(highlightedIndex)
        break
      case 'Escape': event.preventDefault(); close(); break
    }
  }

  const clear = () => {
    if (!isControlled) setInternalValue('')
    onChange?.('')
  }

  const showClear = Boolean(clearable && selectedValue && !disabled)

  useLayoutEffect(() => {
    if (clearPendingRef.current && !showClear) {
      clearPendingRef.current = false
      triggerRef.current?.focus()
    }
  }, [showClear])

  const activeDescendant = isOpen && highlightedIndex >= 0 && options[highlightedIndex] && !options[highlightedIndex].disabled
    ? `${id}-option-${highlightedIndex}`
    : undefined

  const listbox = isOpen && typeof document !== 'undefined'
    ? createPortal(
        <div
          className={join('gm-select-portal', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
          data-gm-theme={theme}
          data-gm-reduce-transparency={reduceTransparency || undefined}
        >
          <ul
            ref={listboxRef}
            id={listboxId}
            role="listbox"
            aria-labelledby={label ? labelId : ariaLabel ? undefined : id}
            aria-label={!label ? ariaLabel : undefined}
            tabIndex={-1}
            style={popupStyle}
            className={join('gm-select-listbox', 'gm-glass-thick')}
            onKeyDown={onListboxKeyDown}
          >
            {options.map((option, index) => {
              const isSelected = option.value === selectedValue
              const isHighlighted = index === highlightedIndex
              const isDisabled = !!option.disabled
              return (
                <li
                  key={option.value}
                  ref={(element) => { optionRefs.current[index] = element }}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  aria-disabled={isDisabled || undefined}
                  tabIndex={-1}
                  className={join(
                    'gm-select-option',
                    isSelected && 'gm-select-option-selected',
                    isHighlighted && 'gm-select-option-highlighted',
                    isDisabled && 'gm-select-option-disabled',
                  )}
                  onClick={(event) => { if (!isDisabled) onOptionClick(event, index) }}
                  onMouseEnter={() => onOptionMouseEnter(index)}
                >
                  <span className="gm-select-option-label">{option.label}</span>
                  {isSelected && <span className="gm-select-option-check" aria-hidden="true">✓</span>}
                </li>
              )
            })}
          </ul>
        </div>,
        document.body,
      )
    : null

  return (
    <div className={join('gm-select', `gm-select-${size}`, Boolean(error) && 'gm-select-error', disabled && 'gm-select-disabled', className)}>
      {label && (
        <span id={labelId} className="gm-select-label">
          {label}{required && <span aria-hidden="true"> *</span>}
        </span>
      )}
      {name && <input type="hidden" name={name} value={selectedValue} required={required} />}
      <div ref={controlRef} className={join('gm-select-control', showClear && 'gm-select-control-clear')}>
        <button
          ref={mergeRefs(triggerRef, ref)}
          id={id}
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={isOpen ? listboxId : undefined}
          aria-labelledby={label ? labelId : undefined}
          aria-label={!label ? ariaLabel : undefined}
          aria-describedby={describedBy}
          aria-invalid={error ? true : undefined}
          aria-required={required || undefined}
          aria-activedescendant={activeDescendant}
          disabled={disabled}
          className={join('gm-select-trigger', 'gm-glass-regular', `gm-select-trigger-${size}`, isOpen && 'gm-select-open', Boolean(error) && 'gm-select-trigger-invalid')}
          onClick={() => { if (isOpen) close(); else openList() }}
          onKeyDown={onTriggerKeyDown}
        >
          <span className={join('gm-select-value', !selectedOption && 'gm-select-placeholder')}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <span className="gm-select-arrow" aria-hidden="true" />
        </button>
        {showClear && (
          <button
            type="button"
            className="gm-select-clear"
            aria-label="清空选择"
            onClick={() => { clearPendingRef.current = true; clear() }}
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
      {hint && <p id={hintId} className="gm-select-hint">{hint}</p>}
      {error && <p id={errorId} className="gm-select-error-message" role="alert">{error}</p>}
      {listbox}
    </div>
  )
})
