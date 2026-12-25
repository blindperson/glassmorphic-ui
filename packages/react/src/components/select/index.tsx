'use client'

import {
  Fragment,
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { computeFloatingPosition, join, mergeRefs } from '../../utils/internal.js'
import { useGlass } from '../config-provider/index.js'

export type GlassSelectOption = {
  value: string
  label: ReactNode
  description?: ReactNode
  icon?: ReactNode
  group?: string
  disabled?: boolean
}

export type GlassSelectProps = {
  options: GlassSelectOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Enables multi-select tag mode (uses values / defaultValues / onValuesChange) */
  multiple?: boolean
  values?: string[]
  defaultValues?: string[]
  onValuesChange?: (values: string[]) => void
  maxTagCount?: number
  /** Enables inline search filtering inside the dropdown portal */
  searchable?: boolean
  searchPlaceholder?: string
  emptyText?: ReactNode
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

function getOptionSearchText(option: GlassSelectOption): string {
  const parts: string[] = [option.value]
  if (typeof option.label === 'string' || typeof option.label === 'number') parts.push(String(option.label))
  if (typeof option.description === 'string' || typeof option.description === 'number') parts.push(String(option.description))
  if (option.group) parts.push(option.group)
  return parts.join(' ').toLowerCase()
}

export const GlassSelect = forwardRef<HTMLButtonElement, GlassSelectProps>(function GlassSelect({
  options,
  value: controlledValue,
  defaultValue,
  onChange,
  multiple = false,
  values: controlledValues,
  defaultValues,
  onValuesChange,
  maxTagCount,
  searchable = false,
  searchPlaceholder = '搜索选项…',
  emptyText = '未找到匹配选项',
  placeholder = '请选择',
  label,
  hint,
  error,
  id: suppliedId,
  name,
  required,
  disabled: suppliedDisabled,
  size: suppliedSize,
  clearable = false,
  className,
  'aria-label': ariaLabel,
  'aria-describedby': consumerDescribedBy,
}, ref) {
  const { theme, reduceTransparency, tokenStyle, componentSize, componentDisabled } = useGlass()
  const size = suppliedSize ?? componentSize
  const disabled = suppliedDisabled ?? componentDisabled

  const generatedId = useId()
  const id = suppliedId ?? `gm-select-${generatedId}`
  const labelId = `${id}-label`
  const listboxId = `${id}-listbox`
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [consumerDescribedBy, hintId, errorId].filter(Boolean).join(' ') || undefined

  const isSingleControlled = controlledValue !== undefined
  const [internalValue, setInternalValue] = useState(defaultValue ?? '')
  const selectedValue = isSingleControlled ? controlledValue : internalValue

  const isMultiControlled = controlledValues !== undefined
  const [internalValues, setInternalValues] = useState<string[]>(defaultValues ?? [])
  const selectedValues = isMultiControlled ? controlledValues : internalValues

  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [highlightedIndex, setHighlightedIndex] = useState(-1)
  const [popupStyle, setPopupStyle] = useState<CSSProperties>({ position: 'fixed', top: 0, left: 0, width: 200 })

  const controlRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const clearPendingRef = useRef(false)
  const popupRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const optionRefs = useRef<Array<HTMLLIElement | null>>([])

  const filteredOptions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!searchable || !q) return options
    return options.filter((opt) => getOptionSearchText(opt).includes(q))
  }, [options, searchable, searchQuery])

  const selectedOption = options.find((option) => option.value === selectedValue)
  const selectedOptionList = useMemo(
    () => selectedValues.map((val) => options.find((o) => o.value === val)).filter((o): o is GlassSelectOption => Boolean(o)),
    [options, selectedValues],
  )

  const enabledIndexes = useMemo(() => filteredOptions
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index !== -1), [filteredOptions])

  const updatePopupPosition = useCallback(() => {
    const triggerRect = controlRef.current?.getBoundingClientRect()
    if (!triggerRect) return
    const width = Math.max(triggerRect.width, 180)
    const measuredHeight = popupRef.current?.offsetHeight || Math.min(300, filteredOptions.length * 46 + (searchable ? 56 : 12))
    const { top, left } = computeFloatingPosition(triggerRect, width, measuredHeight, { offset: 6, margin: 12 })
    setPopupStyle({ position: 'fixed', top, left, width })
  }, [filteredOptions.length, searchable])

  const close = useCallback((restoreFocus = true) => {
    setIsOpen(false)
    setSearchQuery('')
    setHighlightedIndex(-1)
    if (restoreFocus) triggerRef.current?.focus()
  }, [])

  const selectIndex = (index: number) => {
    const option = filteredOptions[index]
    if (!option || option.disabled) return
    if (multiple) {
      const exists = selectedValues.includes(option.value)
      const next = exists
        ? selectedValues.filter((v) => v !== option.value)
        : [...selectedValues, option.value]
      if (!isMultiControlled) setInternalValues(next)
      onValuesChange?.(next)
      return
    }
    if (!isSingleControlled) setInternalValue(option.value)
    onChange?.(option.value)
    close()
  }

  const removeTag = (val: string) => {
    if (disabled) return
    const next = selectedValues.filter((v) => v !== val)
    if (!isMultiControlled) setInternalValues(next)
    onValuesChange?.(next)
  }

  useLayoutEffect(() => {
    if (!isOpen) return
    updatePopupPosition()
  }, [isOpen, filteredOptions.length, updatePopupPosition])

  useEffect(() => {
    if (isOpen && searchable) {
      window.setTimeout(() => searchInputRef.current?.focus(), 0)
    }
  }, [isOpen, searchable])

  useEffect(() => {
    if (!isOpen) return
    const onClickOutside = (event: globalThis.MouseEvent) => {
      const target = event.target as Node
      if (!popupRef.current?.contains(target) && !controlRef.current?.contains(target)) {
        close(false)
      }
    }
    const onReposition = (event: Event) => {
      if (event.target instanceof Node && popupRef.current?.contains(event.target)) return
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
    const highlightedOption = filteredOptions[highlightedIndex]
    if (!highlightedOption || highlightedOption.disabled) {
      const selectedIdx = multiple
        ? -1
        : filteredOptions.findIndex((o) => o.value === selectedValue)
      const fallbackIndex = selectedIdx >= 0 && !filteredOptions[selectedIdx]?.disabled
        ? selectedIdx
        : enabledIndexes[0] ?? -1
      setHighlightedIndex(fallbackIndex)
    }
  }, [isOpen, highlightedIndex, filteredOptions, selectedValue, multiple, enabledIndexes])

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
    const current = highlightedIndex
    const currentEnabledIndex = enabledIndexes.indexOf(current)
    const nextEnabledIndex = currentEnabledIndex < 0
      ? (direction === 1 ? 0 : enabledIndexes.length - 1)
      : (currentEnabledIndex + direction + enabledIndexes.length) % enabledIndexes.length
    setHighlightedIndex(enabledIndexes[nextEnabledIndex])
  }

  const openList = () => {
    setIsOpen(true)
    const selectedIdx = multiple ? -1 : options.findIndex((o) => o.value === selectedValue)
    setHighlightedIndex(selectedIdx >= 0 && !options[selectedIdx]?.disabled ? selectedIdx : options.findIndex((o) => !o.disabled))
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
    if (!filteredOptions[index]?.disabled) setHighlightedIndex(index)
  }

  const onPopupKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    switch (event.key) {
      case 'ArrowDown': event.preventDefault(); moveHighlight(1); break
      case 'ArrowUp': event.preventDefault(); moveHighlight(-1); break
      case 'Home':
        if (event.target !== searchInputRef.current) {
          event.preventDefault()
          setHighlightedIndex(enabledIndexes[0] ?? -1)
        }
        break
      case 'End':
        if (event.target !== searchInputRef.current) {
          event.preventDefault()
          setHighlightedIndex(enabledIndexes[enabledIndexes.length - 1] ?? -1)
        }
        break
      case 'Enter':
        event.preventDefault()
        if (highlightedIndex >= 0) selectIndex(highlightedIndex)
        break
      case ' ':
        if (event.target !== searchInputRef.current) {
          event.preventDefault()
          if (highlightedIndex >= 0) selectIndex(highlightedIndex)
        }
        break
      case 'Escape': event.preventDefault(); close(); break
    }
  }

  const clear = () => {
    if (multiple) {
      if (!isMultiControlled) setInternalValues([])
      onValuesChange?.([])
    } else {
      if (!isSingleControlled) setInternalValue('')
      onChange?.('')
    }
  }

  const hasValue = multiple ? selectedValues.length > 0 : Boolean(selectedValue)
  const showClear = Boolean(clearable && hasValue && !disabled)

  useLayoutEffect(() => {
    if (clearPendingRef.current && !showClear) {
      clearPendingRef.current = false
      triggerRef.current?.focus()
    }
  }, [showClear])

  const activeDescendant = isOpen && highlightedIndex >= 0 && filteredOptions[highlightedIndex] && !filteredOptions[highlightedIndex].disabled
    ? `${id}-option-${highlightedIndex}`
    : undefined

  // Render visible tags in multi-select mode
  const visibleTags = maxTagCount !== undefined && maxTagCount >= 0
    ? selectedOptionList.slice(0, maxTagCount)
    : selectedOptionList
  const hiddenTagCount = selectedOptionList.length - visibleTags.length

  const listbox = isOpen && typeof document !== 'undefined'
    ? createPortal(
        <div
          className={join('gm-select-portal', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
          data-gm-theme={theme}
          data-gm-reduce-transparency={reduceTransparency || undefined}
          style={tokenStyle}
        >
          <div
            ref={popupRef}
            style={popupStyle}
            className={join('gm-select-listbox', 'gm-glass-thick')}
            onKeyDown={onPopupKeyDown}
          >
            {searchable && (
              <div className="gm-select-search">
                <input
                  ref={searchInputRef}
                  type="text"
                  className="gm-select-search-input"
                  value={searchQuery}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  onChange={(event) => {
                    setSearchQuery(event.target.value)
                    setHighlightedIndex(0)
                  }}
                />
              </div>
            )}
            <ul
              id={listboxId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              aria-labelledby={label ? labelId : ariaLabel ? undefined : id}
              aria-label={!label ? ariaLabel : undefined}
              tabIndex={-1}
              className="gm-select-options"
            >
              {filteredOptions.length === 0 ? (
                <li className="gm-select-empty" role="presentation">{emptyText}</li>
              ) : (
                filteredOptions.map((option, index) => {
                  const prevGroup = index > 0 ? filteredOptions[index - 1].group : undefined
                  const showGroupHeader = Boolean(option.group && option.group !== prevGroup)
                  const isSelected = multiple ? selectedValues.includes(option.value) : option.value === selectedValue
                  const isHighlighted = index === highlightedIndex
                  const isDisabled = !!option.disabled
                  return (
                    <Fragment key={option.value}>
                      {showGroupHeader && (
                        <li className="gm-select-group-label" role="presentation">{option.group}</li>
                      )}
                      <li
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
                        {option.icon && <span className="gm-select-option-icon" aria-hidden="true">{option.icon}</span>}
                        <span className="gm-select-option-copy">
                          <span className="gm-select-option-label">{option.label}</span>
                          {option.description && <span className="gm-select-option-desc">{option.description}</span>}
                        </span>
                        {isSelected && <span className="gm-select-option-check" aria-hidden="true">✓</span>}
                      </li>
                    </Fragment>
                  )
                })
              )}
            </ul>
          </div>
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
      {name && <input type="hidden" name={name} value={multiple ? selectedValues.join(',') : selectedValue} required={required} />}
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
          className={join(
            'gm-select-trigger',
            'gm-glass-regular',
            `gm-select-trigger-${size}`,
            multiple && 'gm-select-trigger-multiple',
            isOpen && 'gm-select-open',
            Boolean(error) && 'gm-select-trigger-invalid',
          )}
          onClick={() => { if (isOpen) close(); else openList() }}
          onKeyDown={onTriggerKeyDown}
        >
          {multiple ? (
            selectedOptionList.length > 0 ? (
              <span className="gm-select-tags">
                {visibleTags.map((opt) => (
                  <span key={opt.value} className="gm-select-tag">
                    <span>{opt.label}</span>
                    {!disabled && (
                      <span
                        role="button"
                        tabIndex={-1}
                        className="gm-select-tag-remove"
                        aria-label={`移除 ${typeof opt.label === 'string' ? opt.label : opt.value}`}
                        onClick={(event) => {
                          event.stopPropagation()
                          removeTag(opt.value)
                        }}
                      >
                        ×
                      </span>
                    )}
                  </span>
                ))}
                {hiddenTagCount > 0 && <span className="gm-select-tag gm-select-tag-more">+{hiddenTagCount}</span>}
              </span>
            ) : (
              <span className="gm-select-value gm-select-placeholder">{placeholder}</span>
            )
          ) : (
            <span className={join('gm-select-value', !selectedOption && 'gm-select-placeholder')}>
              {selectedOption ? selectedOption.label : placeholder}
            </span>
          )}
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
