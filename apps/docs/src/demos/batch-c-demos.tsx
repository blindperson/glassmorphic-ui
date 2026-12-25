'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassDatePicker,
  GlassFloatButton,
  GlassFloatButtonGroup,
  GlassImage,
  GlassNotification,
  GlassResult,
  GlassTag,
  GlassTimeline,
  useGlassToast,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

const SVG_CARD_AURORA = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d1b3d"/><stop offset="48%" stop-color="#274e8e"/><stop offset="100%" stop-color="#7c4f9b"/></linearGradient><radialGradient id="c1" cx="25%" cy="30%" r="40%"><stop offset="0%" stop-color="#8cf5e6" stop-opacity="0.85"/><stop offset="100%" stop-color="#8cf5e6" stop-opacity="0"/></radialGradient><radialGradient id="c2" cx="78%" cy="72%" r="42%"><stop offset="0%" stop-color="#ff9ec9" stop-opacity="0.75"/><stop offset="100%" stop-color="#ff9ec9" stop-opacity="0"/></radialGradient></defs><rect width="800" height="500" fill="url(#g)"/><rect width="800" height="500" fill="url(#c1)"/><rect width="800" height="500" fill="url(#c2)"/><rect x="110" y="90" width="580" height="320" rx="28" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.38)" stroke-width="2"/><text x="155" y="210" fill="#ffffff" font-family="system-ui,sans-serif" font-size="44" font-weight="800">Glassmorphic UI</text><text x="155" y="266" fill="rgba(235,243,255,0.84)" font-family="system-ui,sans-serif" font-size="22">Live Lightbox Preview · Zoom &amp; Rotate</text></svg>',
)}`

const SVG_CARD_SUNSET = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><defs><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#431c5d"/><stop offset="52%" stop-color="#c14878"/><stop offset="100%" stop-color="#f2a265"/></linearGradient></defs><rect width="800" height="500" fill="url(#s)"/><circle cx="620" cy="140" r="88" fill="rgba(255,235,140,0.55)"/><rect x="96" y="130" width="608" height="240" rx="24" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.42)" stroke-width="2"/><text x="140" y="245" fill="#ffffff" font-family="system-ui,sans-serif" font-size="38" font-weight="800">Sunset Glass Surface</text></svg>',
)}`

export function DatePickerDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [date, setDate] = useState<string | null>('2026-12-22')
  const [boundedDate, setBoundedDate] = useState<string | null>('2026-12-18')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础受控日期选择与一键清空（clearable）"
        description="零依赖内置玻璃日历，Portal 挂载自动同步明暗主题与视口翻转，支持「今天」快捷定位与清除。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassDatePicker } from "@glassmorphic-ui/react"

export function BasicDatePickerDemo() {
  const [date, setDate] = useState<string | null>("2026-12-22")

  return (
    <GlassDatePicker
      label="发布窗口日期"
      value={date}
      onChange={setDate}
      hint="点击触发器打开玻璃日历，按 Escape 关闭并恢复焦点"
    />
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 320 }}>
          <GlassDatePicker
            label="发布窗口日期"
            value={date}
            onChange={setDate}
            hint="点击触发器打开玻璃日历，按 Escape 关闭并恢复焦点"
          />
          <GlassTag tone="accent">已选日期：{date ?? '未选择'}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="日期范围限制（min / max）"
        description="通过 min / max 禁用区间外日期，防止用户选择无效日期窗口。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassDatePicker } from "@glassmorphic-ui/react"

