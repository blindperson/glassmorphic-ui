'use client'

import { useEffect, useMemo } from 'react'
import {
  GlassButton,
  GlassColorPicker,
  GlassDivider,
  GlassSegmented,
  GlassSheet,
  GlassSlider,
  GlassSwitch,
  GlassText,
  useGlassToast,
} from '@glassmorphic-ui/react'
import { Code } from '../demos/shared'

export type RadiusPreset = 'compact' | 'default' | 'rounded'

export type ThemeCustomConfig = {
  accent: string
  saturate: number
  useCustomBlur: boolean
  blur: number
  radius: RadiusPreset
}

export const DEFAULT_THEME_CONFIG: ThemeCustomConfig = {
  accent: '#81e3df',
  saturate: 170,
  useCustomBlur: false,
  blur: 20,
  radius: 'default',
}

const RADIUS_SCALES: Record<RadiusPreset, [string, string, string, string]> = {
  compact: ['6px', '8px', '12px', '16px'],
  default: ['8px', '12px', '16px', '24px'],
  rounded: ['12px', '16px', '22px', '30px'],
}

const ACCENT_PRESETS = [
  { value: '#81e3df', label: '极光青' },
  { value: '#60a5fa', label: '星海蓝' },
  { value: '#c084fc', label: '微醺紫' },
  { value: '#fbbf24', label: '琥珀金' },
]

export function applyThemeConfigToRoot(config: ThemeCustomConfig) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  const isDefaultAccent = config.accent.toLowerCase() === DEFAULT_THEME_CONFIG.accent
  if (isDefaultAccent) {
    root.style.removeProperty('--gm-control-accent')
    root.style.removeProperty('--gm-control-accent-fill')
  } else {
    root.style.setProperty('--gm-control-accent', config.accent)
    root.style.setProperty('--gm-control-accent-fill', config.accent)
  }

  if (config.saturate === DEFAULT_THEME_CONFIG.saturate) {
    root.style.removeProperty('--gm-saturate')
  } else {
    root.style.setProperty('--gm-saturate', `${config.saturate}%`)
  }

  if (config.useCustomBlur) {
    root.style.setProperty('--gm-custom-blur', `${config.blur}px`)
  } else {
    root.style.removeProperty('--gm-custom-blur')
  }

  const [sm, md, lg, xl] = RADIUS_SCALES[config.radius]
  if (config.radius === 'default') {
    root.style.removeProperty('--gm-radius-sm')
    root.style.removeProperty('--gm-radius-md')
    root.style.removeProperty('--gm-radius-lg')
    root.style.removeProperty('--gm-radius-xl')
  } else {
    root.style.setProperty('--gm-radius-sm', sm)
    root.style.setProperty('--gm-radius-md', md)
    root.style.setProperty('--gm-radius-lg', lg)
    root.style.setProperty('--gm-radius-xl', xl)
  }
}

export function ThemeCustomizer({
  isOpen,
  onOpenChange,
  config,
  onChange,
}: {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  config: ThemeCustomConfig
  onChange: (next: ThemeCustomConfig) => void
}) {
  const toast = useGlassToast()

  useEffect(() => {
    applyThemeConfigToRoot(config)
  }, [config])

  const cssOutput = useMemo(() => {
    const lines: string[] = [':root {']
    const [sm, md, lg, xl] = RADIUS_SCALES[config.radius]
    lines.push(`  --gm-saturate: ${config.saturate}%;`)
    if (config.useCustomBlur) {
      lines.push(`  --gm-custom-blur: ${config.blur}px;`)
    }
    lines.push(`  --gm-radius-sm: ${sm};`)
    lines.push(`  --gm-radius-md: ${md};`)
    lines.push(`  --gm-radius-lg: ${lg};`)
    lines.push(`  --gm-radius-xl: ${xl};`)
    lines.push('}')
    lines.push('')
    lines.push('.gm-theme-light, .gm-theme-dark {')
    lines.push(`  --gm-control-accent: ${config.accent};`)
    lines.push(`  --gm-control-accent-fill: ${config.accent};`)
    lines.push('}')
    return lines.join('\n')
  }, [config])

  const reset = () => {
    onChange(DEFAULT_THEME_CONFIG)
    toast.show({ title: '已恢复默认主题 Token', tone: 'info' })
  }

  return (
    <GlassSheet
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      side="right"
      size="md"
      title="主题 Token 定制器"
      footer={
        <>
          <GlassButton size="sm" variant="ghost" onClick={reset}>恢复默认</GlassButton>
          <GlassButton size="sm" variant="filled" onClick={() => onOpenChange(false)}>完成</GlassButton>
        </>
      }
    >
      <div className="demo-stack" style={{ gap: 18 }}>
        <GlassText tone="muted" variant="caption">
          所有修改会实时作用于全站组件与 Portal 浮层，调整满意后可直接复制下方 CSS Token 代码用于你的项目。
        </GlassText>

        <div className="demo-stack" style={{ gap: 8 }}>
          <GlassText variant="label" tone="muted">快捷色板</GlassText>
          <GlassSegmented
            size="sm"
            block
            ariaLabel="快捷强调色预设"
            value={ACCENT_PRESETS.some((p) => p.value === config.accent) ? config.accent : ''}
            onChange={(val) => onChange({ ...config, accent: val })}
            options={ACCENT_PRESETS}
          />
        </div>

        <GlassColorPicker
          label="自定义强调色（--gm-control-accent）"
          value={config.accent}
          onChange={(accent) => onChange({ ...config, accent })}
          presets={['#81e3df', '#60a5fa', '#c084fc', '#fbbf24', '#fb7185', '#34d399']}
        />

        <GlassDivider spacing="sm" />

        <GlassSlider
          label="环境饱和度（--gm-saturate）"
          min={100}
          max={240}
          step={5}
          value={config.saturate}
          onValueChange={(saturate) => onChange({ ...config, saturate })}
          formatValue={(v) => `${v}%`}
        />

        <div className="demo-stack" style={{ gap: 10 }}>
          <GlassSwitch
            label="覆盖全局模糊半径（--gm-custom-blur）"
            checked={config.useCustomBlur}
            onCheckedChange={(useCustomBlur) => onChange({ ...config, useCustomBlur })}
          />
          {config.useCustomBlur && (
            <GlassSlider
              label="模糊半径"
              min={0}
              max={44}
              step={2}
              value={config.blur}
              onValueChange={(blur) => onChange({ ...config, blur })}
              formatValue={(v) => `${v}px`}
            />
          )}
        </div>

        <div className="demo-stack" style={{ gap: 8 }}>
          <GlassText variant="label" tone="muted">圆角体系</GlassText>
          <GlassSegmented
            size="sm"
            block
            ariaLabel="圆角风格"
            value={config.radius}
            onChange={(val) => onChange({ ...config, radius: val as RadiusPreset })}
            options={[
              { value: 'compact', label: '紧凑' },
              { value: 'default', label: '标准' },
              { value: 'rounded', label: '圆润' },
            ]}
          />
        </div>

        <GlassDivider spacing="sm" />

        <div className="demo-stack" style={{ gap: 8 }}>
          <GlassText variant="label" tone="muted">导出 CSS Token</GlassText>
          <Code>{cssOutput}</Code>
        </div>
      </div>
    </GlassSheet>
  )
}
