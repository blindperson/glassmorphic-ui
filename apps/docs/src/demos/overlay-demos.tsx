'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassInput,
  GlassModal,
  GlassSheet,
  GlassTag,
  GlassTooltip,
  GlassTour,
  useGlassToast,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function TooltipDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="四方位弹出与 Escape 关闭"
        description="悬停与键盘聚焦均显示提示，自动合并触发器 aria-describedby；按 Escape 可立即隐藏（满足 WCAG 1.4.13）。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassTooltip } from "@glassmorphic-ui/react"

export function TooltipPlacementDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <GlassTooltip content="上方提示，按 Escape 可关闭" placement="top">
        <GlassButton>上方</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="下方提示" placement="bottom">
        <GlassButton variant="ghost">下方</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="左侧提示" placement="left">
        <GlassButton variant="ghost">左侧</GlassButton>
      </GlassTooltip>
      <GlassTooltip content="右侧提示" placement="right">
        <GlassButton variant="ghost">右侧</GlassButton>
      </GlassTooltip>
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ padding: '20px 0' }}>
          <GlassTooltip content="上方提示，按 Escape 可立即关闭。" placement="top"><GlassButton>上方</GlassButton></GlassTooltip>
          <GlassTooltip content="下方提示" placement="bottom"><GlassButton variant="ghost">下方</GlassButton></GlassTooltip>
          <GlassTooltip content="左侧提示" placement="left"><GlassButton variant="ghost">左侧</GlassButton></GlassTooltip>
          <GlassTooltip content="右侧提示" placement="right"><GlassButton variant="ghost">右侧</GlassButton></GlassTooltip>
        </div>
      </DemoCase>
    </div>
  )
}

export function ModalDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [open, setOpen] = useState(false)
  const [sizeModal, setSizeModal] = useState<'sm' | 'md' | 'lg' | null>(null)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础模态对话框"
        description="Portal 挂载到 body 并同步主题与降低透明度状态，具备焦点陷阱、滚动锁定、Escape 与遮罩关闭后焦点恢复。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassModal } from "@glassmorphic-ui/react"

export function BasicModalDemo() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>打开 Modal</GlassButton>
      <GlassModal
        isOpen={open}
        onOpenChange={setOpen}
        title="确认发布更新"
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
            <GlassButton variant="filled" onClick={() => setOpen(false)}>确认发布</GlassButton>
          </>
        }
      >
        <p>高可读性厚玻璃阅读衬底确保正文在复杂背景上依然清晰。</p>
      </GlassModal>
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled" onClick={() => setOpen(true)}>打开 Modal</GlassButton>
          <GlassModal
            isOpen={open}
            onOpenChange={setOpen}
            title="确认发布更新"
            footer={
              <>
                <GlassButton variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
                <GlassButton variant="filled" onClick={() => { setOpen(false); toast.show({ title: '已确认发布', tone: 'success' }) }}>确认发布</GlassButton>
              </>
            }
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>高可读性厚玻璃阅读衬底确保正文在复杂背景上依然清晰。支持 Tab 焦点循环与 Escape 关闭。</p>
          </GlassModal>
        </div>
      </DemoCase>

      <DemoCase
        title="三档宽度尺寸（sm / md / lg）"
        description="按内容密度选择 sm (380px)、md (480px) 或 lg (680px) 宽度。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassModal } from "@glassmorphic-ui/react"

export function ModalSizeDemo() {
  const [size, setSize] = useState<"sm" | "md" | "lg" | null>(null)
  return (
    <>
      <GlassButton size="sm" onClick={() => setSize("sm")}>SM</GlassButton>
      <GlassButton size="sm" onClick={() => setSize("md")}>MD</GlassButton>
      <GlassButton size="sm" onClick={() => setSize("lg")}>LG</GlassButton>
      <GlassModal
        isOpen={Boolean(size)}
        onOpenChange={(next) => !next && setSize(null)}
        size={size ?? "md"}
        title={\`\${(size ?? "md").toUpperCase()} 尺寸对话框\`}
      >
        <p>适配不同表单或确认信息密度。</p>
      </GlassModal>
    </>
  )
}`}
      >
        <div className="demo-row">
          {(['sm', 'md', 'lg'] as const).map((sz) => (
            <GlassButton key={sz} size="sm" variant="ghost" onClick={() => setSizeModal(sz)}>
              打开 {sz.toUpperCase()} Modal
            </GlassButton>
          ))}
          <GlassModal
            isOpen={Boolean(sizeModal)}
            onOpenChange={(next) => { if (!next) setSizeModal(null) }}
            size={sizeModal ?? 'md'}
            title={`${(sizeModal ?? 'md').toUpperCase()} 尺寸对话框`}
            footer={<GlassButton variant="filled" onClick={() => setSizeModal(null)}>关闭</GlassButton>}
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>当前使用 <code>size=&quot;{sizeModal}&quot;</code>，可根据表单字段或预览内容灵活调整宽度。</p>
          </GlassModal>
        </div>
      </DemoCase>
    </div>
  )
}

export function SheetDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [side, setSide] = useState<'right' | 'left' | 'top' | 'bottom' | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [projectName, setProjectName] = useState('Glassmorphic UI')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="四方向弹出抽屉"
        description="支持 right / left / top / bottom 四个方向，Portal 同步主题并内置引用计数滚动锁定与焦点约束。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSheet } from "@glassmorphic-ui/react"

