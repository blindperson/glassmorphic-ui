'use client'

import { GlassButton, GlassDivider, GlassSpace, GlassTag, GlassText } from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function SpaceDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="水平三档间距与自动换行"
        description="默认 horizontal + wrap，在窄容器或 320px 移动端下自动折行，不会产生横向溢出。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassSpace, GlassTag } from "@glassmorphic-ui/react"

export function HorizontalSpaceDemo() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassSpace size="sm">
        <GlassButton size="sm">按钮 A</GlassButton>
        <GlassButton size="sm">按钮 B</GlassButton>
        <GlassTag>Small (8px)</GlassTag>
      </GlassSpace>
      <GlassSpace size="md">
        <GlassButton>按钮 A</GlassButton>
        <GlassButton>按钮 B</GlassButton>
        <GlassTag tone="accent">Medium (12px)</GlassTag>
      </GlassSpace>
      <GlassSpace size="lg">
        <GlassButton size="lg">按钮 A</GlassButton>
        <GlassTag size="lg">Large (16px)</GlassTag>
      </GlassSpace>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSpace size="sm"><GlassButton size="sm">按钮 A</GlassButton><GlassButton size="sm">按钮 B</GlassButton><GlassTag>Small (8px)</GlassTag></GlassSpace>
          <GlassSpace size="md"><GlassButton>按钮 A</GlassButton><GlassButton>按钮 B</GlassButton><GlassTag tone="accent">Medium (12px)</GlassTag></GlassSpace>
          <GlassSpace size="lg"><GlassButton size="lg">按钮 A</GlassButton><GlassTag size="lg">Large (16px)</GlassTag></GlassSpace>
        </div>
      </DemoCase>

      <DemoCase
        title="垂直排列与对齐方式"
        description="direction='vertical' 默认 stretch，也可通过 align 控制交叉轴对齐。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassSpace, GlassText } from "@glassmorphic-ui/react"

export function VerticalSpaceDemo() {
  return (
    <GlassSpace direction="vertical" size="md" align="start">
      <GlassText variant="label" tone="accent">垂直间距容器</GlassText>
      <GlassText tone="muted">不添加多余 role 或 tabindex，子元素完全保留自身交互语义。</GlassText>
      <GlassButton size="sm" variant="filled">确认操作</GlassButton>
    </GlassSpace>
  )
}`}
      >
        <GlassSpace direction="vertical" size="md" align="start">
          <GlassText variant="label" tone="accent">垂直间距容器</GlassText>
          <GlassText tone="muted">不添加多余 role 或 tabindex，子元素完全保留自身交互语义。</GlassText>
          <GlassButton size="sm" variant="filled">确认操作</GlassButton>
        </GlassSpace>
      </DemoCase>
    </div>
  )
}

export function DividerDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="水平分隔线与标签位置"
        description="无标签时输出原生 <hr>；传入 label 时自动使用 role='separator' 并支持 start / center / end 三种标签位置。"
        backdrop={backdrop}
        code={`import { GlassDivider, GlassText } from "@glassmorphic-ui/react"

export function HorizontalDividerDemo() {
  return (
    <div>
      <GlassText>上方内容区块</GlassText>
      <GlassDivider />
      <GlassDivider label="居中标签" />
      <GlassDivider label="起始标签" labelPosition="start" spacing="lg" />
      <GlassDivider label="末尾标签" labelPosition="end" spacing="sm" />
    </div>
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassText>上方内容区块</GlassText>
          <GlassDivider />
          <GlassDivider label="居中标签" />
          <GlassDivider label="起始标签" labelPosition="start" spacing="lg" />
          <GlassDivider label="末尾标签" labelPosition="end" spacing="sm" />
        </div>
      </DemoCase>

      <DemoCase
        title="垂直行内分隔线"
        description="orientation='vertical' 自动声明 aria-orientation='vertical'，且类型层禁止传入 label。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDivider } from "@glassmorphic-ui/react"

export function VerticalDividerDemo() {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <GlassButton size="sm" variant="ghost">预览</GlassButton>
      <GlassDivider orientation="vertical" spacing="md" />
      <GlassButton size="sm" variant="ghost">编辑</GlassButton>
      <GlassDivider orientation="vertical" spacing="md" />
      <GlassButton size="sm" variant="ghost" danger>删除</GlassButton>
    </div>
  )
}`}
      >
        <div className="divider-inline-demo">
          <GlassButton size="sm" variant="ghost">预览</GlassButton>
          <GlassDivider orientation="vertical" spacing="md" />
          <GlassButton size="sm" variant="ghost">编辑</GlassButton>
          <GlassDivider orientation="vertical" spacing="md" />
          <GlassButton size="sm" variant="ghost" danger>删除</GlassButton>
        </div>
      </DemoCase>
    </div>
  )
}
