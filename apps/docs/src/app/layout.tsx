import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { DocsShell } from '../components/DocsShell'
import { withBasePath } from '../lib/paths'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Glassmorphic UI · React 动态玻璃组件库',
    template: '%s · Glassmorphic UI',
  },
  description: '一套以可读性和无障碍为边界的 React + TypeScript 玻璃拟态 UI 组件库，支持明暗主题、降低透明度与减少动效降级。',
  icons: {
    icon: [
      { url: withBasePath('/brand/glassmorphic-ui-logo.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/brand/glassmorphic-ui-logo-32.png'), sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: withBasePath('/brand/glassmorphic-ui-logo-180.png'), sizes: '180x180' }],
  },
}

export const viewport: Viewport = {
  themeColor: '#101a37',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body data-gm-theme="dark">
        <DocsShell>{children}</DocsShell>
      </body>
    </html>
  )
}
