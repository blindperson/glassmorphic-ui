'use client'

import {
  createContext,
  forwardRef,
  useContext,
  type CSSProperties,
  type ReactNode,
} from 'react'
import { join } from '../utils/internal.js'

export type GlassTheme = 'light' | 'dark'
export type GlassVariant = 'thin' | 'regular' | 'thick' | 'bar' | 'solid'

export type GlassProviderProps = {
  children: ReactNode
  theme?: GlassTheme
  reduceTransparency?: boolean
  className?: string
  style?: CSSProperties
}

type GlassContextValue = {
  theme: GlassTheme
  reduceTransparency: boolean
}

const GlassContext = createContext<GlassContextValue>({
  theme: 'light',
  reduceTransparency: false,
})

export const GlassProvider = forwardRef<HTMLDivElement, GlassProviderProps>(function GlassProvider({
  children,
  theme = 'light',
  reduceTransparency = false,
  className,
  style,
}, ref) {
  return (
    <GlassContext.Provider value={{ theme, reduceTransparency }}>
      <div
        ref={ref}
        className={join('gm-provider', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency', className)}
        data-gm-theme={theme}
        data-gm-reduce-transparency={reduceTransparency || undefined}
        style={style}
      >
        {children}
      </div>
    </GlassContext.Provider>
  )
})

export function useGlass() {
  return useContext(GlassContext)
}
