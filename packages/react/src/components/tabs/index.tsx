'use client'

import {
  forwardRef,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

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
