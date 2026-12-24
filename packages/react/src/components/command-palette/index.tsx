'use client'

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { join, lockBodyScroll } from '../../utils/internal.js'
import { useGlass } from '../config-provider/index.js'

export type GlassCommandItem = {
  key: string
  label: string
  description?: string
  group?: string
  keywords?: string[]
  icon?: ReactNode
  shortcut?: string
  disabled?: boolean
  onSelect?: () => void
}

export type GlassCommandPaletteProps = {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  items: GlassCommandItem[]
  onSelect?: (item: GlassCommandItem) => void
  placeholder?: string
  emptyText?: ReactNode
  ariaLabel?: string
  hotkey?: boolean
  className?: string
}

export function GlassCommandPalette({
  isOpen,
  onOpenChange,
  items,
  onSelect,
  placeholder = '搜索组件、页面或快捷操作…',
  emptyText = '未找到匹配命令',
  ariaLabel = '命令面板',
  hotkey = true,
  className,
}: GlassCommandPaletteProps) {
  const { theme, reduceTransparency, tokenStyle } = useGlass()
  const baseId = `gm-cmd-${useId()}`
  const listboxId = `${baseId}-list`
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([])

  // Global ⌘K / Ctrl+K toggle shortcut
  useEffect(() => {
    if (!hotkey) return
    const onGlobalKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(!isOpen)
      }
    }
    window.addEventListener('keydown', onGlobalKeyDown)
    return () => window.removeEventListener('keydown', onGlobalKeyDown)
  }, [hotkey, isOpen, onOpenChange])

  // Focus input, lock scroll, reset query, and restore opener focus on close
  useEffect(() => {
    if (!isOpen) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setQuery('')
    setActiveIndex(0)
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 0)
    const unlock = lockBodyScroll()
    return () => {
      window.clearTimeout(timeout)
      unlock()
      openerRef.current?.focus()
    }
  }, [isOpen])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((item) => {
      const haystack = [
        item.label,
        item.description ?? '',
        item.group ?? '',
        ...(item.keywords ?? []),
      ].join(' ').toLowerCase()
      return haystack.includes(q)
    })
  }, [items, query])

  const enabledIndexes = useMemo(
    () => filtered.map((item, idx) => (item.disabled ? -1 : idx)).filter((idx) => idx !== -1),
    [filtered],
  )

  useEffect(() => {
    if (!isOpen) return
    if (enabledIndexes.length === 0) {
      setActiveIndex(-1)
    } else if (!enabledIndexes.includes(activeIndex)) {
      setActiveIndex(enabledIndexes[0])
    }
  }, [isOpen, enabledIndexes, activeIndex])

  useEffect(() => {
    if (!isOpen || activeIndex < 0) return
    const el = optionRefs.current[activeIndex]
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ block: 'nearest' })
    }
  }, [isOpen, activeIndex])

  const grouped = useMemo(() => {
    const groups: Array<{ name: string; entries: Array<{ item: GlassCommandItem; index: number }> }> = []
    const map = new Map<string, Array<{ item: GlassCommandItem; index: number }>>()
    filtered.forEach((item, index) => {
      const groupName = item.group ?? ''
      let bucket = map.get(groupName)
      if (!bucket) {
        bucket = []
        map.set(groupName, bucket)
        groups.push({ name: groupName, entries: bucket })
      }
      bucket.push({ item, index })
    })
    return groups
  }, [filtered])

  if (!isOpen || typeof document === 'undefined') return null

  const execute = (item: GlassCommandItem) => {
    if (item.disabled) return
    onOpenChange(false)
    item.onSelect?.()
    onSelect?.(item)
  }

  const move = (direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return
    const pos = enabledIndexes.indexOf(activeIndex)
    const nextPos = pos < 0
      ? (direction === 1 ? 0 : enabledIndexes.length - 1)
      : (pos + direction + enabledIndexes.length) % enabledIndexes.length
    setActiveIndex(enabledIndexes[nextPos])
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        move(1)
        break
      case 'ArrowUp':
        event.preventDefault()
        move(-1)
        break
      case 'Home':
        if (enabledIndexes.length > 0) {
          event.preventDefault()
          setActiveIndex(enabledIndexes[0])
        }
        break
      case 'End':
        if (enabledIndexes.length > 0) {
          event.preventDefault()
          setActiveIndex(enabledIndexes[enabledIndexes.length - 1])
        }
        break
      case 'Enter':
        if (activeIndex >= 0 && filtered[activeIndex] && !filtered[activeIndex].disabled) {
          event.preventDefault()
          execute(filtered[activeIndex])
        }
        break
      case 'Escape':
        event.preventDefault()
        event.stopPropagation()
        onOpenChange(false)
        break
    }
  }

  const activeDescendant = activeIndex >= 0 && filtered[activeIndex] && !filtered[activeIndex].disabled
    ? `${baseId}-opt-${activeIndex}`
    : undefined

  return createPortal(
    <div
      className={join('gm-cmd-backdrop', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
      data-gm-theme={theme}
      data-gm-reduce-transparency={reduceTransparency || undefined}
      style={tokenStyle}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={join('gm-cmd', 'gm-glass-thick', className)}
        onKeyDown={onKeyDown}
      >
        <div className="gm-cmd-input-row">
          <svg className="gm-cmd-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listboxId}
            aria-activedescendant={activeDescendant}
            aria-label={ariaLabel}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
            className="gm-cmd-input"
          />
          {query && (
            <button
              type="button"
              className="gm-cmd-clear"
              aria-label="清空搜索"
              onClick={() => { setQuery(''); inputRef.current?.focus() }}
            >
              ×
            </button>
          )}
          <kbd className="gm-cmd-esc" aria-hidden="true">ESC</kbd>
        </div>

        <div id={listboxId} role="listbox" aria-label={ariaLabel} className="gm-cmd-list">
          {filtered.length === 0 ? (
            <div className="gm-cmd-empty">{emptyText}</div>
          ) : (
            grouped.map((group) => (
              <div key={group.name || '__default'} className="gm-cmd-group">
                {group.name && <div className="gm-cmd-group-label">{group.name}</div>}
                {group.entries.map(({ item, index }) => {
                  const isActive = index === activeIndex
                  return (
                    <button
                      key={item.key}
                      ref={(el) => { optionRefs.current[index] = el }}
                      id={`${baseId}-opt-${index}`}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      aria-disabled={item.disabled || undefined}
                      disabled={item.disabled}
                      tabIndex={-1}
                      className={join(
                        'gm-cmd-item',
                        isActive && 'gm-cmd-item-active',
                        item.disabled && 'gm-cmd-item-disabled',
                      )}
                      onMouseEnter={() => { if (!item.disabled) setActiveIndex(index) }}
                      onClick={() => execute(item)}
                    >
                      {item.icon && <span className="gm-cmd-item-icon" aria-hidden="true">{item.icon}</span>}
                      <span className="gm-cmd-item-copy">
                        <span className="gm-cmd-item-label">{item.label}</span>
                        {item.description && <span className="gm-cmd-item-desc">{item.description}</span>}
                      </span>
                      {item.shortcut && <kbd className="gm-cmd-shortcut">{item.shortcut}</kbd>}
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>

        <div className="gm-cmd-footer" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
          <span><kbd>↵</kbd> 打开</span>
          <span><kbd>Esc</kbd> 关闭</span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
