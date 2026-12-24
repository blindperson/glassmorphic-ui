'use client'

import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassMenuItem = {
  key: string
  label: ReactNode
  icon?: ReactNode
  disabled?: boolean
  danger?: boolean
  onClick?: () => void
}

export type GlassMenuProps = {
  items: GlassMenuItem[]
  selectedKey?: string
  onSelect?: (key: string) => void
  className?: string
  ariaLabel?: string
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void
}

export const GlassMenu = forwardRef<HTMLDivElement, GlassMenuProps>(function GlassMenu({
  items,
  selectedKey,
  onSelect,
  className,
  ariaLabel = '菜单',
  onKeyDown,
}, ref) {
  const id = `gm-menu-${useId()}`
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])

  const enabledIndexes = useMemo(
    () => items.map((item, index) => (item.disabled ? -1 : index)).filter((index) => index !== -1),
    [items],
  )

  const selectedIndex = useMemo(
    () => (selectedKey !== undefined ? items.findIndex((item) => item.key === selectedKey && !item.disabled) : -1),
    [items, selectedKey],
  )

  const [activeIndex, setActiveIndex] = useState<number>(() => (
    selectedIndex >= 0 ? selectedIndex : (enabledIndexes[0] ?? -1)
  ))

  useEffect(() => {
    if (activeIndex < 0 || !items[activeIndex] || items[activeIndex].disabled) {
      setActiveIndex(selectedIndex >= 0 ? selectedIndex : (enabledIndexes[0] ?? -1))
    }
  }, [activeIndex, items, enabledIndexes, selectedIndex])

  const focusItem = (index: number) => {
    if (index < 0) return
    setActiveIndex(index)
    itemRefs.current[index]?.focus()
  }

  const moveHighlight = (direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return
    const current = document.activeElement
    const focusedIndex = itemRefs.current.findIndex((el) => el === current)
    const baseIndex = focusedIndex >= 0 ? focusedIndex : activeIndex
    const currentEnabledIndex = enabledIndexes.indexOf(baseIndex)
    const nextEnabledIndex = currentEnabledIndex < 0
      ? (direction === 1 ? 0 : enabledIndexes.length - 1)
      : (currentEnabledIndex + direction + enabledIndexes.length) % enabledIndexes.length
    focusItem(enabledIndexes[nextEnabledIndex])
  }

  const activateItem = (item: GlassMenuItem) => {
    if (item.disabled) return
    onSelect?.(item.key)
    item.onClick?.()
  }

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown': event.preventDefault(); moveHighlight(1); break
      case 'ArrowUp': event.preventDefault(); moveHighlight(-1); break
      case 'Home': event.preventDefault(); focusItem(enabledIndexes[0] ?? -1); break
      case 'End': event.preventDefault(); focusItem(enabledIndexes[enabledIndexes.length - 1] ?? -1); break
      case 'Enter':
      case ' ': {
        event.preventDefault()
        const focusedIndex = itemRefs.current.findIndex((el) => el === document.activeElement)
        const targetIndex = focusedIndex >= 0 ? focusedIndex : activeIndex
        if (targetIndex >= 0 && items[targetIndex]) activateItem(items[targetIndex])
        break
      }
    }
    onKeyDown?.(event)
  }

  return (
    <div
      ref={ref}
      id={id}
      role="menu"
      aria-label={ariaLabel}
      aria-orientation="vertical"
      className={join('gm-menu', className)}
      onKeyDown={onMenuKeyDown}
    >
      {items.map((item, index) => {
        const isSelected = selectedKey !== undefined && item.key === selectedKey
        return (
          <button
            key={item.key}
            ref={(el) => { itemRefs.current[index] = el }}
            type="button"
            role="menuitem"
            tabIndex={!item.disabled && index === activeIndex ? 0 : -1}
            disabled={item.disabled}
            aria-current={isSelected ? 'page' : undefined}
            className={join(
              'gm-menu-item',
              isSelected && 'gm-menu-item-selected',
              item.danger && 'gm-menu-item-danger',
              item.disabled && 'gm-menu-item-disabled',
            )}
            onFocus={() => { if (!item.disabled) setActiveIndex(index) }}
            onClick={() => activateItem(item)}
          >
            {item.icon && <span className="gm-menu-item-icon" aria-hidden="true">{item.icon}</span>}
            <span className="gm-menu-item-label">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
})
