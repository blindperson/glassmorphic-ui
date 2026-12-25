'use client'

import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { useGlass } from '../config-provider/index.js'
import { join, mergeRefs } from '../../utils/internal.js'

export type GlassInputStatus = 'warning' | 'error'

export type GlassInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label: string
  hint?: string
  error?: string
  status?: GlassInputStatus
  size?: 'sm' | 'md' | 'lg'
  prefix?: ReactNode
  suffix?: ReactNode
  allowClear?: boolean
  onClear?: () => void
  showCount?: boolean
  containerClassName?: string
}

const GlassInputBase = forwardRef<HTMLInputElement, GlassInputProps>(function GlassInput({
  label,
  hint,
  error,
  status,
  size: suppliedSize,
  prefix,
  suffix,
  allowClear = false,
  onClear,
  showCount = false,
  id: suppliedId,
  className,
  containerClassName,
  required,
  disabled: suppliedDisabled,
  readOnly,
  value,
  defaultValue,
  maxLength,
  onChange,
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

  const inputRef = useRef<HTMLInputElement>(null)
  const isControlled = value !== undefined
  const [internalText, setInternalText] = useState(() => (defaultValue !== undefined ? String(defaultValue) : ''))
  const currentText = isControlled ? String(value ?? '') : internalText

  const resolvedStatus: GlassInputStatus | undefined = error ? 'error' : status
  const canClear = allowClear && !disabled && !readOnly && currentText.length > 0

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternalText(event.target.value)
    onChange?.(event)
  }

  const handleClear = () => {
    if (!isControlled) {
      setInternalText('')
      if (inputRef.current) inputRef.current.value = ''
    }
    onClear?.()
    if (onChange && inputRef.current) {
      const synthetic = {
        target: { ...inputRef.current, value: '' },
        currentTarget: { ...inputRef.current, value: '' },
      } as unknown as ChangeEvent<HTMLInputElement>
      onChange(synthetic)
    }
    inputRef.current?.focus()
  }

  const hasSuffixContent =
    canClear || showCount || (suffix !== undefined && suffix !== null)

  return (
    <div className={join('gm-input-field', `gm-input-field-${size}`, disabled && 'gm-input-field-disabled', containerClassName)}>
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <div
        className={join(
          'gm-input-wrap',
          `gm-input-wrap-${size}`,
          prefix !== undefined && prefix !== null && 'gm-input-has-prefix',
          hasSuffixContent && 'gm-input-has-suffix',
          resolvedStatus === 'error' && 'gm-input-wrap-invalid',
          resolvedStatus === 'warning' && 'gm-input-wrap-warning',
          disabled && 'gm-input-wrap-disabled',
        )}
      >
        {prefix !== undefined && prefix !== null && <span className="gm-input-prefix" aria-hidden="true">{prefix}</span>}
        <input
          {...props}
          ref={mergeRefs(inputRef, ref)}
          id={id}
          required={required}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          {...(isControlled ? { value } : { defaultValue })}
          onChange={handleChange}
          aria-invalid={resolvedStatus === 'error' ? true : props['aria-invalid']}
          aria-describedby={describedBy}
          className={join('gm-input', `gm-input-${size}`, resolvedStatus === 'error' && 'gm-input-invalid', className)}
        />
        {hasSuffixContent && (
          <span className="gm-input-suffix-group">
            {canClear && (
              <button
                type="button"
                className="gm-input-clear"
                aria-label={`清空 ${label}`}
                onClick={handleClear}
              >
                ×
              </button>
            )}
            {showCount && (
              <span className="gm-input-count" aria-live="polite">
                {maxLength !== undefined ? `${currentText.length} / ${maxLength}` : currentText.length}
              </span>
            )}
            {suffix !== undefined && suffix !== null && <span className="gm-input-suffix">{suffix}</span>}
          </span>
        )}
      </div>
      {hint && <p id={hintId} className="gm-input-hint">{hint}</p>}
      {error && <p id={errorId} className="gm-input-error" role="alert">{error}</p>}
    </div>
  )
})

export type GlassInputPasswordProps = Omit<GlassInputProps, 'type'> & {
  visibilityToggle?: boolean
  defaultVisible?: boolean
}

const GlassInputPassword = forwardRef<HTMLInputElement, GlassInputPasswordProps>(function GlassInputPassword({
  visibilityToggle = true,
  defaultVisible = false,
  suffix,
  disabled: suppliedDisabled,
  ...props
}, ref) {
  const { componentDisabled } = useGlass()
  const disabled = suppliedDisabled ?? componentDisabled
  const [visible, setVisible] = useState(defaultVisible)

  const toggleButton = visibilityToggle ? (
    <button
      type="button"
      className="gm-input-action-btn"
      disabled={disabled}
      aria-label={visible ? '隐藏密码' : '显示密码'}
      aria-pressed={visible}
      onClick={() => setVisible((v) => !v)}
    >
      {visible ? '隐藏' : '显示'}
    </button>
  ) : null

  return (
    <GlassInputBase
      {...props}
      ref={ref}
      disabled={disabled}
      type={visible ? 'text' : 'password'}
      suffix={
        toggleButton || suffix ? (
          <span className="gm-input-suffix-inline">
            {toggleButton}
            {suffix}
          </span>
        ) : undefined
      }
    />
  )
})

export type GlassInputSearchProps = GlassInputProps & {
  onSearch?: (value: string) => void
  enterButton?: boolean | ReactNode
  loading?: boolean
}

const GlassInputSearch = forwardRef<HTMLInputElement, GlassInputSearchProps>(function GlassInputSearch({
  onSearch,
  enterButton = true,
  loading = false,
  value,
  defaultValue,
  onChange,
  onKeyDown,
  disabled: suppliedDisabled,
  suffix,
  ...props
}, ref) {
  const { componentDisabled } = useGlass()
  const disabled = suppliedDisabled ?? componentDisabled
  const isControlled = value !== undefined
  const [internalVal, setInternalVal] = useState(() => (defaultValue !== undefined ? String(defaultValue) : ''))
  const currentVal = isControlled ? String(value ?? '') : internalVal

  const triggerSearch = () => {
    if (disabled || loading) return
    onSearch?.(currentVal)
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setInternalVal(event.target.value)
    onChange?.(event)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event)
    if (!event.defaultPrevented && event.key === 'Enter') {
      event.preventDefault()
      triggerSearch()
    }
  }

  const searchBtn = enterButton ? (
    <button
      type="button"
      className="gm-input-search-btn"
      disabled={disabled || loading}
      aria-label="执行搜索"
      aria-busy={loading || undefined}
      onClick={triggerSearch}
    >
      {loading ? <span className="gm-button-spinner" aria-hidden="true" /> : (enterButton === true ? '搜索' : enterButton)}
    </button>
  ) : null

  return (
    <GlassInputBase
      {...props}
      ref={ref}
      type="search"
      disabled={disabled}
      {...(isControlled ? { value } : { defaultValue })}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      suffix={
        searchBtn || suffix ? (
          <span className="gm-input-suffix-inline">
            {suffix}
            {searchBtn}
          </span>
        ) : undefined
      }
    />
  )
})

export const GlassInput = Object.assign(GlassInputBase, {
  Password: GlassInputPassword,
  Search: GlassInputSearch,
})
