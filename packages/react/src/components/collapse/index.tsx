'use client'

import {
  forwardRef,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassCollapseItem = {
  key: string
  header: ReactNode
  content: ReactNode
  icon?: ReactNode
  extra?: ReactNode
  disabled?: boolean
}

export type GlassCollapseProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  items: GlassCollapseItem[]
  activeKeys?: string[]
  defaultActiveKeys?: string[]
  onChange?: (keys: string[]) => void
  accordion?: boolean
  bordered?: boolean
  ghost?: boolean
  expandIconPosition?: 'start' | 'end'
  expandIcon?: (isActive: boolean) => ReactNode
  size?: 'sm' | 'md' | 'lg'
}

export const GlassCollapse = forwardRef<HTMLDivElement, GlassCollapseProps>(function GlassCollapse({
  items,
  activeKeys: controlledKeys,
  defaultActiveKeys = [],
  onChange,
  accordion = false,
  bordered = true,
  ghost = false,
  expandIconPosition = 'start',
  expandIcon,
  size = 'md',
  className,
  ...props
}, ref) {
  const baseId = `gm-collapse-${useId()}`
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([])
  const isControlled = controlledKeys !== undefined
  const [internalKeys, setInternalKeys] = useState<string[]>(() => (
    accordion ? defaultActiveKeys.slice(0, 1) : defaultActiveKeys
  ))
  const currentKeys = isControlled ? controlledKeys : internalKeys

  const enabledIndexes = useMemo(
    () => items.map((item, idx) => (item.disabled ? -1 : idx)).filter((idx) => idx !== -1),
    [items],
  )

  const toggleKey = (key: string) => {
    const isOpen = currentKeys.includes(key)
    let next: string[]
    if (accordion) {
      next = isOpen ? [] : [key]
    } else {
      next = isOpen ? currentKeys.filter((k) => k !== key) : [...currentKeys, key]
    }
    if (!isControlled) setInternalKeys(next)
    onChange?.(next)
  }

  const moveFocus = (index: number, direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return
    const pos = enabledIndexes.indexOf(index)
    const nextPos = pos < 0
      ? (direction === 1 ? 0 : enabledIndexes.length - 1)
      : (pos + direction + enabledIndexes.length) % enabledIndexes.length
    triggerRefs.current[enabledIndexes[nextPos]]?.focus()
  }

  const onHeaderKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        moveFocus(index, 1)
        break
      case 'ArrowUp':
        event.preventDefault()
        moveFocus(index, -1)
        break
      case 'Home':
        event.preventDefault()
        if (enabledIndexes.length > 0) triggerRefs.current[enabledIndexes[0]]?.focus()
        break
      case 'End':
        event.preventDefault()
        if (enabledIndexes.length > 0) triggerRefs.current[enabledIndexes[enabledIndexes.length - 1]]?.focus()
        break
    }
  }

  return (
    <div
      {...props}
      ref={ref}
      className={join(
        'gm-collapse',
        `gm-collapse-${size}`,
        bordered && !ghost && 'gm-collapse-bordered',
        ghost && 'gm-collapse-ghost',
        `gm-collapse-icon-${expandIconPosition}`,
        className,
      )}
    >
      {items.map((item, index) => {
        const isOpen = currentKeys.includes(item.key)
        const headerId = `${baseId}-header-${index}`
        const panelId = `${baseId}-panel-${index}`
        const indicator = expandIcon
          ? <span className="gm-collapse-custom-icon" aria-hidden="true">{expandIcon(isOpen)}</span>
          : <span className="gm-collapse-arrow" aria-hidden="true" />
        return (
          <div
            key={item.key}
            className={join(
              'gm-collapse-item',
              isOpen && 'gm-collapse-item-open',
              item.disabled && 'gm-collapse-item-disabled',
            )}
          >
            <div className="gm-collapse-header-row">
              <button
                ref={(el) => { triggerRefs.current[index] = el }}
                id={headerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                disabled={item.disabled}
                className="gm-collapse-trigger"
                onClick={() => !item.disabled && toggleKey(item.key)}
                onKeyDown={(event) => onHeaderKeyDown(event, index)}
              >
                {expandIconPosition === 'start' && indicator}
                {item.icon && <span className="gm-collapse-lead-icon" aria-hidden="true">{item.icon}</span>}
                <span className="gm-collapse-title">{item.header}</span>
                {expandIconPosition === 'end' && indicator}
              </button>
              {item.extra !== undefined && item.extra !== null && (
                <div className="gm-collapse-extra">{item.extra}</div>
              )}
            </div>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headerId}
              hidden={!isOpen}
              className="gm-collapse-panel"
            >
              <div className="gm-collapse-body">{item.content}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
})