export function SheetSidesDemo() {
  const [side, setSide] = useState<"right" | "left" | "top" | "bottom" | null>(null)
  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <GlassButton onClick={() => setSide("right")}>右侧</GlassButton>
        <GlassButton variant="ghost" onClick={() => setSide("left")}>左侧</GlassButton>
        <GlassButton variant="ghost" onClick={() => setSide("top")}>顶部</GlassButton>
        <GlassButton variant="ghost" onClick={() => setSide("bottom")}>底部</GlassButton>
      </div>
      <GlassSheet
        isOpen={Boolean(side)}
        onOpenChange={(next) => !next && setSide(null)}
        side={side ?? "right"}
        title={\`\${side ?? "right"} 方向抽屉\`}
      >
        <p>用于不离开当前上下文的导航目录、详情或筛选配置。</p>
      </GlassSheet>
    </>
  )
}`}
      >
        <div className="demo-row">
          {([
            ['right', '右侧抽屉'],
            ['left', '左侧抽屉'],
            ['top', '顶部抽屉'],
            ['bottom', '底部抽屉'],
          ] as const).map(([dir, label]) => (
            <GlassButton key={dir} size="sm" variant={dir === 'right' ? 'filled' : 'ghost'} onClick={() => setSide(dir)}>
              {label}
            </GlassButton>
          ))}
          <GlassSheet
            isOpen={Boolean(side)}
            onOpenChange={(next) => { if (!next) setSide(null) }}
            side={side ?? 'right'}
            title={`${side ?? 'right'} 方向抽屉`}
            footer={<GlassButton variant="filled" onClick={() => setSide(null)}>完成</GlassButton>}
          >
            <p style={{ margin: 0, lineHeight: 1.65 }}>Sheet 用于不离开当前页面的补充导航、属性面板或移动端抽屉菜单。</p>
          </GlassSheet>
        </div>
      </DemoCase>

      <DemoCase
        title="抽屉内表单与页脚操作"
        description="配合 size='md' 与 footer 承载配置编辑表单，打开时自动聚焦首个可交互控件。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput, GlassSheet } from "@glassmorphic-ui/react"

export function SheetFormDemo() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("Glassmorphic UI")

  return (
    <>
      <GlassButton variant="filled" onClick={() => setOpen(true)}>编辑项目设置</GlassButton>
      <GlassSheet
        isOpen={open}
        onOpenChange={setOpen}
        title="项目设置"
        size="md"
        footer={
          <>
            <GlassButton variant="ghost" onClick={() => setOpen(false)}>取消</GlassButton>
            <GlassButton variant="filled" onClick={() => setOpen(false)}>保存</GlassButton>
          </>
        }
      >
        <GlassInput label="项目名称" value={name} onChange={(e) => setName(e.target.value)} />
      </GlassSheet>
    </>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton variant="filled" onClick={() => setFormOpen(true)}>编辑项目设置</GlassButton>
          <GlassTag tone="accent">当前名称：{projectName}</GlassTag>
          <GlassSheet
            isOpen={formOpen}
            onOpenChange={setFormOpen}
            title="项目设置"
            size="md"
            footer={
              <>
                <GlassButton variant="ghost" onClick={() => setFormOpen(false)}>取消</GlassButton>
                <GlassButton variant="filled" onClick={() => { setFormOpen(false); toast.show({ title: `已保存：${projectName}`, tone: 'success' }) }}>保存</GlassButton>
              </>
            }
          >
            <GlassInput label="项目名称" value={projectName} onChange={(event) => setProjectName(event.target.value)} hint="保存后立即同步到顶部预览标签。" />
          </GlassSheet>
        </div>
      </DemoCase>
    </div>
  )
}

export function TourDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)

  const steps = [
    { key: 'welcome', title: '欢迎使用 GlassTour', description: '分步引导卡片自动继承 GlassProvider 的亮暗主题与降低透明度设置。' },
    { key: 'start', title: '高亮第一个目标', description: '传入 target CSS 选择器后，目标元素会自动高亮并滚动入视口，卡片相对目标就近定位。', target: '#tour-step-start' },
    { key: 'action', title: '高亮第二个目标', description: '支持 Tab 焦点循环与 Escape 快捷键随时退出，退出后焦点回到原触发按钮。', target: '#tour-step-action' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="多目标高亮与相对定位引导"
        description="结合 current / onChange 控制步骤，自动同步主题 Token、Escape 关闭与焦点恢复。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTour, type GlassTourStep } from "@glassmorphic-ui/react"

const steps: GlassTourStep[] = [
  { key: "welcome", title: "欢迎使用 GlassTour", description: "自动继承主题与降低透明度状态。" },
  { key: "start", title: "高亮目标", description: "卡片会相对目标元素定位。", target: "#tour-step-start" },
  { key: "action", title: "完成引导", description: "按 Escape 或点击完成可退出并恢复焦点。", target: "#tour-step-action" },
]

export function BasicTourDemo() {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(0)

  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <GlassButton id="tour-step-start" variant="filled" onClick={() => { setCurrent(0); setOpen(true) }}>
        开始 Tour 引导
      </GlassButton>
      <GlassButton id="tour-step-action" variant="ghost">次要操作目标</GlassButton>
      <GlassTour
        open={open}
        steps={steps}
        current={current}
        onChange={setCurrent}
        onClose={() => setOpen(false)}
      />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassButton id="tour-step-start" variant="filled" onClick={() => { setCurrent(0); setOpen(true) }}>开始 Tour 引导</GlassButton>
          <GlassButton id="tour-step-action" variant="ghost">次要操作目标</GlassButton>
          <GlassTour open={open} steps={steps} current={current} onChange={setCurrent} onClose={() => setOpen(false)} />
        </div>
      </DemoCase>
    </div>
  )
}
