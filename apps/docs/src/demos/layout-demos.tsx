'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassCard,
  GlassDivider,
  GlassInput,
  GlassSpace,
  GlassSwitch,
  GlassTag,
  GlassText,
  type GlassSpaceProps,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

type SpaceSize = NonNullable<GlassSpaceProps['size']>
type SpaceAlign = NonNullable<GlassSpaceProps['align']>
type DividerSpacing = 'sm' | 'md' | 'lg'
type LabelPosition = 'start' | 'center' | 'end'

export function SpaceDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [verticalSize, setVerticalSize] = useState<SpaceSize>('md')
  const [verticalAlign, setVerticalAlign] = useState<SpaceAlign>('stretch')
  const [crossAlign, setCrossAlign] = useState<SpaceAlign>('center')
  const [narrowWrap, setNarrowWrap] = useState(true)

  const alignOptions: SpaceAlign[] = ['start', 'center', 'end', 'baseline', 'stretch']
  const sizeOptions: SpaceSize[] = ['sm', 'md', 'lg']
  const wrapTags = ['Foundation', 'Layout', 'Navigation', 'Form', 'Data Display', 'Feedback', 'Overlay']

  return (
    <div className="demo-case-list">
      <DemoCase
        title="水平排列 direction='horizontal' 与三档 size（sm / md / lg）"
        description="默认 direction='horizontal'，提供 sm（8px）、md（12px，默认）与 lg（16px）三档语义间距。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassSpace, GlassTag } from "@glassmorphic-ui/react"

export function HorizontalSpaceDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassSpace direction="horizontal" size="sm">
        <GlassButton size="sm">操作 A</GlassButton>
        <GlassButton size="sm">操作 B</GlassButton>
        <GlassTag size="sm">size="sm" (8px)</GlassTag>
      </GlassSpace>
      <GlassSpace direction="horizontal" size="md">
        <GlassButton>操作 A</GlassButton>
        <GlassButton>操作 B</GlassButton>
        <GlassTag tone="accent">size="md" (12px)</GlassTag>
      </GlassSpace>
      <GlassSpace direction="horizontal" size="lg">
        <GlassButton size="lg">操作 A</GlassButton>
        <GlassButton size="lg">操作 B</GlassButton>
        <GlassTag size="lg" tone="success">size="lg" (16px)</GlassTag>
      </GlassSpace>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 16 }}>
          <div className="demo-stack" style={{ gap: 6 }}>
            <GlassText variant="caption" tone="muted">size=&quot;sm&quot; · 8px 紧凑间距</GlassText>
            <GlassSpace direction="horizontal" size="sm">
              <GlassButton size="sm">操作 A</GlassButton>
              <GlassButton size="sm">操作 B</GlassButton>
              <GlassTag size="sm">Small</GlassTag>
            </GlassSpace>
          </div>
          <div className="demo-stack" style={{ gap: 6 }}>
            <GlassText variant="caption" tone="muted">size=&quot;md&quot; · 12px 标准间距</GlassText>
            <GlassSpace direction="horizontal" size="md">
              <GlassButton>操作 A</GlassButton>
              <GlassButton>操作 B</GlassButton>
              <GlassTag tone="accent">Medium</GlassTag>
            </GlassSpace>
          </div>
          <div className="demo-stack" style={{ gap: 6 }}>
            <GlassText variant="caption" tone="muted">size=&quot;lg&quot; · 16px 宽松间距</GlassText>
            <GlassSpace direction="horizontal" size="lg">
              <GlassButton size="lg">操作 A</GlassButton>
              <GlassButton size="lg">操作 B</GlassButton>
              <GlassTag size="lg" tone="success">Large</GlassTag>
            </GlassSpace>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="垂直堆叠 direction='vertical'"
        description="direction='vertical' 时默认采用 align='stretch' 铺满容器宽度，可动态切换 size 与 align 观察纵向堆叠效果。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassCard, GlassSpace, GlassText } from "@glassmorphic-ui/react"

