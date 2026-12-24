'use client'

import {
  createContext,
  forwardRef,
  useContext,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { join } from '../../utils/internal.js'

export type GlassTheme = 'light' | 'dark'
export type GlassVariant = 'thin' | 'regular' | 'thick' | 'bar' | 'solid'
export type GlassComponentSize = 'sm' | 'md' | 'lg'
export type GlassRadiusPreset = 'compact' | 'default' | 'rounded'

const RADIUS_PRESETS: Record<Exclude<GlassRadiusPreset, 'default'>, [string, string, string, string]> = {
  compact: ['6px', '8px', '12px', '16px'],
  rounded: ['12px', '16px', '22px', '30px'],
}

export type GlassProviderProps = {
  children: ReactNode
  theme?: GlassTheme
  reduceTransparency?: boolean
  /** Global brand accent override (cascades to portals via CSS tokens) */
  accent?: string
  /** Global default size inherited by form & button controls */
  size?: GlassComponentSize
  /** Global border-radius preset */
  radius?: GlassRadiusPreset
  /** Global disabled state inherited by form & button controls */
  disabled?: boolean
  className?: string
  style?: CSSProperties
}

export type GlassContextValue = {
  theme: GlassTheme
  reduceTransparency: boolean
  accent?: string
  componentSize: GlassComponentSize
  radius: GlassRadiusPreset
  componentDisabled: boolean
  /** Token CSS variables to apply on Portal roots for theme/accent/radius inheritance */
  tokenStyle?: CSSProperties
}

const GlassContext = createContext<GlassContextValue>({
  theme: 'light',
  reduceTransparency: false,
  componentSize: 'md',
  radius: 'default',
  componentDisabled: false,
})

function buildTokenStyle(accent?: string, radius?: GlassRadiusPreset): CSSProperties | undefined {
  const vars: Record<string, string> = {}
  if (accent) {
    vars['--gm-accent-override'] = accent
    vars['--gm-accent-fill-override'] = accent
  }
  if (radius && radius !== 'default') {
    const [sm, md, lg, xl] = RADIUS_PRESETS[radius]
    vars['--gm-radius-sm'] = sm
    vars['--gm-radius-md'] = md
    vars['--gm-radius-lg'] = lg
    vars['--gm-radius-xl'] = xl
  }
  return Object.keys(vars).length > 0 ? (vars as CSSProperties) : undefined
}

export const GlassProvider = forwardRef<HTMLDivElement, GlassProviderProps>(function GlassProvider({
  children,
  theme = 'light',
  reduceTransparency = false,
  accent,
  size = 'md',
  radius = 'default',
  disabled = false,
  className,
  style,
}, ref) {
  const tokenStyle = useMemo(() => buildTokenStyle(accent, radius), [accent, radius])

  const contextValue = useMemo<GlassContextValue>(
    () => ({
      theme,
      reduceTransparency,
      accent,
      componentSize: size,
      radius,
      componentDisabled: disabled,
      tokenStyle,
    }),
    [theme, reduceTransparency, accent, size, radius, disabled, tokenStyle],
  )

  const mergedStyle = useMemo<CSSProperties | undefined>(() => {
    if (!tokenStyle && !style) return undefined
    return { ...tokenStyle, ...style }
  }, [tokenStyle, style])

  return (
    <GlassContext.Provider value={contextValue}>
      <div
        ref={ref}
        className={join('gm-provider', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency', className)}
        data-gm-theme={theme}
        data-gm-reduce-transparency={reduceTransparency || undefined}
        style={mergedStyle}
      >
        {children}
      </div>
    </GlassContext.Provider>
  )
})

export function useGlass() {
  return useContext(GlassContext)
}