export function BoundedDatePickerDemo() {
  const [value, setValue] = useState<string | null>("2026-12-18")

  return (
    <GlassDatePicker
      label="灰度上线日期（仅限 12 月 10–28 日）"
      value={value}
      onChange={setValue}
      min="2026-12-10"
      max="2026-12-28"
    />
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 320 }}>
          <GlassDatePicker
            label="灰度上线日期（仅限 12 月 10–28 日）"
            value={boundedDate}
            onChange={setBoundedDate}
            min="2026-12-10"
            max="2026-12-28"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（size）与隐藏清空（clearable={false}）"
        description="提供 sm / md / lg 三档高度，支持自定义 placeholder 与关闭清空按钮。"
        backdrop={backdrop}
        code={`import { GlassDatePicker } from "@glassmorphic-ui/react"

export function DatePickerSizesDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 320 }}>
      <GlassDatePicker label="小尺寸（sm）" size="sm" defaultValue="2026-12-01" />
      <GlassDatePicker label="中尺寸（md）" size="md" placeholder="请选择上线日期" />
      <GlassDatePicker label="大尺寸（lg · 不可清空）" size="lg" defaultValue="2026-12-31" clearable={false} />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 320 }}>
          <GlassDatePicker label="小尺寸（sm）" size="sm" defaultValue="2026-12-01" />
          <GlassDatePicker label="中尺寸（md）" size="md" placeholder="请选择上线日期" />
          <GlassDatePicker label="大尺寸（lg · 不可清空）" size="lg" defaultValue="2026-12-31" clearable={false} />
        </div>
      </DemoCase>

      <DemoCase
        title="校验错误态（error）与禁用态（disabled）"
        description="复用 GlassInput 的 error 与 aria-invalid 无障碍表单关联。"
        backdrop={backdrop}
        code={`import { GlassDatePicker } from "@glassmorphic-ui/react"

export function DatePickerStatesDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 320 }}>
      <GlassDatePicker label="截止日期" value={null} error="请选择有效的截止日期" />
      <GlassDatePicker label="已归档日期（禁用）" defaultValue="2026-11-15" disabled />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 320 }}>
          <GlassDatePicker label="截止日期" value={null} error="请选择有效的截止日期" />
          <GlassDatePicker label="已归档日期（禁用）" defaultValue="2026-11-15" disabled />
        </div>
      </DemoCase>

      <DemoCase
        title="日期范围选择（range）与快捷预设（presets）"
        description="开启 range 后两次点击即可选中起止区间并高亮日期带；presets 支持一键选择常用日期或统计周期。"
        backdrop={backdrop}
        code={`import { GlassDatePicker } from "@glassmorphic-ui/react"

export function RangePresetDatePickerDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 340 }}>
      <GlassDatePicker
        label="快捷单日预设"
        defaultValue="2026-12-25"
        presets={[
          { label: "圣诞节", value: "2026-12-25" },
          { label: "跨年夜", value: "2026-12-31" },
          { label: "元旦", value: "2027-01-01" },
        ]}
      />
      <GlassDatePicker
        label="报表统计区间（range）"
        range
        defaultRangeValue={["2026-12-10", "2026-12-20"]}
        presets={[
          { label: "本月中旬", value: ["2026-12-11", "2026-12-20"] },
          { label: "圣诞周", value: ["2026-12-21", "2026-12-27"] },
        ]}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 340 }}>
          <GlassDatePicker
            label="快捷单日预设"
            defaultValue="2026-12-25"
            presets={[
              { label: '圣诞节', value: '2026-12-25' },
              { label: '跨年夜', value: '2026-12-31' },
              { label: '元旦', value: '2027-01-01' },
            ]}
          />
          <GlassDatePicker
            label="报表统计区间（range）"
            range
            defaultRangeValue={['2026-12-10', '2026-12-20']}
            presets={[
              { label: '本月中旬', value: ['2026-12-11', '2026-12-20'] },
              { label: '圣诞周', value: ['2026-12-21', '2026-12-27'] },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function NotificationDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [floatingOpen, setFloatingOpen] = useState(false)
  const [placement, setPlacement] = useState<'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'>('bottom-right')
  const [controlledOpen, setControlledOpen] = useState(true)
  const toast = useGlassToast()

  return (
    <div className="demo-case-list">
      <DemoCase
        title="五种语义色调（neutral / info / success / warning / danger）"
        description="不同色调对应独立的图标、描边与读屏紧急度（danger 输出 assertive alert）。"
        backdrop={backdrop}
        code={`import { GlassNotification } from "@glassmorphic-ui/react"

export function NotificationTonesDemo() {
  return (
    <div style={{ display: "grid", gap: 10, maxWidth: 420 }}>
      <GlassNotification tone="neutral" title="常规备忘" description="设计评审将于 15:00 开始。" closable={false} />
      <GlassNotification tone="info" title="同步完成" description="已拉取最新 Token 配置。" closable={false} />
      <GlassNotification tone="success" title="构建通过" description="63 个静态页面预渲染成功。" closable={false} />
      <GlassNotification tone="warning" title="延迟偏高" description="eu-central-1 响应达到 114ms。" closable={false} />
      <GlassNotification tone="danger" title="部署失败" description="鉴权凭证已过期，请重新配置。" closable={false} />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassNotification tone="neutral" title="常规备忘" description="设计评审将于 15:00 开始。" closable={false} />
          <GlassNotification tone="info" title="同步完成" description="已拉取最新 Token 配置。" closable={false} />
          <GlassNotification tone="success" title="构建通过" description="63 个静态页面预渲染成功。" closable={false} />
          <GlassNotification tone="warning" title="延迟偏高" description="eu-central-1 响应达到 114ms。" closable={false} />
          <GlassNotification tone="danger" title="部署失败" description="鉴权凭证已过期，请重新配置。" closable={false} />
        </div>
      </DemoCase>

      <DemoCase
        title="时间戳（timestamp）、操作区（actions）与自定义图标"
        description="可在底部嵌入快捷处理按钮，并支持自定义 icon 或 icon={false} 隐藏图标。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassNotification } from "@glassmorphic-ui/react"

export function RichNotificationDemo() {
  return (
    <GlassNotification
      tone="success"
      icon="★"
      title="版本 v0.2.0 构建完成"
      timestamp="刚刚"
      description="静态文档站已完成 63 个页面预渲染，并自动通过视觉与布局巡检。"
      actions={
        <>
          <GlassButton size="sm" variant="filled">查看部署</GlassButton>
          <GlassButton size="sm" variant="ghost">忽略</GlassButton>
        </>
      }
    />
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 420 }}>
          <GlassNotification
            tone="success"
            icon="★"
            title="版本 v0.2.0 构建完成"
            timestamp="刚刚"
            description="静态文档站已完成 63 个页面预渲染，并自动通过视觉与布局巡检。"
            actions={
              <>
                <GlassButton size="sm" variant="filled" onClick={() => toast.show({ title: '正在打开部署日志', tone: 'info' })}>查看部署</GlassButton>
                <GlassButton size="sm" variant="ghost">忽略</GlassButton>
              </>
            }
          />
        </div>
      </DemoCase>

      <DemoCase
        title="受控显隐与关闭回调（open / onClose）"
        description="受控模式下点击关闭按钮触发 onClose，方便结合外部状态或重新唤起。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassNotification } from "@glassmorphic-ui/react"

export function ControlledNotificationDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      {!open && <GlassButton size="sm" onClick={() => setOpen(true)}>重新显示通知</GlassButton>}
      <GlassNotification
        open={open}
        onClose={() => setOpen(false)}
        tone="info"
        title="可受控关闭的通知"
        description="点击右上角 × 后可点击上方按钮重新唤起。"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          {!controlledOpen && (
            <div>
              <GlassButton size="sm" onClick={() => setControlledOpen(true)}>重新显示通知</GlassButton>
            </div>
          )}
          <GlassNotification
            open={controlledOpen}
            onClose={() => setControlledOpen(false)}
            tone="info"
            title="可受控关闭的通知"
            description="点击右上角 × 后可点击上方按钮重新唤起。"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="四角悬浮 Portal（floating / placement）与倒计时进度条（showProgress）"
        description="开启 floating + placement 在视口四角悬浮显示，搭配 duration + showProgress 呈现自动关闭进度条。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassNotification } from "@glassmorphic-ui/react"

export function FloatingNotificationDemo() {
  const [open, setOpen] = useState(false)
  const [placement, setPlacement] = useState<"top-right" | "top-left" | "bottom-right" | "bottom-left">("bottom-right")

  return (
    <>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map((pos) => (
          <GlassButton key={pos} size="sm" onClick={() => { setPlacement(pos); setOpen(true) }}>
            {pos}
          </GlassButton>
        ))}
      </div>
      <GlassNotification
        floating
        placement={placement}
        open={open}
        onClose={() => setOpen(false)}
        duration={5000}
        showProgress
        tone="info"
        title={\`悬浮通知 · \${placement}\`}
        timestamp="现在"
        description="5 秒后自动关闭，Portal 自动继承当前站点明暗主题。"
      />
    </>
  )
}`}
      >
        <div className="demo-row">
          {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const).map((pos) => (
            <GlassButton key={pos} size="sm" onClick={() => { setPlacement(pos); setFloatingOpen(true) }}>
              {pos}
            </GlassButton>
          ))}
          <GlassNotification
            floating
            placement={placement}
            open={floatingOpen}
            onClose={() => setFloatingOpen(false)}
            duration={5000}
            showProgress
            tone="info"
            title={`悬浮通知 · ${placement}`}
            timestamp="现在"
            description="5 秒后自动关闭，Portal 自动继承当前站点明暗主题。"
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function TimelineDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="五种节点色调（tone）与时间戳（time）"
        description="支持 neutral / accent / success / warning / danger 五种发光节点，并输出语义化 time 元素。"
        backdrop={backdrop}
        code={`import { GlassTimeline } from "@glassmorphic-ui/react"

export function TimelineTonesDemo() {
  return (
    <GlassTimeline
      items={[
        { key: "1", tone: "neutral", time: "09:00", title: "创建变更工单", description: "关联 M5 组件扩充计划" },
        { key: "2", tone: "accent", time: "10:30", title: "提交组件实现与单测", description: "新增 6 组组件与 69 条单元测试" },
        { key: "3", tone: "success", time: "11:15", title: "通过自动化视觉巡检", description: "桌面与移动端 0 溢出通过" },
        { key: "4", tone: "warning", time: "11:40", title: "待确认配色细节", description: "亮暗主题对比度复查" },
        { key: "5", tone: "danger", time: "11:55", title: "拦截一次不兼容提交", description: "已自动回滚并重新构建" },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 520 }}>
          <GlassTimeline
            items={[
              { key: '1', tone: 'neutral', time: '09:00', title: '创建变更工单', description: '关联 M5 组件扩充计划' },
              { key: '2', tone: 'accent', time: '10:30', title: '提交组件实现与单测', description: '新增 6 组组件与 69 条单元测试' },
              { key: '3', tone: 'success', time: '11:15', title: '通过自动化视觉巡检', description: '桌面与移动端 0 溢出通过' },
              { key: '4', tone: 'warning', time: '11:40', title: '待确认配色细节', description: '亮暗主题对比度复查' },
              { key: '5', tone: 'danger', time: '11:55', title: '拦截一次不兼容提交', description: '已自动回滚并重新构建' },
            ]}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="自定义图标节点（dot）与进行中状态（pending）"
        description="为关键里程碑传入自定义 dot 徽标，并在尾部附加 pending 进行中动画节点。"
        backdrop={backdrop}
        code={`import { GlassTimeline } from "@glassmorphic-ui/react"

export function CustomDotPendingDemo() {
  return (
    <GlassTimeline
      items={[
        { key: "a", dot: "✓", tone: "success", time: "14:02", title: "依赖安装完成", description: "pnpm --frozen-lockfile 校验通过" },
        { key: "b", dot: "◈", tone: "accent", time: "14:05", title: "静态站点导出完成", description: "输出 63 个预渲染页面至 out/" },
      ]}
      pending="正在推送至 GitHub Pages CDN…"
    />
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 520 }}>
          <GlassTimeline
            items={[
              { key: 'a', dot: '✓', tone: 'success', time: '14:02', title: '依赖安装完成', description: 'pnpm --frozen-lockfile 校验通过' },
              { key: 'b', dot: '◈', tone: 'accent', time: '14:05', title: '静态站点导出完成', description: '输出 63 个预渲染页面至 out/' },
            ]}
            pending="正在推送至 GitHub Pages CDN…"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="交替布局（mode='alternate'）"
        description="桌面端左右交替呈现时间轴里程碑，窄屏（<= 600px）自动回退为左对齐单列。"
        backdrop={backdrop}
        code={`import { GlassTimeline } from "@glassmorphic-ui/react"

export function AlternateTimelineDemo() {
  return (
    <GlassTimeline
      mode="alternate"
      items={[
        { key: "m1", tone: "success", time: "M1", title: "基础材质与交互", description: "5 档玻璃与核心基础组件落地" },
        { key: "m2", tone: "accent", time: "M3", title: "Next.js 文档站", description: "App Router SSR/SSG 与全组件 DemoCase" },
        { key: "m3", tone: "success", time: "M5", title: "59 公开 API", description: "补齐高频组件与自动化视觉巡检" },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassTimeline
            mode="alternate"
            items={[
              { key: 'm1', tone: 'success', time: 'M1', title: '基础材质与交互', description: '5 档玻璃与核心基础组件落地' },
              { key: 'm2', tone: 'accent', time: 'M3', title: 'Next.js 文档站', description: 'App Router SSR/SSG 与全组件 DemoCase' },
              { key: 'm3', tone: 'success', time: 'M5', title: '59 公开 API', description: '补齐高频组件与自动化视觉巡检' },
            ]}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="紧凑模式（compact）"
        description="缩小垂直间距，适合放在仪表盘侧栏或抽屉内展示近期日志。"
        backdrop={backdrop}
        code={`import { GlassTimeline } from "@glassmorphic-ui/react"

export function CompactTimelineDemo() {
  return (
    <GlassTimeline
      compact
      items={[
        { key: "c1", tone: "success", time: "刚刚", title: "配置热更新生效" },
        { key: "c2", tone: "accent", time: "5m 前", title: "Alice 更新了强调色 Token" },
        { key: "c3", tone: "neutral", time: "18m 前", title: "自动备份完成" },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 420 }}>
          <GlassTimeline
            compact
            items={[
              { key: 'c1', tone: 'success', time: '刚刚', title: '配置热更新生效' },
              { key: 'c2', tone: 'accent', time: '5m 前', title: 'Alice 更新了强调色 Token' },
              { key: 'c3', tone: 'neutral', time: '18m 前', title: '自动备份完成' },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function ResultDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()

  return (
    <div className="demo-case-list">
      <DemoCase
        title="操作成功（status='success'）与操作区（extra）"
        description="默认使用 thick 高可读衬底，适合表单提交完成或发布成功反馈。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassResult } from "@glassmorphic-ui/react"

export function SuccessResultDemo() {
  return (
    <GlassResult
      status="success"
      title="工作区配置已成功发布"
      subTitle="版本号 v0.2.0 · 全球 24 个边缘节点已同步最新玻璃材质 Token。"
      extra={
        <>
          <GlassButton variant="filled">返回控制台</GlassButton>
          <GlassButton variant="ghost">查看发布详情</GlassButton>
        </>
      }
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassResult
            status="success"
            title="工作区配置已成功发布"
            subTitle="版本号 v0.2.0 · 全球 24 个边缘节点已同步最新玻璃材质 Token。"
            extra={
              <>
                <GlassButton variant="filled" onClick={() => toast.show({ title: '已返回控制台', tone: 'info' })}>返回控制台</GlassButton>
                <GlassButton variant="ghost">查看发布详情</GlassButton>
              </>
            }
          />
        </div>
      </DemoCase>

      <DemoCase
        title="状态码结果页（404 / 403 / 500）"
        description="内置 404 / 403 / 500 胶囊徽章，快速构建异常路由与权限受限页面。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassResult } from "@glassmorphic-ui/react"

export function StatusCodeResultDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
      <GlassResult status="404" size="sm" title="页面未找到" subTitle="目标路径可能已迁移。" extra={<GlassButton size="sm" variant="filled">回到首页</GlassButton>} />
      <GlassResult status="403" size="sm" title="无访问权限" subTitle="请联系管理员开通权限。" extra={<GlassButton size="sm">申请权限</GlassButton>} />
      <GlassResult status="500" size="sm" title="服务异常" subTitle="上游节点响应超时。" extra={<GlassButton size="sm" danger variant="tinted">重试请求</GlassButton>} />
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14, width: '100%' }}>
          <GlassResult status="404" size="sm" title="页面未找到" subTitle="目标路径可能已迁移。" extra={<GlassButton size="sm" variant="filled">回到首页</GlassButton>} />
          <GlassResult status="403" size="sm" title="无访问权限" subTitle="请联系管理员开通权限。" extra={<GlassButton size="sm">申请权限</GlassButton>} />
          <GlassResult status="500" size="sm" title="服务异常" subTitle="上游节点响应超时。" extra={<GlassButton size="sm" danger variant="tinted">重试请求</GlassButton>} />
        </div>
      </DemoCase>

      <DemoCase
        title="错误详情区（children）与警告 / 信息态"
        description="通过 children 挂载补充排查清单或错误栈，适用于失败反馈引导。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassResult } from "@glassmorphic-ui/react"

export function ErrorDetailResultDemo() {
  return (
    <GlassResult
      status="error"
      size="sm"
      title="发布流水线校验未通过"
      subTitle="请先修复下方阻塞项后重新触发构建。"
      extra={<GlassButton size="sm" variant="filled">重新校验</GlassButton>}
    >
      <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.7 }}>
        <li>缺少环境变量 NEXT_PUBLIC_BASE_PATH</li>
        <li>视觉巡检发现 320px 视口存在横向溢出</li>
      </ul>
    </GlassResult>
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassResult
            status="error"
            size="sm"
            title="发布流水线校验未通过"
            subTitle="请先修复下方阻塞项后重新触发构建。"
            extra={<GlassButton size="sm" variant="filled">重新校验</GlassButton>}
          >
            <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, lineHeight: 1.7, color: 'var(--muted)' }}>
              <li>缺少环境变量 NEXT_PUBLIC_BASE_PATH</li>
              <li>视觉巡检发现 320px 视口存在横向溢出</li>
            </ul>
          </GlassResult>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义图标（icon）、无外框（variant='plain'）与大尺寸（size='lg'）"
        description="可替换默认图标、关闭图标（icon={false}）或使用 variant='plain' 融入现有页面布局。"
        backdrop={backdrop}
        code={`import { GlassResult } from "@glassmorphic-ui/react"

export function CustomResultDemo() {
  return (
    <GlassResult
      status="info"
      variant="plain"
      size="sm"
      icon="✦"
      title="欢迎来到 Glassmorphic Studio"
      subTitle="选择任意模板开始你的动态玻璃界面设计。"
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassResult
            status="info"
            variant="plain"
            size="sm"
            icon="✦"
            title="欢迎来到 Glassmorphic Studio"
            subTitle="选择任意模板开始你的动态玻璃界面设计。"
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function ImageDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="玻璃画框、图注（caption）与全屏灯箱预览（preview）"
        description="点击图片打开 Portal 灯箱，支持缩放（+/− 按钮或键盘）、90° 旋转、1:1 重置与 Escape 关闭。"
        backdrop={backdrop}
        code={`import { GlassImage } from "@glassmorphic-ui/react"

export function ImageLightboxDemo() {
  return (
    <GlassImage
      src="/brand/glassmorphic-ui-logo.svg"
      alt="Glassmorphic UI 动态材质海报"
      width={320}
      aspectRatio="16 / 10"
      caption="点击图片开启灯箱，支持放大缩小、旋转与键盘 Escape 关闭"
    />
  )
}`}
      >
        <GlassImage
          src={SVG_CARD_AURORA}
          alt="Glassmorphic UI 动态材质海报"
          width={320}
          aspectRatio="16 / 10"
          caption="点击图片开启灯箱，支持放大缩小、旋转与键盘 Escape 关闭"
        />
      </DemoCase>

      <DemoCase
        title="四档圆角（radius）与宽高比（aspectRatio）"
        description="支持 sm / md / lg / xl 四档圆角及任意 CSS aspectRatio。"
        backdrop={backdrop}
        code={`import { GlassImage } from "@glassmorphic-ui/react"

export function ImageRadiusDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
      <GlassImage src="/poster.png" alt="小圆角" width={150} aspectRatio="1 / 1" radius="sm" caption="radius='sm'" />
      <GlassImage src="/poster.png" alt="中圆角" width={150} aspectRatio="4 / 3" radius="md" caption="radius='md'" />
      <GlassImage src="/poster.png" alt="大圆角" width={150} aspectRatio="16 / 10" radius="xl" caption="radius='xl'" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 16, alignItems: 'flex-start' }}>
          <GlassImage src={SVG_CARD_SUNSET} alt="小圆角预览" width={150} aspectRatio="1 / 1" radius="sm" caption="radius='sm' · 1:1" />
          <GlassImage src={SVG_CARD_AURORA} alt="中圆角预览" width={170} aspectRatio="4 / 3" radius="md" caption="radius='md' · 4:3" />
          <GlassImage src={SVG_CARD_SUNSET} alt="超大圆角预览" width={190} aspectRatio="16 / 10" radius="xl" caption="radius='xl' · 16:10" />
        </div>
      </DemoCase>

      <DemoCase
        title="关闭灯箱（preview={false}）与高清预览地址（previewSrc）"
        description="缩略图使用轻量图，点击灯箱时通过 previewSrc 加载高清大图；或设 preview={false} 禁用预览。"
        backdrop={backdrop}
        code={`import { GlassImage } from "@glassmorphic-ui/react"

export function PreviewSrcDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <GlassImage src="/thumb.png" previewSrc="/full.png" alt="点击查看高清版本" width={200} aspectRatio="16 / 10" caption="点击加载高清 previewSrc" />
      <GlassImage src="/thumb.png" alt="纯展示不可放大" width={200} aspectRatio="16 / 10" preview={false} caption="preview={false}" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 16, alignItems: 'flex-start' }}>
          <GlassImage src={SVG_CARD_SUNSET} previewSrc={SVG_CARD_AURORA} alt="点击查看高清版本" width={200} aspectRatio="16 / 10" caption="点击灯箱切换高清图" />
          <GlassImage src={SVG_CARD_AURORA} alt="纯展示不可放大" width={200} aspectRatio="16 / 10" preview={false} caption="preview={false}" />
        </div>
      </DemoCase>

      <DemoCase
        title="加载失败默认回退与自定义 fallback"
        description="图片地址失效时自动展示高可读占位块，并可通过 fallback 自定义回退 UI。"
        backdrop={backdrop}
        code={`import { GlassImage } from "@glassmorphic-ui/react"

export function ImageFallbackDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <GlassImage src="https://invalid.example.invalid/404.png" alt="默认回退占位" width={210} preview={false} />
      <GlassImage
        src="https://invalid.example.invalid/404-custom.png"
        alt="自定义回退"
        width={210}
        preview={false}
        fallback={<span style={{ fontWeight: 700 }}>资源暂不可用 · 请稍后重试</span>}
      />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 16, alignItems: 'flex-start' }}>
          <GlassImage src="https://invalid.example.invalid/404.png" alt="默认回退占位" width={210} preview={false} />
          <GlassImage
            src="https://invalid.example.invalid/404-custom.png"
            alt="自定义回退"
            width={210}
            preview={false}
            fallback={<span style={{ fontWeight: 700 }}>资源暂不可用 · 请稍后重试</span>}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function FloatButtonDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [groupOpen, setGroupOpen] = useState(true)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="变体（tinted / filled）、形状（circle / square）与短标签（description）"
        description="48px 原生悬浮按钮，强制要求 label 可访问名称；可添加 description 展示短文案。"
        backdrop={backdrop}
        code={`import { GlassFloatButton } from "@glassmorphic-ui/react"

export function BasicFloatButtonDemo() {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      <GlassFloatButton icon="↑" label="返回顶部" variant="tinted" shape="circle" />
      <GlassFloatButton icon="✦" label="主操作" variant="filled" shape="circle" />
      <GlassFloatButton icon="?" label="帮助中心" description="帮助" shape="square" />
      <GlassFloatButton icon="⚙" label="已禁用" disabled />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 16 }}>
          <GlassFloatButton icon="↑" label="返回顶部" variant="tinted" shape="circle" onClick={() => toast.show({ title: '已触发返回顶部', tone: 'info' })} />
          <GlassFloatButton icon="✦" label="主操作" variant="filled" shape="circle" onClick={() => toast.show({ title: '已触发主操作', tone: 'success' })} />
          <GlassFloatButton icon="?" label="帮助中心" description="帮助" shape="square" onClick={() => toast.show({ title: '已打开帮助中心', tone: 'info' })} />
          <GlassFloatButton icon="⚙" label="已禁用" disabled />
        </div>
      </DemoCase>

      <DemoCase
        title="带右上角徽章（badge）"
        description="适合提示未读消息、待办数量或新版本提醒。"
        backdrop={backdrop}
        code={`import { GlassFloatButton } from "@glassmorphic-ui/react"

export function BadgeFloatButtonDemo() {
  return (
    <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
      <GlassFloatButton icon="🔔" label="3 条未读通知" badge={3} />
      <GlassFloatButton icon="💬" label="99+ 未读消息" variant="filled" badge="99+" shape="square" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 18 }}>
          <GlassFloatButton icon="🔔" label="3 条未读通知" badge={3} onClick={() => toast.show({ title: '有 3 条未读通知', tone: 'info' })} />
          <GlassFloatButton icon="💬" label="99+ 未读消息" variant="filled" badge="99+" shape="square" onClick={() => toast.show({ title: '已打开消息列表', tone: 'info' })} />
        </div>
      </DemoCase>

      <DemoCase
        title="可折叠工具组（trigger='click'）与展开方向（direction）"
        description="通过 GlassFloatButtonGroup 组合多个快捷入口，支持受控 open / onOpenChange 与四方向展开。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassFloatButton, GlassFloatButtonGroup } from "@glassmorphic-ui/react"

export function FloatButtonGroupDemo() {
  const [open, setOpen] = useState(true)

  return (
    <GlassFloatButtonGroup
      trigger="click"
      direction="right"
      label="快捷工具"
      open={open}
      onOpenChange={setOpen}
    >
      <GlassFloatButton icon="⌕" label="全局搜索" />
      <GlassFloatButton icon="◈" label="主题定制" />
      <GlassFloatButton icon="↑" label="返回顶部" />
    </GlassFloatButtonGroup>
  )
}`}
      >
        <div className="demo-row" style={{ minHeight: 64 }}>
          <GlassFloatButtonGroup
            trigger="click"
            direction="right"
            label="快捷工具"
            open={groupOpen}
            onOpenChange={setGroupOpen}
          >
            <GlassFloatButton icon="⌕" label="全局搜索" onClick={() => toast.show({ title: '快捷键 ⌘K 打开搜索', tone: 'info' })} />
            <GlassFloatButton icon="◈" label="主题定制" onClick={() => toast.show({ title: '可点击右上角主题定制', tone: 'info' })} />
            <GlassFloatButton icon="↑" label="返回顶部" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
          </GlassFloatButtonGroup>
        </div>
      </DemoCase>

      <DemoCase
        title="常驻工具条与视口固定用法（position='fixed'）"
        description="省略 trigger 时默认常驻展开；实际页面中传 position='fixed' + offset={{ right: 24, bottom: 24 }} 即可固定在屏幕右下角（本站右下角返回顶部即采用该组件）。"
        backdrop={backdrop}
        code={`import { GlassFloatButton, GlassFloatButtonGroup } from "@glassmorphic-ui/react"

export function FixedFloatButtonUsage() {
  return (
    <GlassFloatButtonGroup position="fixed" offset={{ right: 24, bottom: 24 }} direction="up" label="页面快捷操作">
      <GlassFloatButton icon="?" label="帮助文档" shape="square" />
      <GlassFloatButton icon="↑" label="返回顶部" shape="square" />
    </GlassFloatButtonGroup>
  )
}`}
      >
        <GlassFloatButtonGroup direction="left" label="常驻工具条">
          <GlassFloatButton icon="?" label="帮助文档" shape="square" onClick={() => toast.show({ title: '查看帮助文档', tone: 'info' })} />
          <GlassFloatButton icon="↑" label="返回顶部" shape="square" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
        </GlassFloatButtonGroup>
      </DemoCase>
    </div>
  )
}
