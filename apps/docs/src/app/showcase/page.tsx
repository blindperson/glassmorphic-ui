import type { Metadata } from 'next'
import { Showcase } from '../../views/Showcase'

export const metadata: Metadata = {
  title: '场景模板',
  description: '使用 Glassmorphic UI 组件拼装的真实 SaaS 控制台与工作区设置中心模板。',
}

export default function ShowcasePage() {
  return <Showcase />
}
