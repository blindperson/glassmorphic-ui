'use client'

import { useRef } from 'react'
import Link from 'next/link'
import {
  componentDocs,
  componentHref,
  type ComponentDoc,
  type ComponentId,
} from '../data/components'
import { useDocsBackdrop } from '../components/DocsShell'
import { PageToc } from '../components/PageToc'
import { hasPropsPlayground, PropsPlayground } from '../components/PropsPlayground'
import { STAGE_BACKDROPS, type StageBackdrop } from '../demos/shared'
import {
  ButtonDemos,
  CardDemos,
  ProviderDemos,
  TagDemos,
  TextDemos,
  UseGlassDemos,
} from '../demos/foundation-demos'
import { DividerDemos, SpaceDemos } from '../demos/layout-demos'
import {
  BreadcrumbDemos,
  DockDemos,
  DropdownDemos,
  MenuDemos,
  StepsDemos,
  TabsDemos,
} from '../demos/navigation-demos'
import {
  CheckboxDemos,
  ColorPickerDemos,
  InputDemos,
  RadioDemos,
  SelectDemos,
  SliderDemos,
  SwitchDemos,
  UploadDemos,
} from '../demos/form-demos'
import {
  BadgeDemos,
  EmptyDemos,
  ListDemos,
  QRCodeDemos,
  SkeletonDemos,
  TableDemos,
  WatermarkDemos,
} from '../demos/data-display-demos'
import { AlertDemos, ProgressDemos, ToastDemos } from '../demos/feedback-demos'
import { ModalDemos, SheetDemos, TooltipDemos, TourDemos } from '../demos/overlay-demos'
import {
  AvatarDemos,
  CollapseDemos,
  CommandPaletteDemos,
  PopconfirmDemos,
  PopoverDemos,
  SegmentedDemos,
  TextareaDemos,
} from '../demos/direction-a-demos'
import {
  DescriptionsDemos,
  InputNumberDemos,
  PaginationDemos,
  SpinDemos,
  StatisticDemos,
} from '../demos/batch-b-demos'
import {
  DatePickerDemos,
  FloatButtonDemos,
  ImageDemos,
  NotificationDemos,
  ResultDemos,
  TimelineDemos,
} from '../demos/batch-c-demos'

function ComponentDemos({ id, backdrop }: { id: ComponentId; backdrop: StageBackdrop }) {
  if (id === 'use-glass') return <UseGlassDemos backdrop={backdrop} />
  if (id === 'provider') return <ProviderDemos backdrop={backdrop} />
  if (id === 'text') return <TextDemos backdrop={backdrop} />
  if (id === 'tag') return <TagDemos backdrop={backdrop} />
  if (id === 'card') return <CardDemos backdrop={backdrop} />
  if (id === 'button') return <ButtonDemos backdrop={backdrop} />
  if (id === 'space') return <SpaceDemos backdrop={backdrop} />
  if (id === 'divider') return <DividerDemos backdrop={backdrop} />
  if (id === 'dock') return <DockDemos backdrop={backdrop} />
  if (id === 'tabs') return <TabsDemos backdrop={backdrop} />
  if (id === 'dropdown') return <DropdownDemos backdrop={backdrop} />
  if (id === 'menu') return <MenuDemos backdrop={backdrop} />
  if (id === 'steps') return <StepsDemos backdrop={backdrop} />
  if (id === 'breadcrumb') return <BreadcrumbDemos backdrop={backdrop} />
  if (id === 'segmented') return <SegmentedDemos backdrop={backdrop} />
  if (id === 'pagination') return <PaginationDemos backdrop={backdrop} />
  if (id === 'float-button') return <FloatButtonDemos backdrop={backdrop} />
  if (id === 'input') return <InputDemos backdrop={backdrop} />
  if (id === 'input-number') return <InputNumberDemos backdrop={backdrop} />
  if (id === 'date-picker') return <DatePickerDemos backdrop={backdrop} />
  if (id === 'textarea') return <TextareaDemos backdrop={backdrop} />
  if (id === 'switch') return <SwitchDemos backdrop={backdrop} />
  if (id === 'checkbox') return <CheckboxDemos backdrop={backdrop} />
  if (id === 'radio') return <RadioDemos backdrop={backdrop} />
  if (id === 'slider') return <SliderDemos backdrop={backdrop} />
  if (id === 'select') return <SelectDemos backdrop={backdrop} />
  if (id === 'color-picker') return <ColorPickerDemos backdrop={backdrop} />
  if (id === 'upload') return <UploadDemos backdrop={backdrop} />
  if (id === 'avatar') return <AvatarDemos backdrop={backdrop} />
  if (id === 'collapse') return <CollapseDemos backdrop={backdrop} />
  if (id === 'list') return <ListDemos backdrop={backdrop} />
  if (id === 'qrcode') return <QRCodeDemos backdrop={backdrop} />
  if (id === 'watermark') return <WatermarkDemos backdrop={backdrop} />
  if (id === 'badge') return <BadgeDemos backdrop={backdrop} />
  if (id === 'empty') return <EmptyDemos backdrop={backdrop} />
  if (id === 'skeleton') return <SkeletonDemos backdrop={backdrop} />
  if (id === 'table') return <TableDemos backdrop={backdrop} />
  if (id === 'statistic') return <StatisticDemos backdrop={backdrop} />
  if (id === 'descriptions') return <DescriptionsDemos backdrop={backdrop} />
  if (id === 'timeline') return <TimelineDemos backdrop={backdrop} />
  if (id === 'image') return <ImageDemos backdrop={backdrop} />
  if (id === 'alert') return <AlertDemos backdrop={backdrop} />
  if (id === 'progress') return <ProgressDemos backdrop={backdrop} />
  if (id === 'spin') return <SpinDemos backdrop={backdrop} />
  if (id === 'notification') return <NotificationDemos backdrop={backdrop} />
  if (id === 'result') return <ResultDemos backdrop={backdrop} />
  if (id === 'toast') return <ToastDemos backdrop={backdrop} />
  if (id === 'tooltip') return <TooltipDemos backdrop={backdrop} />
  if (id === 'popover') return <PopoverDemos backdrop={backdrop} />
  if (id === 'popconfirm') return <PopconfirmDemos backdrop={backdrop} />
  if (id === 'modal') return <ModalDemos backdrop={backdrop} />
  if (id === 'sheet') return <SheetDemos backdrop={backdrop} />
  if (id === 'tour') return <TourDemos backdrop={backdrop} />
  if (id === 'command-palette') return <CommandPaletteDemos backdrop={backdrop} />
  return null
}

