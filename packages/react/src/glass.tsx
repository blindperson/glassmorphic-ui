import {
  createContext,
  useContext,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from 'react'

export type GlassTheme = 'light' | 'dark'
export type GlassVariant = 'thin' | 'regular' | 'thick' | 'bar' | 'solid'
export type GlassButtonVariant = 'tinted' | 'filled' | 'ghost'
export type GlassTextVariant = 'display' | 'title' | 'heading' | 'body' | 'label' | 'caption'
export type GlassTextTone = 'default' | 'muted' | 'accent' | 'success' | 'danger'
export type GlassTextEffect = 'none' | 'gradient' | 'glow' | 'shimmer'
export type GlassTagVariant = 'tinted' | 'outline' | 'solid'
export type GlassTagTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger'
export type GlassTagSize = 'sm' | 'md' | 'lg'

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

function join(...names: Array<string | undefined | false>) {
  return names.filter(Boolean).join(' ')
}

export function GlassProvider({
  children,
  theme = 'light',
  reduceTransparency = false,
  className,
  style,
}: GlassProviderProps) {
  return (
    <GlassContext.Provider value={{ theme, reduceTransparency }}>
      <div
        className={join('gm-provider', `gm-theme-${theme}`, reduceTransparency && 'gm-reduce-transparency', className)}
        data-gm-theme={theme}
        data-gm-reduce-transparency={reduceTransparency || undefined}
        style={style}
      >
        {children}
      </div>
    </GlassContext.Provider>
  )
}

export function useGlass() {
  return useContext(GlassContext)
}

export type GlassTextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  variant?: GlassTextVariant
  tone?: GlassTextTone
  effect?: GlassTextEffect
}

export function GlassText({
  as: Component = 'span',
  variant = 'body',
  tone = 'default',
  effect = 'none',
  className,
  children,
  ...props
}: GlassTextProps) {
  return (
    <Component
      {...props}
      className={join('gm-text', `gm-text-${variant}`, `gm-text-${tone}`, effect !== 'none' && `gm-text-effect-${effect}`, className)}
    >
      {children}
    </Component>
  )
}

export type GlassTagProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: GlassTagVariant
  tone?: GlassTagTone
  size?: GlassTagSize
}

export function GlassTag({
  variant = 'tinted',
  tone = 'neutral',
  size = 'md',
  className,
  children,
  ...props
}: GlassTagProps) {
  return (
    <span
      {...props}
      className={join('gm-tag', `gm-tag-${variant}`, `gm-tag-${tone}`, `gm-tag-${size}`, className)}
    >
      {children}
    </span>
  )
}

export type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: GlassVariant
  interactive?: boolean
  edgeHighlight?: boolean
}

export function GlassCard({
  variant = 'regular',
  interactive = false,
  edgeHighlight = true,
  className,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      {...props}
      className={join(`gm-glass-${variant}`, 'gm-card', interactive && 'gm-card-interactive', edgeHighlight && 'gm-card-edge', className)}
    >
      {children}
    </div>
  )
}

export type GlassButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: GlassButtonVariant
  size?: 'sm' | 'md' | 'lg'
}

export function GlassButton({
  variant = 'tinted',
  size = 'md',
  className,
  type = 'button',
  children,
  ...props
}: GlassButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={join('gm-button', `gm-button-${variant}`, `gm-button-${size}`, className)}
    >
      {children}
    </button>
  )
}