export function VerticalSpaceDemo() {
  return (
    <GlassSpace direction="vertical" size="md" align="stretch">
      <GlassCard variant="regular" size="sm">
        <GlassText variant="label" tone="accent">步骤 1</GlassText>
        <GlassText as="p" tone="muted">垂直模式下默认拉伸子项，保持卡片列宽对齐。</GlassText>
      </GlassCard>
      <GlassCard variant="regular" size="sm">
        <GlassText variant="label" tone="accent">步骤 2</GlassText>
        <GlassText as="p" tone="muted">不添加额外 role 或 tabindex，子元素保留完整交互语义。</GlassText>
      </GlassCard>
      <GlassButton variant="filled" size="sm">确认继续</GlassButton>
    </GlassSpace>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {sizeOptions.map((size) => (
              <GlassButton
                key={size}
                size="sm"
                variant={verticalSize === size ? 'filled' : 'ghost'}
                onClick={() => setVerticalSize(size)}
              >
                size=&quot;{size}&quot;
              </GlassButton>
            ))}
            <GlassButton
              size="sm"
              variant={verticalAlign === 'stretch' ? 'tinted' : 'ghost'}
              onClick={() => setVerticalAlign((a) => (a === 'stretch' ? 'start' : 'stretch'))}
            >
              align: {verticalAlign}
            </GlassButton>
          </div>
          <GlassSpace direction="vertical" size={verticalSize} align={verticalAlign} style={{ width: '100%' }}>
            <GlassCard variant="regular" size="sm">
              <GlassText variant="label" tone="accent">模块 01 · 配置 Token</GlassText>
              <GlassText as="p" tone="muted">引入 @glassmorphic-ui/react/tokens.css 与基础样式表。</GlassText>
            </GlassCard>
            <GlassCard variant="regular" size="sm">
              <GlassText variant="label" tone="accent">模块 02 · 包裹 Provider</GlassText>
              <GlassText as="p" tone="muted">在应用根节点挂载 GlassProvider 并管理亮暗主题。</GlassText>
            </GlassCard>
            <GlassButton variant="filled" size="sm">确认保存布局</GlassButton>
          </GlassSpace>
        </div>
      </DemoCase>

      <DemoCase
        title="交叉轴对齐 align 五种模式动态切换"
        description="支持 start / center / end / baseline / stretch 五种交叉轴对齐方式，将不同高度的子元素放入同一行即可直观对比。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassSpace, GlassText, type GlassSpaceProps } from "@glassmorphic-ui/react"

type Align = NonNullable<GlassSpaceProps["align"]>

export function SpaceAlignDemo() {
  const [align, setAlign] = useState<Align>("center")

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {(["start", "center", "end", "baseline", "stretch"] as const).map((mode) => (
          <GlassButton key={mode} size="sm" variant={align === mode ? "filled" : "ghost"} onClick={() => setAlign(mode)}>
            {mode}
          </GlassButton>
        ))}
      </div>
      <GlassCard variant="thin" size="sm">
        <GlassSpace align={align} size="md" style={{ minHeight: 96 }}>
          <GlassText variant="heading">Heading</GlassText>
          <GlassButton size="sm">SM 按钮</GlassButton>
          <GlassCard variant="regular" size="sm">较高内容块</GlassCard>
          <GlassText variant="caption" tone="muted">基线注脚</GlassText>
        </GlassSpace>
      </GlassCard>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {alignOptions.map((mode) => (
              <GlassButton
                key={mode}
                size="sm"
                variant={crossAlign === mode ? 'filled' : 'ghost'}
                onClick={() => setCrossAlign(mode)}
              >
                align=&quot;{mode}&quot;
              </GlassButton>
            ))}
          </div>
          <GlassCard variant="thin" size="md">
            <GlassSpace
              direction="horizontal"
              size="md"
              align={crossAlign}
              style={{
                minHeight: 108,
                padding: 10,
                borderRadius: 12,
                border: '1px dashed var(--gm-border-strong)',
              }}
            >
              <GlassText variant="heading" tone="accent">Heading</GlassText>
              <GlassButton size="sm" variant="filled">SM 按钮</GlassButton>
              <GlassCard variant="thick" size="sm" style={{ minHeight: 68, display: 'grid', alignContent: 'center' }}>
                <GlassText variant="label">68px 卡片块</GlassText>
              </GlassCard>
              <GlassText variant="caption" tone="muted">Caption 基线参考</GlassText>
            </GlassSpace>
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="自动换行 wrap={true} 与 wrap={false} 窄容器对比"
        description="默认 wrap={true} 保证 320px 窄屏自动折行无溢出；设为 wrap={false} 则强制单行排列（需由外层显式管理横向滚动）。"
        backdrop={backdrop}
        code={`import { GlassSpace, GlassTag } from "@glassmorphic-ui/react"

const items = ["Foundation", "Layout", "Navigation", "Form", "Data Display", "Feedback", "Overlay"]

export function SpaceWrapDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 320 }}>
      <GlassSpace wrap size="sm">
        {items.map((item) => <GlassTag key={item} tone="accent">{item}</GlassTag>)}
      </GlassSpace>
      <div style={{ overflowX: "auto", paddingBottom: 4 }}>
        <GlassSpace wrap={false} size="sm">
          {items.map((item) => <GlassTag key={item} tone="warning">{item}</GlassTag>)}
        </GlassSpace>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch
              label={`交互切换上方窄容器：wrap={${String(narrowWrap)}}`}
              checked={narrowWrap}
              onCheckedChange={setNarrowWrap}
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            <GlassCard variant="regular" size="sm" style={{ maxWidth: 320, width: '100%' }}>
              <div className="demo-stack" style={{ gap: 8 }}>
                <GlassText variant="caption" tone="accent">
                  交互容器（宽度上限 320px）· wrap={String(narrowWrap)}
                </GlassText>
                <div style={{ overflowX: narrowWrap ? 'visible' : 'auto', paddingBottom: narrowWrap ? 0 : 4 }}>
                  <GlassSpace wrap={narrowWrap} size="sm">
                    {wrapTags.map((item) => (
                      <GlassTag key={item} tone={narrowWrap ? 'accent' : 'warning'} style={{ whiteSpace: 'nowrap' }}>
                        {item}
                      </GlassTag>
                    ))}
                  </GlassSpace>
                </div>
              </div>
            </GlassCard>

            <GlassCard variant="regular" size="sm" style={{ maxWidth: 320, width: '100%' }}>
              <div className="demo-stack" style={{ gap: 8 }}>
                <GlassText variant="caption" tone="muted">
                  固定对照（宽度上限 320px）· wrap=false（横向滚动条）
                </GlassText>
                <div style={{ overflowX: 'auto', paddingBottom: 4 }}>
                  <GlassSpace wrap={false} size="sm">
                    {wrapTags.map((item) => (
                      <GlassTag key={item} variant="outline" tone="neutral" style={{ whiteSpace: 'nowrap' }}>
                        {item}
                      </GlassTag>
                    ))}
                  </GlassSpace>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function DividerDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [spacing, setSpacing] = useState<DividerSpacing>('md')
  const [labelPosition, setLabelPosition] = useState<LabelPosition>('center')
  const [emailAlerts, setEmailAlerts] = useState(true)
  const [reduceAnim, setReduceAnim] = useState(false)

  const spacingOptions: DividerSpacing[] = ['sm', 'md', 'lg']
  const labelPositions: LabelPosition[] = ['start', 'center', 'end']

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础水平分隔线与三档 spacing（sm / md / lg）"
        description="无 label 时渲染原生 <hr aria-orientation='horizontal'>；通过 spacing 调整上下外间距密度。"
        backdrop={backdrop}
        code={`import { GlassDivider, GlassText } from "@glassmorphic-ui/react"

export function HorizontalSpacingDividerDemo() {
  return (
    <div>
      <GlassText>紧凑间距区域（spacing="sm"）</GlassText>
      <GlassDivider spacing="sm" />
      <GlassText>默认间距区域（spacing="md"）</GlassText>
      <GlassDivider spacing="md" />
      <GlassText>宽松间距区域（spacing="lg"）</GlassText>
      <GlassDivider spacing="lg" />
      <GlassText tone="muted">底部分区说明</GlassText>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {spacingOptions.map((item) => (
              <GlassButton
                key={item}
                size="sm"
                variant={spacing === item ? 'filled' : 'ghost'}
                onClick={() => setSpacing(item)}
              >
                spacing=&quot;{item}&quot;
              </GlassButton>
            ))}
          </div>
          <GlassCard variant="regular" size="md" style={{ width: '100%' }}>
            <GlassText variant="body">上方内容块（当前选中 spacing=&quot;{spacing}&quot;）</GlassText>
            <GlassDivider spacing={spacing} />
            <GlassText variant="body" tone="muted">下方内容块，点击上方按钮实时感受上下呼吸感变化。</GlassText>
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="带标签 label 与 labelPosition（start / center / end）"
        description="传入 label 后自动以 role='separator' 渲染，支持纯文本或自定义 ReactNode（如 GlassTag），并通过 labelPosition 控制对齐位置。"
        backdrop={backdrop}
        code={`import { GlassDivider, GlassTag } from "@glassmorphic-ui/react"

export function LabeledDividerDemo() {
  return (
    <div>
      <GlassDivider label="起始对齐 (start)" labelPosition="start" />
      <GlassDivider label="居中对齐 (center)" labelPosition="center" />
      <GlassDivider label="末尾对齐 (end)" labelPosition="end" />
      <GlassDivider label={<GlassTag size="sm" tone="accent">ReactNode 标签</GlassTag>} />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {labelPositions.map((pos) => (
              <GlassButton
                key={pos}
                size="sm"
                variant={labelPosition === pos ? 'filled' : 'ghost'}
                onClick={() => setLabelPosition(pos)}
              >
                labelPosition=&quot;{pos}&quot;
              </GlassButton>
            ))}
          </div>
          <GlassCard variant="regular" size="md" style={{ width: '100%' }}>
            <GlassDivider label={`当前动态位置：${labelPosition}`} labelPosition={labelPosition} spacing="md" />
            <GlassDivider label="起始位置 (start)" labelPosition="start" spacing="sm" />
            <GlassDivider label="居中位置 (center)" labelPosition="center" spacing="sm" />
            <GlassDivider label="末尾位置 (end)" labelPosition="end" spacing="sm" />
            <GlassDivider
              label={<GlassTag size="sm" tone="accent">支持自定义 ReactNode</GlassTag>}
              labelPosition={labelPosition}
              spacing="md"
            />
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="垂直行内分隔线 orientation='vertical'"
        description="orientation='vertical' 输出 role='separator' 与 aria-orientation='vertical'，并在类型层禁止传入 label，适用于工具栏与行内操作组。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDivider, GlassText } from "@glassmorphic-ui/react"

export function VerticalDividerDemo() {
  return (
    <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap" }}>
      <GlassButton size="sm" variant="ghost">预览</GlassButton>
      <GlassDivider orientation="vertical" spacing="sm" />
      <GlassButton size="sm" variant="ghost">编辑</GlassButton>
      <GlassDivider orientation="vertical" spacing="md" />
      <GlassButton size="sm" variant="ghost">复制链接</GlassButton>
      <GlassDivider orientation="vertical" spacing="lg" />
      <GlassButton size="sm" variant="ghost" danger>删除</GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="divider-inline-demo">
            <GlassButton size="sm" variant="ghost">预览</GlassButton>
            <GlassDivider orientation="vertical" spacing="sm" />
            <GlassButton size="sm" variant="ghost">编辑</GlassButton>
            <GlassDivider orientation="vertical" spacing="md" />
            <GlassButton size="sm" variant="ghost">分享</GlassButton>
            <GlassDivider orientation="vertical" spacing="lg" />
            <GlassButton size="sm" variant="ghost" danger>删除</GlassButton>
          </div>
          <div className="divider-inline-demo">
            <GlassText variant="caption" tone="muted">v2.4.0</GlassText>
            <GlassDivider orientation="vertical" spacing="sm" />
            <GlassText variant="caption" tone="success">构建通过</GlassText>
            <GlassDivider orientation="vertical" spacing="sm" />
            <GlassText variant="caption" tone="accent">38 个组件</GlassText>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="卡片表单分区实战组合"
        description="在 GlassCard 表单中使用带标签水平分隔线划分设置分组，底部操作栏以垂直分隔线区分危险与常规动作。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassCard, GlassDivider, GlassInput, GlassSwitch, GlassText } from "@glassmorphic-ui/react"

export function FormSectionDividerDemo() {
  return (
    <GlassCard variant="thick" size="md">
      <GlassText as="h3" variant="heading">工作区偏好设置</GlassText>
      <GlassDivider label="基本信息" labelPosition="start" spacing="md" />
      <GlassInput label="团队名称" defaultValue="Glassmorphic Design" />
      <GlassDivider label="通知与无障碍" labelPosition="start" spacing="md" />
      <GlassSwitch label="开启变更邮件提醒" defaultChecked />
      <GlassDivider spacing="md" />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <GlassButton size="sm" variant="ghost">导出配置</GlassButton>
          <GlassDivider orientation="vertical" spacing="sm" />
          <GlassButton size="sm" variant="ghost" danger>重置默认</GlassButton>
        </div>
        <GlassButton size="sm" variant="filled">保存设置</GlassButton>
      </div>
    </GlassCard>
  )
}`}
      >
        <GlassCard variant="thick" size="md" style={{ width: '100%' }}>
          <div className="demo-stack" style={{ gap: 6 }}>
            <GlassText as="h3" variant="heading">工作区偏好设置</GlassText>
            <GlassText variant="caption" tone="muted">使用水平与垂直分隔线清晰划分配置区与操作栏。</GlassText>
          </div>
          <GlassDivider label="基本信息" labelPosition="start" spacing="md" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
            <GlassInput label="团队名称" defaultValue="Glassmorphic Design" />
            <GlassInput label="默认域名" defaultValue="ui.glassmorphic.dev" />
          </div>
          <GlassDivider label="通知与无障碍" labelPosition="start" spacing="md" />
          <GlassSpace direction="vertical" size="sm" align="start">
            <GlassSwitch label="开启构建状态邮件提醒" checked={emailAlerts} onCheckedChange={setEmailAlerts} />
            <GlassSwitch label="默认启用精简动效" checked={reduceAnim} onCheckedChange={setReduceAnim} />
          </GlassSpace>
          <GlassDivider spacing="md" />
          <div className="demo-row" style={{ justifyContent: 'space-between', width: '100%' }}>
            <div className="divider-inline-demo">
              <GlassButton size="sm" variant="ghost">导出 JSON</GlassButton>
              <GlassDivider orientation="vertical" spacing="sm" />
              <GlassButton
                size="sm"
                variant="ghost"
                danger
                onClick={() => {
                  setEmailAlerts(true)
                  setReduceAnim(false)
                }}
              >
                恢复默认
              </GlassButton>
            </div>
            <GlassButton size="sm" variant="filled">保存设置</GlassButton>
          </div>
        </GlassCard>
      </DemoCase>
    </div>
  )
}
