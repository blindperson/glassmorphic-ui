'use client'

import {
  Fragment,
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
  badge?: ReactNode
  group?: string
  divider?: boolean
  disabled?: boolean
  danger?: boolean
  children?: GlassMenuItem[]
  onClick?: () => void
}

export type GlassMenuProps = {
  items: GlassMenuItem[]
  selectedKey?: string
  onSelect?: (key: string) => void
  openKeys?: string[]
  defaultOpenKeys?: string[]
  onOpenChange?: (openKeys: string[]) => void
  collapsed?: boolean
  className?: string
  ariaLabel?: string
  onKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void
}

type FlatEntry = {
  item: GlassMenuItem
  depth: number
  isParent: boolean
  isOpen: boolean
}

export const GlassMenu = forwardRef<HTMLDivElement, GlassMenuProps>(function GlassMenu({
  items,
  selectedKey,
  onSelect,
  openKeys: controlledOpenKeys,
  defaultOpenKeys = [],
  onOpenChange,
  collapsed = false,
  className,
  ariaLabel = '菜单',
  onKeyDown,
}, ref) {
  const id = `gm-menu-${useId()}`
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])

  const isOpenControlled = controlledOpenKeys !== undefined
  const [internalOpenKeys, setInternalOpenKeys] = useState<string[]>(defaultOpenKeys)
  const currentOpenKeys = isOpenControlled ? controlledOpenKeys : internalOpenKeys

  const toggleSubmenu = (key: string) => {
    const next = currentOpenKeys.includes(key)
      ? currentOpenKeys.filter((k) => k !== key)
      : [...currentOpenKeys, key]
    if (!isOpenControlled) setInternalOpenKeys(next)
    onOpenChange?.(next)
  }

  const flatEntries = useMemo<FlatEntry[]>(() => {
    const list: FlatEntry[] = []
    const walk = (nodes: GlassMenuItem[], depth: number) => {
      for (const item of nodes) {
        const hasChildren = Boolean(item.children && item.children.length > 0)
        const isOpen = hasChildren && !collapsed && currentOpenKeys.includes(item.key)
        list.push({ item, depth, isParent: hasChildren, isOpen })
        if (isOpen && item.children) {
          walk(item.children, depth + 1)
        }
      }
    }
    walk(items, 0)
    return list
  }, [items, currentOpenKeys, collapsed])

  const enabledIndexes = useMemo(
    () => flatEntries.map((entry, index) => (entry.item.disabled ? -1 : index)).filter((index) => index !== -1),
    [flatEntries],
  )

  const selectedIndex = useMemo(
    () => (selectedKey !== undefined ? flatEntries.findIndex((entry) => entry.item.key === selectedKey && !entry.item.disabled) : -1),
    [flatEntries, selectedKey],
  )

  const [activeIndex, setActiveIndex] = useState<number>(() => (
    selectedIndex >= 0 ? selectedIndex : (enabledIndexes[0] ?? -1)
  ))

  useEffect(() => {
    if (activeIndex < 0 || !flatEntries[activeIndex] || flatEntries[activeIndex].item.disabled) {
      setActiveIndex(selectedIndex >= 0 ? selectedIndex : (enabledIndexes[0] ?? -1))
    }
  }, [activeIndex, flatEntries, enabledIndexes, selectedIndex])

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

  const activateEntry = (entry: FlatEntry) => {
    if (entry.item.disabled) return
    if (entry.isParent) {
      toggleSubmenu(entry.item.key)
      return
    }
    onSelect?.(entry.item.key)
    entry.item.onClick?.()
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
        if (targetIndex >= 0 && flatEntries[targetIndex]) activateEntry(flatEntries[targetIndex])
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
      className={join('gm-menu', collapsed && 'gm-menu-collapsed', className)}
      onKeyDown={onMenuKeyDown}
    >
      {flatEntries.map((entry, index) => {
        const { item, depth, isParent, isOpen } = entry
        const prevEntry = index > 0 ? flatEntries[index - 1] : undefined
        const showGroup = !collapsed && depth === 0 && Boolean(item.group && item.group !== prevEntry?.item.group)
        const isSelected = !isParent && selectedKey !== undefined && item.key === selectedKey
        const titleHint = collapsed && typeof item.label === 'string' ? item.label : undefined
        return (
          <Fragment key={item.key}>
            {item.divider && index > 0 && <div className="gm-menu-divider" role="separator" />}
            {showGroup && <div className="gm-menu-group-label" aria-hidden="true">{item.group}</div>}
            <button
              ref={(el) => { itemRefs.current[index] = el }}
              type="button"
              role="menuitem"
              tabIndex={!item.disabled && index === activeIndex ? 0 : -1}
              disabled={item.disabled}
              title={titleHint}
              aria-label={titleHint}
              aria-expanded={isParent ? isOpen : undefined}
              aria-current={isSelected ? 'page' : undefined}
              style={depth > 0 && !collapsed ? { paddingLeft: 12 + depth * 18 } : undefined}
              className={join(
                'gm-menu-item',
                isSelected && 'gm-menu-item-selected',
                isParent && 'gm-menu-item-parent',
                item.danger && 'gm-menu-item-danger',
                item.disabled && 'gm-menu-item-disabled',
              )}
              onFocus={() => { if (!item.disabled) setActiveIndex(index) }}
              onClick={() => activateEntry(entry)}
            >
              {item.icon && <span className="gm-menu-item-icon" aria-hidden="true">{item.icon}</span>}
              {!collapsed && <span className="gm-menu-item-label">{item.label}</span>}
              {!collapsed && item.badge !== undefined && item.badge !== null && (
                <span className="gm-menu-item-badge">{item.badge}</span>
              )}
              {!collapsed && isParent && (
                <span className={join('gm-menu-item-caret', isOpen && 'gm-menu-item-caret-open')} aria-hidden="true">▸</span>
              )}
            </button>
          </Fragment>
        )
      })}
    </div>
  )
})
