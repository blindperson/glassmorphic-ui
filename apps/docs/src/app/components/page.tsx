import type { Metadata } from 'next'
import { ComponentsIndex } from '../../views/ComponentsIndex'

export const metadata: Metadata = {
  title: '组件总览',
  description: '浏览 Glassmorphic UI 全部 36 个公开组件与 Hook 文档。',
}

export default function ComponentsPage() {
  return <ComponentsIndex />
}
