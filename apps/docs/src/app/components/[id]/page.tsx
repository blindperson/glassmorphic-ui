import type { Metadata } from 'next'
import { componentDocs } from '../../../data/components'
import { ComponentPage } from '../../../views/ComponentPage'
import { ComponentsIndex } from '../../../views/ComponentsIndex'

export const dynamicParams = false

type PageProps = {
  params: Promise<{ id: string }>
}

export function generateStaticParams() {
  return componentDocs.map((doc) => ({ id: doc.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params
  const doc = componentDocs.find((item) => item.id === id)
  if (!doc) {
    return {
      title: '组件总览',
      description: `未找到组件 ${id}，已展示全部可用组件目录。`,
    }
  }
  return {
    title: doc.title,
    description: doc.description,
  }
}

export default async function ComponentDetailPage({ params }: PageProps) {
  const { id } = await params
  const doc = componentDocs.find((item) => item.id === id)
  if (!doc) {
    return <ComponentsIndex missingSlug={id} />
  }
  return <ComponentPage doc={doc} />
}
