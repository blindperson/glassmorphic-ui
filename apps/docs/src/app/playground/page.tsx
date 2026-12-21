import type { Metadata } from 'next'
import { Playground } from '../../views/Playground'

export const metadata: Metadata = {
  title: 'Playground',
  description: '在 Aurora / Sunset / Mesh 复杂背景下整体验证玻璃材质与降透明可读性。',
}

export default function PlaygroundPage() {
  return <Playground />
}
