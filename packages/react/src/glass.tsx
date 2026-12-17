import {
  createContext,
  forwardRef,
  useContext,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from 'react'
import { join } from './internal.js'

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

export type GlassTextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  variant?: GlassTextVariant
  tone?: GlassTextTone
  effect?: GlassTextEffect
}

export const GlassText = forwardRef<HTMLElement, GlassTextProps>(function GlassText({
  as: Component = 'span',
  variant = 'body',
  tone = 'default',
  effect = 'none',
  className,
  children,
  ...props
}, ref) {
  return (
    <Component
      {...props}
      ref={ref}
      className={join('gm-text', `gm-text-${variant}`, `gm-text-${tone}`, effect !== 'none' && `gm-text-effect-${effect}`, className)}
    >
      {children}
    </Component>
  )
})

export type GlassTagProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: GlassTagVariant
  tone?: GlassTagTone
  size?: GlassTagSize
  closable?: boolean
  onClose?: () => void
  closeLabel?: string
}

export const GlassTag = forwardRef<HTMLSpanElement, GlassTagProps>(function GlassTag({
  variant = 'tinted',
  tone = 'neutral',
  size = 'md',
  closable = false,
  onClose,
  closeLabel = '移除标签',
  className,
  children,
  ...props
}, ref) {
  return (
    <span
      {...props}
      ref={ref}
      className={join('gm-tag', `gm-tag-${variant}`, `gm-tag-${tone}`, `gm-tag-${size}`, className)}
    >
      {children}
      {closable && (
        <button
          type="button"
          className="gm-tag-close"
          aria-label={closeLabel}
          onClick={(event) => {
            event.stopPropagation()
            onClose?.()
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </span>
  )
})

export type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  variant?: GlassVariant
  interactive?: boolean
  edgeHighlight?: boolean
  size?: 'sm' | 'md' | 'lg'
  radius?: 'sm' | 'md' | 'lg' | 'xl'
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(function GlassCard({
  variant = 'regular',
  interactive = false,
  edgeHighlight = true,
  size = 'md',
  radius = 'lg',
  className,
  children,
  ...props
}, ref) {
  return (
    <div
      {...props}
      ref={ref}
      className={join(
        `gm-glass-${variant}`,
        'gm-card',
        `gm-card-size-${size}`,
        `gm-card-radius-${radius}`,
        interactive && 'gm-card-interactive',
        edgeHighlight ? 'gm-card-edge' : 'gm-card-no-edge',
        className,
      )}
    >
      {children}
    </div>
  )
})

export type GlassButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: GlassButtonVariant
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  danger?: boolean
  icon?: ReactNode
}

export const GlassButton = forwardRef<HTMLButtonElement, GlassButtonProps>(function GlassButton({
  variant = 'tinted',
  size = 'md',
  loading = false,
  danger = false,
  icon,
  className,
  type = 'button',
  disabled,
  children,
  ...props
}, ref) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={join(
        'gm-button',
        `gm-button-${variant}`,
        `gm-button-${size}`,
        danger && 'gm-button-danger',
        loading && 'gm-button-loading',
        className,
      )}
    >
      {loading && <span className="gm-button-spinner" aria-hidden="true" />}
      {!loading && icon && <span className="gm-button-icon" aria-hidden="true">{icon}</span>}
      <span className={join('gm-button-content', loading && 'gm-button-content-loading')}>{children}</span>
    </button>
  )
})