export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const articleRef = useRef<HTMLElement>(null)
  const [backdrop, setBackdrop] = useDocsBackdrop(doc.id === 'card' ? 'vibrant' : 'checker')
  const currentIndex = componentDocs.findIndex((item) => item.id === doc.id)
  const prevDoc = currentIndex > 0 ? componentDocs[currentIndex - 1] : undefined
  const nextDoc = currentIndex >= 0 && currentIndex < componentDocs.length - 1 ? componentDocs[currentIndex + 1] : undefined

  return (
    <div className="doc-with-toc">
      <article ref={articleRef} className="doc-page">
        <p className="eyebrow">组件 / {doc.category}</p>
        <h1>{doc.title}</h1>
        <p className="lead">{doc.description}</p>

        <section id="live-demo" data-toc-label="Live Demo" data-toc-level="2" className="doc-section">
          <h2>Live Demo</h2>
          <div className="demo-case-toolbar">
            <div className="demo-stage-meta">
              <span className="demo-stage-label">LIVE · {doc.title}</span>
              <span className="demo-stage-note">预览画布（非组件自带背景）</span>
            </div>
            <div className="demo-stage-switch" role="group" aria-label="切换预览画布背景">
              {STAGE_BACKDROPS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  title={option.title}
                  aria-pressed={backdrop === option.id}
                  onClick={() => setBackdrop(option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
          <ComponentDemos key={doc.id} id={doc.id} backdrop={backdrop} />
        </section>

        {hasPropsPlayground(doc.id) && (
          <section id="props-playground" data-toc-label="交互属性调节" data-toc-level="2" className="doc-section">
            <h2>交互属性调节</h2>
            <PropsPlayground key={doc.id} id={doc.id} backdrop={backdrop} />
          </section>
        )}

        <section id="api" data-toc-label="API 属性" data-toc-level="2" className="doc-section">
          <h2>API</h2>
          {doc.props.length ? (
            <div className="api-table">
              <div className="api-head"><span>属性</span><span>类型</span><span>默认值</span><span>说明</span></div>
              {doc.props.map((prop) => (
                <div className="api-row" key={prop.name}>
                  <code>{prop.name}</code>
                  <code>{prop.type}</code>
                  <span>{prop.defaultValue ?? '—'}</span>
                  <span>{prop.description}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="lead">{doc.notes?.join(' ')}</p>
          )}
        </section>

        <section id="a11y" data-toc-label="无障碍与降级" data-toc-level="2" className="doc-section">
          <h2>无障碍与降级</h2>
          <ul>{doc.a11y.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        {(prevDoc || nextDoc) && (
          <nav className="doc-pager" aria-label="组件上下页">
            {prevDoc && (
              <Link href={componentHref(prevDoc.id)} className="doc-pager-btn prev">
                <span>← 上一个组件</span>
                <b>{prevDoc.title}</b>
              </Link>
            )}
            {nextDoc && (
              <Link href={componentHref(nextDoc.id)} className="doc-pager-btn next">
                <span>下一个组件 →</span>
                <b>{nextDoc.title}</b>
              </Link>
            )}
          </nav>
        )}
      </article>
      <PageToc containerRef={articleRef} watchKey={doc.id} />
    </div>
  )
}
