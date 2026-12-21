import type { Metadata } from 'next'
import { GettingStarted } from '../../views/GettingStarted'

export const metadata: Metadata = {
  title: '开始使用',
  description: '安装与初始化 @glassmorphic-ui/react，配置主题、独立样式与 SSR 边界。',
}

export default function GettingStartedPage() {
  return <GettingStarted />
}
