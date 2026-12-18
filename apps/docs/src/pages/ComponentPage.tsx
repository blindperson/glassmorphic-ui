import {
  componentDocs,
  navigateComponent,
  type ComponentDoc,
  type ComponentId,
} from '../data/components'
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

function ComponentDemos({ id, backdrop }: { id: ComponentId; backdrop: StageBackdrop }) {
  // 基础
  if (id === 'use-glass') return <UseGlassDemos backdrop={backdrop} />
  if (id === 'provider') return <ProviderDemos backdrop={backdrop} />
  if (id === 'text') return <TextDemos backdrop={backdrop} />
  if (id === 'tag') return <TagDemos backdrop={backdrop} />
  if (id === 'card') return <CardDemos backdrop={backdrop} />
  if (id === 'button') return <ButtonDemos backdrop={backdrop} />
  // 布局
  if (id === 'space') return <SpaceDemos backdrop={backdrop} />
  if (id === 'divider') return <DividerDemos backdrop={backdrop} />
  // 导航
  if (id === 'dock') return <DockDemos backdrop={backdrop} />
  if (id === 'tabs') return <TabsDemos backdrop={backdrop} />
  if (id === 'dropdown') return <DropdownDemos backdrop={backdrop} />
  if (id === 'menu') return <MenuDemos backdrop={backdrop} />
  if (id === 'steps') return <StepsDemos backdrop={backdrop} />
  if (id === 'breadcrumb') return <BreadcrumbDemos backdrop={backdrop} />
  // 表单
  if (id === 'input') return <InputDemos backdrop={backdrop} />
  if (id === 'switch') return <SwitchDemos backdrop={backdrop} />
  if (id === 'checkbox') return <CheckboxDemos backdrop={backdrop} />
  if (id === 'radio') return <RadioDemos backdrop={backdrop} />
  if (id === 'slider') return <SliderDemos backdrop={backdrop} />
  if (id === 'select') return <SelectDemos backdrop={backdrop} />
  if (id === 'color-picker') return <ColorPickerDemos backdrop={backdrop} />
  if (id === 'upload') return <UploadDemos backdrop={backdrop} />
  // 数据展示
  if (id === 'list') return <ListDemos backdrop={backdrop} />
  if (id === 'qrcode') return <QRCodeDemos backdrop={backdrop} />
  if (id === 'watermark') return <WatermarkDemos backdrop={backdrop} />
  if (id === 'badge') return <BadgeDemos backdrop={backdrop} />
  if (id === 'empty') return <EmptyDemos backdrop={backdrop} />
  if (id === 'skeleton') return <SkeletonDemos backdrop={backdrop} />
  if (id === 'table') return <TableDemos backdrop={backdrop} />
  // 反馈
  if (id === 'alert') return <AlertDemos backdrop={backdrop} />
  if (id === 'progress') return <ProgressDemos backdrop={backdrop} />
  if (id === 'toast') return <ToastDemos backdrop={backdrop} />
  // 浮层
  if (id === 'tooltip') return <TooltipDemos backdrop={backdrop} />
  if (id === 'modal') return <ModalDemos backdrop={backdrop} />
  if (id === 'sheet') return <SheetDemos backdrop={backdrop} />
  if (id === 'tour') return <TourDemos backdrop={backdrop} />
  return null
}

export function ComponentPage({
  doc,
  backdrop,
  onBackdropChange,
}: {
  doc: ComponentDoc
  backdrop: StageBackdrop
  onBackdropChange: (next: StageBackdrop) => void
}) {
  const currentIndex = componentDocs.findIndex((item) => item.id === doc.id)
  const prevDoc = currentIndex > 0 ? componentDocs[currentIndex - 1] : undefined
  const nextDoc = currentIndex >= 0 && currentIndex < componentDocs.length - 1 ? componentDocs[currentIndex + 1] : undefined

  return (
    <article className="doc-page">
      <p className="eyebrow">组件 / {doc.category}</p>
      <h1>{doc.title}</h1>
      <p className="lead">{doc.description}</p>

      <section className="doc-section">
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
                onClick={() => onBackdropChange(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <ComponentDemos key={doc.id} id={doc.id} backdrop={backdrop} />
      </section>

      <section className="doc-section">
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

      <section className="doc-section">
        <h2>无障碍与降级</h2>
        <ul>{doc.a11y.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>

      {(prevDoc || nextDoc) && (
        <nav className="doc-pager" aria-label="组件上下页">
          {prevDoc && (
            <button type="button" className="doc-pager-btn prev" onClick={() => navigateComponent(prevDoc.id)}>
              <span>← 上一个组件</span>
              <b>{prevDoc.title}</b>
            </button>
          )}
          {nextDoc && (
            <button type="button" className="doc-pager-btn next" onClick={() => navigateComponent(nextDoc.id)}>
              <span>下一个组件 →</span>
              <b>{nextDoc.title}</b>
            </button>
          )}
        </nav>
      )}
    </article>
  )
}
