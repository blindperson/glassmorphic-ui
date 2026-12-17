import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from './glass.js'
import { getFocusable, join, lockBodyScroll } from './internal.js'

export type GlassTab = {
  id: string
  label: ReactNode
  panel: ReactNode
  isDisabled?: boolean
}

export type GlassTabsProps = {
  tabs: GlassTab[]
  selectedKey?: string
  defaultSelectedKey?: string
  onSelectionChange?: (id: string) => void
  ariaLabel?: string
  className?: string
}

export const GlassTabs = forwardRef<HTMLDivElement, GlassTabsProps>(function GlassTabs({
  tabs,
  selectedKey: controlledKey,
  defaultSelectedKey,
  onSelectionChange,
  ariaLabel = '内容选项卡',
  className,
}, ref) {
  const idPrefix = `gm-tabs-${useId()}`
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const isControlled = controlledKey !== undefined
  const firstEnabledId = tabs.find((tab) => !tab.isDisabled)?.id ?? tabs[0]?.id ?? ''
  const [internalKey, setInternalKey] = useState(defaultSelectedKey ?? firstEnabledId)
  const activeKey = isControlled ? controlledKey : internalKey
  const selectedIndex = Math.max(0, tabs.findIndex((tab) => tab.id === activeKey))
  const selectedTab = tabs[selectedIndex]

  const selectTab = (id: string) => {
    if (!isControlled) setInternalKey(id)
    onSelectionChange?.(id)
  }

  const selectRelative = (start: number, direction: 1 | -1) => {
    for (let offset = 1; offset <= tabs.length; offset += 1) {
      const index = (start + direction * offset + tabs.length) % tabs.length
      if (!tabs[index].isDisabled) {
        selectTab(tabs[index].id)
        tabRefs.current[index]?.focus()
        break
      }
    }
  }

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case 'ArrowRight': event.preventDefault(); selectRelative(index, 1); break
      case 'ArrowLeft': event.preventDefault(); selectRelative(index, -1); break
      case 'Home': event.preventDefault(); selectRelative(-1, 1); break
      case 'End': event.preventDefault(); selectRelative(0, -1); break
    }
  }

  return (
    <div ref={ref} className={join('gm-tabs', className)}>
      <div className="gm-tab-list" role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab, index) => {
          const isSelected = tab.id === selectedTab?.id
          const tabId = `${idPrefix}-tab-${tab.id}`
          const panelId = `${idPrefix}-panel-${tab.id}`
          return (
            <button
              key={tab.id}
              ref={(element) => { tabRefs.current[index] = element }}
              type="button"
              role="tab"
              id={tabId}
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              disabled={tab.isDisabled}
              className={join('gm-tab', isSelected && 'gm-tab-selected')}
              onClick={() => selectTab(tab.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {tab.label}
            </button>
          )
        })}
      </div>
      {selectedTab && (
        <div
          className="gm-tab-panel"
          role="tabpanel"
          id={`${idPrefix}-panel-${selectedTab.id}`}
          aria-labelledby={`${idPrefix}-tab-${selectedTab.id}`}
          tabIndex={0}
        >
          {selectedTab.panel}
        </div>
      )}
    </div>
  )
})

export type GlassSheetProps = {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  title: string
  children: ReactNode
  footer?: ReactNode
  side?: 'right' | 'left' | 'top' | 'bottom'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  closeLabel?: string
}

export function GlassSheet({
  isOpen,
  onOpenChange,
  title,
  children,
  footer,
  side = 'right',
  size = 'md',
  className,
  closeLabel = '关闭侧栏',
}: GlassSheetProps) {
  const { theme, reduceTransparency } = useGlass()
  const sheetRef = useRef<HTMLElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const titleId = `gm-sheet-${useId()}`

  useEffect(() => {
    if (!isOpen) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const timeout = window.setTimeout(() => {
      getFocusable(sheetRef.current).at(0)?.focus()
    }, 0)
    const unlock = lockBodyScroll()
    return () => {
      window.clearTimeout(timeout)
      unlock()
      openerRef.current?.focus()
    }
  }, [isOpen])

  if (!isOpen || typeof document === 'undefined') return null

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      onOpenChange(false)
      return
    }
    if (event.key !== 'Tab' || !sheetRef.current) return
    const focusable = getFocusable(sheetRef.current)
    if (!focusable.length) {
      event.preventDefault()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return createPortal(
    <div
      className={join('gm-sheet-backdrop', `gm-sheet-backdrop-${side}`, `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')}
      data-gm-theme={theme}
      data-gm-reduce-transparency={reduceTransparency || undefined}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <aside
        ref={sheetRef}
        className={join('gm-sheet', `gm-sheet-${side}`, `gm-sheet-size-${size}`, 'gm-glass-thick', className)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
      >
        <header className="gm-sheet-header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" className="gm-modal-close" aria-label={closeLabel} onClick={() => onOpenChange(false)}>
            <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="gm-sheet-body">{children}</div>
        {footer && <footer className="gm-sheet-footer">{footer}</footer>}
      </aside>
    </div>,
    document.body,
  )
}
