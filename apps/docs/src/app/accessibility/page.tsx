import type { Metadata } from 'next'
import { Accessibility } from '../../views/Accessibility'

export const metadata: Metadata = {
  title: '无障碍',
  description: 'Glassmorphic UI 无障碍基线与全组件键盘交互总表。',
}

export default function AccessibilityPage() {
  return <Accessibility />
}
