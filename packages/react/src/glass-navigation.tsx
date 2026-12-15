import {
  useEffect,
  useId,
  useRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useGlass } from './glass.js'

function join(...names: Array<string | undefined | false>) {
  return names.filter(Boolean).join(' ')
}

export type GlassTab = {
  id: string
  label: ReactNode
  panel: ReactNode
  isDisabled?: boolean
}

export type GlassTabsProps = {
  tabs: GlassTab[]
  selectedKey: string
  onSelectionChange: (id: string) => void
  ariaLabel?: string
  className?: string
}

export function GlassTabs({ tabs, selectedKey, onSelectionChange, ariaLabel = '内容选项卡', className }: GlassTabsProps) {
  const idPrefix = `gm-tabs-${useId()}`
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const selectedIndex = Math.max(0, tabs.findIndex((tab) => tab.id === selectedKey))
  const selectedTab = tabs[selectedIndex]

  const selectRelative = (start: number, direction: 1 | -1) => {
    for (let offset = 1; offset <= tabs.length; offset += 1) {
      const index = (start + direction * offset + tabs.length) % tabs.length
      if (!tabs[index].isDisabled) {
        onSelectionChange(tabs[index].id)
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
    <div className={join('gm-tabs', className)}>
      <div className="gm-tab-list" role="tablist" aria-label={ariaLabel}>
        {tabs.map((tab, index) => {
          const isSelected = tab.id === selectedKey
          const tabId = `${idPrefix}-tab-${tab.id}`
          const panelId = `${idPrefix}-panel-${tab.id}`
          return <button key={tab.id} ref={(element) => { tabRefs.current[index] = element }} type="button" role="tab" id={tabId} aria-selected={isSelected} aria-controls={panelId} tabIndex={isSelected ? 0 : -1} disabled={tab.isDisabled} className={join('gm-tab', isSelected && 'gm-tab-selected')} onClick={() => onSelectionChange(tab.id)} onKeyDown={(event) => onKeyDown(event, index)}>{tab.label}</button>
        })}
      </div>
      {selectedTab && <div className="gm-tab-panel" role="tabpanel" id={`${idPrefix}-panel-${selectedTab.id}`} aria-labelledby={`${idPrefix}-tab-${selectedTab.id}`} tabIndex={0}>{selectedTab.panel}</div>}
    </div>
  )
}

export type GlassSheetProps = {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  title: string
  children: ReactNode
  footer?: ReactNode
  side?: 'right' | 'bottom'
  closeLabel?: string
}

function getFocusable(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((element) => !element.hasAttribute('hidden'))
}

export function GlassSheet({ isOpen, onOpenChange, title, children, footer, side = 'right', closeLabel = '关闭侧栏' }: GlassSheetProps) {
  const { theme, reduceTransparency } = useGlass()
  const sheetRef = useRef<HTMLElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)
  const titleId = `gm-sheet-${useId()}`

  useEffect(() => {
    if (!isOpen) return
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const timeout = window.setTimeout(() => getFocusable(sheetRef.current!).at(0)?.focus(), 0)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.clearTimeout(timeout); document.body.style.overflow = overflow; openerRef.current?.focus() }
  }, [isOpen])

  if (!isOpen || typeof document === 'undefined') return null
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') { onOpenChange(false); return }
    if (event.key !== 'Tab' || !sheetRef.current) return
    const focusable = getFocusable(sheetRef.current)
    if (!focusable.length) { event.preventDefault(); return }
    const first = focusable[0]; const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }

  return createPortal(
    <div className={join('gm-sheet-backdrop', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency')} data-gm-theme={theme} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onOpenChange(false) }}>
      <aside ref={sheetRef} className={join('gm-sheet', `gm-sheet-${side}`, 'gm-glass-thick')} role="dialog" aria-modal="true" aria-labelledby={titleId} onKeyDown={onKeyDown}>
        <header className="gm-sheet-header"><h2 id={titleId}>{title}</h2><button type="button" className="gm-modal-close" aria-label={closeLabel} onClick={() => onOpenChange(false)}>×</button></header>
        <div className="gm-sheet-body">{children}</div>
        {footer && <footer className="gm-sheet-footer">{footer}</footer>}
      </aside>
    </div>, document.body,
  )
}
