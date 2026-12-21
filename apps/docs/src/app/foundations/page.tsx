import type { Metadata } from 'next'
import { Foundations } from '../../views/Foundations'

export const metadata: Metadata = {
  title: '设计基础',
  description: '五档玻璃材质层级、语义设计 Token 与可读性降级原则。',
}

export default function FoundationsPage() {
  return <Foundations />
}
