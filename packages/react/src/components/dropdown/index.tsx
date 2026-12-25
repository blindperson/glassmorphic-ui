'use client'

import {
  Fragment,
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from '../config-provider/index.js'
import { computeFloatingPosition, join, type FloatingPlacement } from '../../utils/internal.js'

export type GlassDropdownItem = {
  key: string
  label: ReactNode
  icon?: ReactNode
  description?: ReactNode
  shortcut?: string
  group?: string
  divider?: boolean
  disabled?: boolean
  danger?: boolean
  onClick?: () => void
}

export type GlassDropdownProps = {
  items: GlassDropdownItem[]
  children: ReactElement
  open?: boolean
  defaultOpen?: boolean
  trigger?: 'click' | 'hover'
  placement?: FloatingPlacement
  className?: string
  menuClassName?: string
  disabled?: boolean
  onOpenChange?: (open: boolean) => void
}

export function GlassDropdown({
  items,
  children,
  open: controlledOpen,
  defaultOpen = false,
  trigger: triggerMode = 'click',
  placement = 'bottom-start',
  className,
  menuClassName,
  disabled,
  onOpenChange,
}: GlassDropdownProps) {
  const id = `gm-dropdown-${useId()}`
  const menuId = `${id}-menu`
  const { theme, reduceTransparency, tokenStyle } = useGlass()

  const isControlled = controlledOpen !== undefined
  const [internalOpen, setInternalOpen] = useState(defaultOpen)
  const isOpen = isControlled ? controlledOpen : internalOpen
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLSpanElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const enabledIndexes = useMemo(
    () => items.map((item, index) => (item.disabled ? -1 : index)).filter((index) => index !== -1),
    [items],
  )

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      clearTimeout(hoverTimerRef.current)
      hoverTimerRef.current = null
    }
  }

  const updatePosition = useCallback(() => {
    const rect = triggerRef.current?.getBoundingClientRect()
    if (!rect) return
    const menuWidth = menuRef.current?.offsetWidth || 210
    const menuHeight = menuRef.current?.offsetHeight || Math.min(360, items.length * 46 + 12)
    const preferredSide = placement.startsWith('top') ? 'top' : 'bottom'
    const align = placement.endsWith('end') ? 'end' : 'start'
    const next = computeFloatingPosition(rect, menuWidth, menuHeight, {
      offset: 8,
      margin: 12,
      preferredSide,
      align,
    })
    setPosition({ top: next.top, left: next.left })
  }, [items.length, placement])

  const openMenu = () => {
    if (disabled) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (!isControlled) setInternalOpen(true)
    onOpenChange?.(true)
  }

  const closeMenu = useCallback((restoreFocus = true) => {
    if (!isControlled) setInternalOpen(false)
    onOpenChange?.(false)
    if (restoreFocus) {
      window.setTimeout(() => openerRef.current?.focus(), 0)
    }
  }, [isControlled, onOpenChange])

  const scheduleHoverClose = () => {
    clearHoverTimer()
    hoverTimerRef.current = setTimeout(() => closeMenu(false), 120)
  }

  const focusItem = (index: number) => {
    if (index >= 0) itemRefs.current[index]?.focus()
  }

  const moveHighlight = (direction: 1 | -1) => {
    if (enabledIndexes.length === 0) return
    const current = document.activeElement
    const currentIndex = itemRefs.current.findIndex((el) => el === current)
    const currentEnabledIndex = enabledIndexes.indexOf(currentIndex)
    const nextEnabledIndex = currentEnabledIndex < 0
      ? (direction === 1 ? 0 : enabledIndexes.length - 1)
      : (currentEnabledIndex + direction + enabledIndexes.length) % enabledIndexes.length
    focusItem(enabledIndexes[nextEnabledIndex])
  }

  const onTriggerClick = () => {
    if (disabled || triggerMode === 'hover') return
    if (isOpen) closeMenu()
    else openMenu()
  }

  const onTriggerKeyDown = (event: KeyboardEvent<HTMLSpanElement>) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        event.preventDefault()
        if (!isOpen) openMenu()
        else moveHighlight(event.key === 'ArrowDown' ? 1 : -1)
        break
      case 'Escape':
        if (isOpen) { event.preventDefault(); closeMenu() }
        break
      case 'Home':
        if (isOpen) { event.preventDefault(); focusItem(enabledIndexes[0] ?? -1) }
        break
      case 'End':
        if (isOpen) { event.preventDefault(); focusItem(enabledIndexes[enabledIndexes.length - 1] ?? -1) }
        break
      case 'Tab':
        if (isOpen) closeMenu(false)
        break
    }
  }

  const onItemClick = (item: GlassDropdownItem) => {
    if (item.disabled) return
    item.onClick?.()
    closeMenu()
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
        if (focusedIndex >= 0) onItemClick(items[focusedIndex])
        break
      }
      case 'Escape': event.preventDefault(); closeMenu(); break
      case 'Tab': closeMenu(false); break
    }
  }

  useLayoutEffect(() => {
    if (!isOpen) return
    updatePosition()
    if (triggerMode === 'click' && enabledIndexes.length > 0) focusItem(enabledIndexes[0])
  }, [isOpen, updatePosition, enabledIndexes, triggerMode])

  useEffect(() => () => clearHoverTimer(), [])

  useEffect(() => {
    if (!isOpen) return
    const onClickOutside = (event: globalThis.MouseEvent) => {
      const target = event.target as Node
      if (!menuRef.current?.contains(target) && !triggerRef.current?.contains(target)) {
        closeMenu(false)
      }
    }
    const onScrollOrResize = (event: Event) => {
      if (event.target instanceof Node && menuRef.current?.contains(event.target)) return
      updatePosition()
    }
    document.addEventListener('mousedown', onClickOutside)
    window.addEventListener('resize', onScrollOrResize)
    window.addEventListener('scroll', onScrollOrResize, true)
    return () => {
      document.removeEventListener('mousedown', onClickOutside)
      window.removeEventListener('resize', onScrollOrResize)
      window.removeEventListener('scroll', onScrollOrResize, true)
    }
  }, [isOpen, closeMenu, updatePosition])

  const trigger = cloneElement(children, {
    'aria-haspopup': 'menu',
    'aria-expanded': isOpen,
    'aria-controls': isOpen ? menuId : undefined,
    'aria-disabled': disabled || undefined,
  } as Partial<unknown> & object)

  return (
    <>
      <span
        ref={triggerRef}
        className={join('gm-dropdown', className)}
        onClick={onTriggerClick}
        onPointerEnter={triggerMode === 'hover' ? () => { clearHoverTimer(); openMenu() } : undefined}
        onPointerLeave={triggerMode === 'hover' ? scheduleHoverClose : undefined}
        onKeyDown={onTriggerKeyDown}
      >
        {trigger}
      </span>
      {isOpen && typeof document !== 'undefined' && createPortal(
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-orientation="vertical"
          data-gm-theme={theme}
          data-gm-reduce-transparency={reduceTransparency || undefined}
          className={join('gm-dropdown-menu', 'gm-glass-thick', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency', menuClassName)}
          style={{ ...tokenStyle, position: 'fixed', top: position.top, left: position.left, minWidth: 190 }}
          onPointerEnter={triggerMode === 'hover' ? clearHoverTimer : undefined}
          onPointerLeave={triggerMode === 'hover' ? scheduleHoverClose : undefined}
          onKeyDown={onMenuKeyDown}
        >
          {items.map((item, index) => {
            const prevGroup = index > 0 ? items[index - 1].group : undefined
            const showGroup = Boolean(item.group && item.group !== prevGroup)
            return (
              <Fragment key={item.key}>
                {item.divider && index > 0 && <div className="gm-dropdown-divider" role="separator" />}
                {showGroup && <div className="gm-dropdown-group-label" aria-hidden="true">{item.group}</div>}
                <button
                  ref={(el) => { itemRefs.current[index] = el }}
                  type="button"
                  role="menuitem"
                  tabIndex={-1}
                  disabled={item.disabled}
                  className={join(
                    'gm-dropdown-item',
                    item.danger && 'gm-dropdown-item-danger',
                    item.disabled && 'gm-dropdown-item-disabled',
                  )}
                  onClick={() => onItemClick(item)}
                >
                  {item.icon && <span className="gm-dropdown-item-icon" aria-hidden="true">{item.icon}</span>}
                  <span className="gm-dropdown-item-copy">
                    <span className="gm-dropdown-item-label">{item.label}</span>
                    {item.description && <span className="gm-dropdown-item-desc">{item.description}</span>}
                  </span>
                  {item.shortcut && <kbd className="gm-dropdown-item-shortcut">{item.shortcut}</kbd>}
                </button>
              </Fragment>
            )
          })}
        </div>,
        document.body,
      )}
    </>
  )
}
