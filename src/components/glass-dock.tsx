import { useRef, useState, type CSSProperties, type ReactNode } from 'react'

export type GlassDockItem = {
  id: string
  label: string
  icon: ReactNode
  onPress?: () => void
  isDisabled?: boolean
}

export type GlassDockProps = {
  items: GlassDockItem[]
  ariaLabel?: string
  className?: string
  maxScale?: number
}

function join(...names: Array<string | undefined | false>) {
  return names.filter(Boolean).join(' ')
}

/**
 * A dependency-free dock. Pointer distance is converted to CSS scale; buttons
 * remain ordinary keyboard-accessible buttons and touch never requires hover.
 */
export function GlassDock({
  items,
  ariaLabel = '应用快捷栏',
  className,
  maxScale = 1.35,
}: GlassDockProps) {
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [scales, setScales] = useState(() => items.map(() => 1))

  const reset = () => setScales(items.map(() => 1))
  const updateScales = (clientX: number) => {
    setScales(itemRefs.current.map((element) => {
      if (!element) return 1
      const rect = element.getBoundingClientRect()
      const distance = Math.abs(clientX - (rect.left + rect.width / 2))
      const influence = Math.max(0, 1 - distance / 104)
      return 1 + (maxScale - 1) * influence * influence
    }))
  }

  return (
    <nav className={join('gm-dock gm-glass-bar', className)} aria-label={ariaLabel} onPointerLeave={reset} onPointerMove={(event) => {
      if (event.pointerType === 'mouse') updateScales(event.clientX)
    }}>
      {items.map((item, index) => (
        <button
          key={item.id}
          ref={(element) => { itemRefs.current[index] = element }}
          className="gm-dock-item"
          type="button"
          disabled={item.isDisabled}
          aria-label={item.label}
          title={item.label}
          style={{ '--gm-dock-scale': scales[index] } as CSSProperties}
          onFocus={() => setScales(items.map((_, itemIndex) => itemIndex === index ? Math.min(maxScale, 1.12) : 1))}
          onBlur={reset}
          onClick={item.onPress}
        >
          <span aria-hidden="true">{item.icon}</span>
          <span className="gm-sr-only">{item.label}</span>
        </button>
      ))}
    </nav>
  )
}

