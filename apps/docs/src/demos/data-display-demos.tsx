'use client'

import { useState } from 'react'
import {
  GlassAvatar,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassEmpty,
  GlassInput,
  GlassList,
  GlassQRCode,
  GlassSkeleton,
  GlassSlider,
  GlassSwitch,
  GlassTable,
  GlassTag,
  GlassText,
  GlassWatermark,
  useGlassToast,
  type GlassBadgeTone,
  type GlassEmptySize,
  type GlassListItem,
  type GlassSkeletonAnimation,
  type GlassTableColumn,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function ListDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [bordered, setBordered] = useState(true)
  const [splitPlain, setSplitPlain] = useState(false)
  const [lastEvent, setLastEvent] = useState('尚未触发交互')
  const [activityFilter, setActivityFilter] = useState<'all' | 'release' | 'review'>('all')
  const [readKeys, setReadKeys] = useState<string[]>(['act-3'])

  const basicItems: GlassListItem[] = [
    {
      key: '1',
      title: 'Glassmorphic UI',
      description: '玻璃拟态 React 组件库，内置明暗主题、降低透明度降级与无障碍语义',
      avatar: <GlassAvatar name="GM" size="sm" shape="square" />,
    },
    {
      key: '2',
      title: 'Design Tokens',
      description: '统一管理语义颜色、圆角、模糊半径、边框高光与动效节奏变量',
      avatar: <GlassAvatar name="DT" size="sm" shape="square" />,
    },
    {
      key: '3',
      title: 'Accessibility Baseline',
      description: '原生语义标签、键盘导航模型、ARIA 角色与 44px 触控基线',
      avatar: <GlassAvatar name="A11Y" size="sm" shape="square" />,
    },
  ]

  const interactiveItems: GlassListItem[] = [
    {
      key: 'doc-1',
      title: '组件规范 v2.4',
      description: '更新了浮层定位翻转策略与对比度校验基线',
      avatar: <span style={{ fontSize: 18 }} aria-hidden="true">📐</span>,
      onClick: () => {
        setLastEvent('整行点击：打开「组件规范 v2.4」详情')
        toast.show({ title: '已触发整行 onClick：组件规范 v2.4', tone: 'info' })
      },
      actions: [
        <GlassButton
          key="preview"
          size="sm"
          variant="ghost"
          onClick={() => {
            setLastEvent('独立操作按钮：预览「组件规范 v2.4」（未触发整行点击）')
            toast.show({ title: '点击了右侧独立按钮：预览', tone: 'success' })
          }}
        >
          预览
        </GlassButton>,
        <GlassButton
          key="share"
          size="sm"
          variant="tinted"
          onClick={() => {
            setLastEvent('独立操作按钮：分享「组件规范 v2.4」链接')
            toast.show({ title: '已复制分享链接', tone: 'info' })
          }}
        >
          分享
        </GlassButton>,
      ],
    },
    {
      key: 'doc-2',
      title: '视觉回归测试报告',
      description: '覆盖桌面与 375px 移动端视口，light / dark 双主题全部通过',
      avatar: <span style={{ fontSize: 18 }} aria-hidden="true">🧪</span>,
      onClick: () => {
        setLastEvent('整行点击：打开「视觉回归测试报告」')
        toast.show({ title: '已触发整行 onClick：视觉回归测试报告', tone: 'info' })
      },
      actions: [
        <GlassButton
          key="download"
          size="sm"
          variant="ghost"
          onClick={() => {
            setLastEvent('独立操作按钮：下载测试报告归档')
            toast.show({ title: '开始下载测试报告', tone: 'success' })
          }}
        >
          下载
        </GlassButton>,
      ],
    },
    {
      key: 'doc-3',
      title: '纯只读条目（未绑定 onClick）',
      description: '无 onClick 时渲染为普通容器，仅支持右侧独立操作按钮',
      avatar: <span style={{ fontSize: 18 }} aria-hidden="true">📄</span>,
      actions: [
        <GlassButton
          key="archive"
          size="sm"
          variant="ghost"
          onClick={() => {
            setLastEvent('独立操作按钮：归档只读条目')
            toast.show({ title: '已归档条目', tone: 'warning' })
          }}
        >
          归档
        </GlassButton>,
      ],
    },
  ]

  const allActivities = [
    {
      key: 'act-1',
      type: 'release' as const,
      author: 'Alice Lin',
      title: '发布 @glassmorphic-ui/react v0.9.0',
      time: '5 分钟前',
      status: { label: '已上线', tone: 'success' as const },
      detail: '新增 14 个组件属性完整示例与键盘焦点管理增强。',
    },
    {
      key: 'act-2',
      type: 'review' as const,
      author: 'Bob Chen',
      title: '提交 PR #142：优化 GlassTable 服务端分页',
      time: '28 分钟前',
      status: { label: '待评审', tone: 'warning' as const },
      detail: '当 dataSource 仅为当前页切片且 total 更大时避免二次截断。',
    },
    {
      key: 'act-3',
      type: 'release' as const,
      author: 'Clara Wu',
      title: '同步 Design Tokens 明暗对比度规范',
      time: '2 小时前',
      status: { label: '已归档', tone: 'neutral' as const },
      detail: '调整 thick 材质背景填充至 23%，提升高饱和底图上的正文可读性。',
    },
  ]

  const filteredActivityItems: GlassListItem[] = allActivities
    .filter((entry) => activityFilter === 'all' || entry.type === activityFilter)
    .map((entry) => {
      const isRead = readKeys.includes(entry.key)
      return {
        key: entry.key,
        avatar: <GlassAvatar name={entry.author} size="sm" status={isRead ? 'offline' : 'online'} />,
        title: (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span>{entry.title}</span>
            <GlassTag size="sm" tone={entry.status.tone}>{entry.status.label}</GlassTag>
            {!isRead && <GlassBadge dot tone="accent" label="未读动态" />}
          </span>
        ),
        description: `${entry.author} · ${entry.time} — ${entry.detail}`,
        actions: [
          <GlassButton
            key="read"
            size="sm"
            variant="ghost"
            onClick={() => {
              setReadKeys((prev) => (prev.includes(entry.key) ? prev.filter((k) => k !== entry.key) : [...prev, entry.key]))
            }}
          >
            {isRead ? '标为未读' : '标为已读'}
          </GlassButton>,
        ],
      }
    })

  return (
    <div className="demo-case-list">
      <DemoCase
        title="带边框、头像与描述（bordered）"
        description="开启 bordered 后渲染独立玻璃外框；每条列表项支持 avatar、title 与 description 组合展示。"
        backdrop={backdrop}
        code={`import { GlassAvatar, GlassList, type GlassListItem } from "@glassmorphic-ui/react"

const items: GlassListItem[] = [
  {
    key: "1",
    title: "Glassmorphic UI",
    description: "玻璃拟态 React 组件库，内置明暗主题与无障碍语义",
    avatar: <GlassAvatar name="GM" size="sm" shape="square" />,
  },
  {
    key: "2",
    title: "Design Tokens",
    description: "统一管理语义颜色、圆角、模糊半径与高光变量",
    avatar: <GlassAvatar name="DT" size="sm" shape="square" />,
  },
  {
    key: "3",
    title: "Accessibility Baseline",
    description: "原生语义标签、键盘导航模型与 44px 触控基线",
    avatar: <GlassAvatar name="A11Y" size="sm" shape="square" />,
  },
]

export function BorderedListDemo() {
  return <GlassList items={items} bordered aria-label="核心模块列表" />
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch checked={bordered} onCheckedChange={setBordered} label="显示外边框（bordered）" />
          </div>
          <GlassList items={basicItems} bordered={bordered} aria-label="核心模块列表" />
        </div>
      </DemoCase>

      <DemoCase
        title="整行点击与独立操作区（onClick + actions）"
        description="可点击主体渲染为原生 button，与右侧 actions 容器呈兄弟关系，点击右侧按钮不会冒泡误触整行 onClick。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassList, type GlassListItem } from "@glassmorphic-ui/react"

const items: GlassListItem[] = [
  {
    key: "doc-1",
    title: "组件规范 v2.4",
    description: "更新了浮层定位翻转策略与对比度校验基线",
    avatar: <span aria-hidden="true">📐</span>,
    onClick: () => console.log("打开整行详情"),
    actions: [
      <GlassButton key="preview" size="sm" variant="ghost" onClick={() => console.log("仅触发预览")}>
        预览
      </GlassButton>,
      <GlassButton key="share" size="sm" variant="tinted" onClick={() => console.log("仅触发分享")}>
        分享
      </GlassButton>,
    ],
  },
]

export function InteractiveListDemo() {
  return <GlassList items={items} bordered />
}`}
      >
        <div className="demo-stack">
          <GlassList items={interactiveItems} bordered aria-label="文档与操作列表" />
          <GlassTag tone="accent">{lastEvent}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="无分隔线极简列表（split={false}）"
        description="设置 bordered={false} 与 split={false} 移除外框和行间分隔线，适合嵌入 GlassCard 或侧栏容器内展示轻量条目。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassList, type GlassListItem } from "@glassmorphic-ui/react"

const items: GlassListItem[] = [
  { key: "1", title: "快速开始", description: "安装组件包并引入全局样式" },
  { key: "2", title: "材质与 Token", description: "按背景复杂度选择 thin / regular / thick" },
  { key: "3", title: "主题切换", description: "通过 GlassProvider 同步明暗主题与降透明" },
]

export function PlainNoSplitListDemo() {
  return (
    <GlassCard>
      <GlassList items={items} bordered={false} split={false} />
    </GlassCard>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch checked={splitPlain} onCheckedChange={setSplitPlain} label="显示行分隔线（split）" />
          </div>
          <GlassCard>
            <GlassList
              items={[
                { key: '1', title: '快速开始', description: '安装组件包并引入独立样式入口' },
                { key: '2', title: '材质与 Token', description: '根据背景复杂度选择 thin / regular / thick / solid' },
                { key: '3', title: '主题与无障碍', description: '统一通过 GlassProvider 控制明暗主题与降低透明度' },
              ]}
              bordered={false}
              split={splitPlain}
            />
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="带状态徽标与筛选的实用动态列表"
        description="在 title 与 avatar 中自由组合 GlassAvatar、GlassTag 与 GlassBadge，打造真实团队动态流。"
        backdrop={backdrop}
        code={`import { GlassAvatar, GlassBadge, GlassButton, GlassList, GlassTag, type GlassListItem } from "@glassmorphic-ui/react"

const items: GlassListItem[] = [
  {
    key: "act-1",
    avatar: <GlassAvatar name="Alice Lin" size="sm" status="online" />,
    title: (
      <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <span>发布 @glassmorphic-ui/react v0.9.0</span>
        <GlassTag size="sm" tone="success">已上线</GlassTag>
        <GlassBadge dot tone="accent" label="未读动态" />
      </span>
    ),
    description: "Alice Lin · 5 分钟前 — 新增多组组件交互示例",
    actions: [<GlassButton key="read" size="sm" variant="ghost">标为已读</GlassButton>],
  },
]

export function ActivityFeedListDemo() {
  return <GlassList items={items} bordered />
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {([
              { id: 'all', label: '全部动态' },
              { id: 'release', label: '版本发布' },
              { id: 'review', label: '代码评审' },
            ] as const).map((tab) => (
              <GlassButton
                key={tab.id}
                size="sm"
                variant={activityFilter === tab.id ? 'filled' : 'ghost'}
                onClick={() => setActivityFilter(tab.id)}
              >
                {tab.label}
              </GlassButton>
            ))}
          </div>
          <GlassList items={filteredActivityItems} bordered aria-label="团队动态列表" />
        </div>
      </DemoCase>

      <DemoCase
        title="头尾插槽（header / footer）、栅格卡片模式（grid）与骨架加载/空态"
        description="支持 header / footer 包裹、grid 多列卡片布局以及 loading 骨架占位与空数据文案。"
        backdrop={backdrop}
        code={`import { GlassList, GlassTag } from "@glassmorphic-ui/react"

export function GridAndShellListDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassList
        bordered
        header="已启用材质预设"
        footer="共 2 项活跃配置"
        items={[
          { key: "1", title: "Aurora Dark", description: "深色极光高对比预设", actions: [<GlassTag key="a" size="sm" tone="success">默认</GlassTag>] },
          { key: "2", title: "Frost Light", description: "浅色高透清晰预设" },
        ]}
      />
      <GlassList
        grid={{ columns: 2, gap: 12 }}
        items={[
          { key: "g1", title: "栅格卡片 A", description: "桌面端双列自动排布" },
          { key: "g2", title: "栅格卡片 B", description: "窄屏自动折叠为单列" },
        ]}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 16 }}>
          <GlassList
            bordered
            header="已启用材质预设"
            footer="共 2 项活跃配置"
            items={[
              { key: '1', title: 'Aurora Dark', description: '深色极光高对比预设', actions: [<GlassTag key="a" size="sm" tone="success">默认</GlassTag>] },
              { key: '2', title: 'Frost Light', description: '浅色高透清晰预设' },
            ]}
          />
          <GlassList
            grid={{ columns: 2, gap: 12 }}
            items={[
              { key: 'g1', title: '栅格卡片 A', description: '桌面端双列自动排布' },
              { key: 'g2', title: '栅格卡片 B', description: '窄屏自动折叠为单列' },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function QRCodeDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [url, setUrl] = useState('https://glassmorphic-ui.example.com')
  const [comparePayload, setComparePayload] = useState('https://glassmorphic-ui.dev/docs')
  const [qrSize, setQrSize] = useState(160)
  const [quietZone, setQuietZone] = useState(4)
  const [paletteIndex, setPaletteIndex] = useState(0)

  const palettes = [
    { name: '经典高对比', bg: '#ffffff', fg: '#101a37' },
    { name: '深海极光', bg: '#0f172a', fg: '#67e8f9' },
    { name: '琥珀暖纸', bg: '#fffbeb', fg: '#78350f' },
    { name: '翡翠森林', bg: '#ecfdf5', fg: '#065f46' },
  ]
  const activePalette = palettes[paletteIndex]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="动态输入实时编码（value）"
        description="内置 ISO/IEC 18004 标准编码器（GF(256) Reed-Solomon 纠错），修改文本或切换预设即实时重算可扫描 SVG 矩阵。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassInput, GlassQRCode } from "@glassmorphic-ui/react"

export function LiveQRCodeDemo() {
  const [value, setValue] = useState("https://glassmorphic-ui.example.com")
  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
      <GlassQRCode value={value || " "} size={160} level="M" />
      <div style={{ flex: "1 1 240px", maxWidth: 360 }}>
        <GlassInput
          label="二维码内容"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="输入链接、Wi-Fi 配置或文本"
        />
      </div>
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 20, width: '100%', alignItems: 'flex-start' }}>
          <GlassQRCode value={url || ' '} size={160} level="M" />
          <div className="demo-stack" style={{ flex: '1 1 240px', maxWidth: 400 }}>
            <GlassInput
              label="二维码内容（value）"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              placeholder="输入任意链接或文本"
            />
            <div className="demo-row">
              <GlassButton size="sm" variant="ghost" onClick={() => setUrl('https://glassmorphic-ui.example.com')}>
                官网链接
              </GlassButton>
              <GlassButton size="sm" variant="ghost" onClick={() => setUrl('WIFI:T:WPA;S:GlassStudio;P:glass2026;;')}>
                Wi-Fi 配置
              </GlassButton>
              <GlassButton size="sm" variant="ghost" onClick={() => setUrl('mailto:design@glassmorphic-ui.dev')}>
                联系邮箱
              </GlassButton>
            </div>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="四档纠错级别矩阵对比（level: L / M / Q / H）"
        description="纠错级别越高，容错面积越大（7% → 15% → 25% → 30%），同时矩阵模块密度也会相应提高。"
        backdrop={backdrop}
        code={`import { GlassQRCode } from "@glassmorphic-ui/react"

const levels = [
  { level: "L", hint: "7% 容错" },
  { level: "M", hint: "15% 容错（默认）" },
  { level: "Q", hint: "25% 容错" },
  { level: "H", hint: "30% 容错" },
] as const

export function QRCodeLevelsDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      {levels.map((item) => (
        <div key={item.level} style={{ display: "grid", gap: 6, justifyItems: "center" }}>
          <GlassQRCode value="https://glassmorphic-ui.dev/docs" size={124} level={item.level} />
          <span>Level {item.level} · {item.hint}</span>
        </div>
      ))}
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton
              size="sm"
              variant={comparePayload.length < 40 ? 'filled' : 'ghost'}
              onClick={() => setComparePayload('https://glassmorphic-ui.dev/docs')}
            >
              短链接（低版本矩阵）
            </GlassButton>
            <GlassButton
              size="sm"
              variant={comparePayload.length >= 40 ? 'filled' : 'ghost'}
              onClick={() => setComparePayload('https://glassmorphic-ui.dev/components/qrcode?theme=dark&backdrop=vibrant&ref=docs')}
            >
              长链接（高密度矩阵）
            </GlassButton>
          </div>
          <div className="demo-row" style={{ gap: 18 }}>
            {([
              { lv: 'L', desc: '7% 容错' },
              { lv: 'M', desc: '15% 默认' },
              { lv: 'Q', desc: '25% 容错' },
              { lv: 'H', desc: '30% 最高' },
            ] as const).map(({ lv, desc }) => (
              <div key={lv} style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
                <GlassQRCode value={comparePayload} size={120} level={lv} />
                <GlassTag size="sm" tone={lv === 'M' ? 'accent' : 'neutral'}>
                  {lv} · {desc}
                </GlassTag>
              </div>
            ))}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义尺寸与静区留白（size & quietZone）"
        description="size 控制输出像素尺寸，quietZone 设置四周静区模块数（标准建议不少于 4 个模块以保证扫码器快速定位）。"
        backdrop={backdrop}
        code={`import { GlassQRCode } from "@glassmorphic-ui/react"

export function QRCodeSizeQuietZoneDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassQRCode value="https://glassmorphic-ui.dev" size={120} quietZone={1} />
      <GlassQRCode value="https://glassmorphic-ui.dev" size={160} quietZone={4} />
      <GlassQRCode value="https://glassmorphic-ui.dev" size={184} quietZone={6} />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 24, width: '100%', alignItems: 'center' }}>
          <GlassQRCode value="https://glassmorphic-ui.dev/components/qrcode" size={qrSize} quietZone={quietZone} />
          <div className="demo-stack" style={{ flex: '1 1 240px', maxWidth: 340 }}>
            <GlassSlider
              label="尺寸 size（px）"
              min={96}
              max={220}
              step={4}
              value={qrSize}
              onValueChange={setQrSize}
              formatValue={(v) => `${v}px`}
            />
            <GlassSlider
              label="静区 quietZone（模块数）"
              min={0}
              max={8}
              step={1}
              value={quietZone}
              onValueChange={setQuietZone}
              formatValue={(v) => `${v} 模块`}
            />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义品牌配色（fgColor / bgColor）"
        description="通过 fgColor 与 bgColor 匹配品牌色板；建议保持前景色与背景色具备足够明度反差。"
        backdrop={backdrop}
        code={`import { GlassQRCode } from "@glassmorphic-ui/react"

export function BrandQRCodeDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <GlassQRCode value="https://glassmorphic-ui.dev" size={132} bgColor="#ffffff" fgColor="#101a37" />
      <GlassQRCode value="https://glassmorphic-ui.dev" size={132} level="H" bgColor="#0f172a" fgColor="#67e8f9" />
      <GlassQRCode value="https://glassmorphic-ui.dev" size={132} bgColor="#ecfdf5" fgColor="#065f46" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {palettes.map((palette, index) => (
              <GlassButton
                key={palette.name}
                size="sm"
                variant={paletteIndex === index ? 'filled' : 'ghost'}
                onClick={() => setPaletteIndex(index)}
              >
                {palette.name}
              </GlassButton>
            ))}
          </div>
          <div className="demo-row" style={{ gap: 18 }}>
            <GlassQRCode
              value="https://glassmorphic-ui.dev"
              size={144}
              level="H"
              bgColor={activePalette.bg}
              fgColor={activePalette.fg}
            />
            <div className="demo-stack" style={{ flex: '1 1 200px', gap: 8 }}>
              <GlassTag tone="accent">当前方案：{activePalette.name}</GlassTag>
              <GlassText variant="caption" tone="muted">
                bgColor: {activePalette.bg} · fgColor: {activePalette.fg}
              </GlassText>
              <GlassText variant="caption" tone="muted">
                SVG 节点内置 shapeRendering="crispEdges" 与 role="img"，在高分屏和读屏器下均表现清晰。
              </GlassText>
            </div>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="中心品牌 Logo 与状态遮罩（expired / loading / scanned）"
        description="支持叠加中心 Logo（自动绘制安全留白底框），以及过期点击刷新、加载中与已扫描三种业务状态遮罩。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassQRCode } from "@glassmorphic-ui/react"

export function QRCodeStatusLogoDemo() {
  const [status, setStatus] = useState<"active" | "expired" | "loading" | "scanned">("expired")

  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
      <GlassQRCode
        value="https://blindperson.github.io/glassmorphic-ui/"
        level="H"
        logo="/brand/glassmorphic-ui-logo.svg"
      />
      <GlassQRCode
        value="https://blindperson.github.io/glassmorphic-ui/"
        status={status}
        onRefresh={() => setStatus("active")}
      />
      <GlassQRCode value="https://blindperson.github.io/glassmorphic-ui/" status="scanned" size={140} />
    </div>
  )
}`}
      >
        <QRCodeStatusPreview />
      </DemoCase>
    </div>
  )
}

function QRCodeStatusPreview() {
  const [status, setStatus] = useState<'active' | 'expired' | 'loading' | 'scanned'>('expired')
  const brandDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#162954"/><text x="32" y="42" text-anchor="middle" fill="#81e3df" font-family="system-ui,sans-serif" font-size="30" font-weight="900">G</text></svg>',
  )}`
  return (
    <div className="demo-row" style={{ gap: 18 }}>
      <GlassQRCode value="https://blindperson.github.io/glassmorphic-ui/" level="H" logo={brandDataUri} size={150} />
      <GlassQRCode value="https://blindperson.github.io/glassmorphic-ui/" status={status} onRefresh={() => setStatus('active')} size={150} />
      <GlassQRCode value="https://blindperson.github.io/glassmorphic-ui/" status="scanned" size={150} />
    </div>
  )
}

export function WatermarkDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [watermarkText, setWatermarkText] = useState('Glassmorphic UI · 内部预览')
  const [rotate, setRotate] = useState(-22)
  const [gapX, setGapX] = useState(96)
  const [gapY, setGapY] = useState(72)
  const [fontSize, setFontSize] = useState(14)
  const [offsetX, setOffsetX] = useState(24)
  const [offsetY, setOffsetY] = useState(16)
  const [tint, setTint] = useState<'auto' | 'accent' | 'danger'>('auto')

  const resolvedFontColor = tint === 'accent'
    ? 'rgba(59, 130, 246, 0.22)'
    : tint === 'danger'
      ? 'rgba(239, 68, 68, 0.20)'
      : undefined

  return (
    <div className="demo-case-list">
      <DemoCase
        title="明暗主题自适应默认水印（content）"
        description="不传 font.color 时自动读取 GlassProvider 的明暗主题并切换墨色，在 HiDPI 屏下按 devicePixelRatio 清晰绘制。"
        backdrop={backdrop}
        code={`import { GlassText, GlassWatermark } from "@glassmorphic-ui/react"

export function AutoThemeWatermarkDemo() {
  return (
    <GlassWatermark content="Glassmorphic UI · 内部预览">
      <div style={{ padding: 48, textAlign: "center" }}>
        <GlassText>切换页面顶部明暗主题，观察水印自动适配对比度。</GlassText>
      </div>
    </GlassWatermark>
  )
}`}
      >
        <div className="demo-stack">
          <div style={{ maxWidth: 360 }}>
            <GlassInput
              label="水印文案（content）"
              size="sm"
              value={watermarkText}
              onChange={(event) => setWatermarkText(event.target.value)}
              placeholder="输入自定义水印文案"
            />
          </div>
          <GlassWatermark content={watermarkText || 'Glassmorphic UI'}>
            <GlassCard variant="regular" style={{ padding: 40, textAlign: 'center' }}>
              <GlassText>切换页面顶部的明暗主题按钮，观察水印墨色自动适配当前主题。</GlassText>
            </GlassCard>
          </GlassWatermark>
        </div>
      </DemoCase>

      <DemoCase
        title="实时调节旋转角与平铺间距（rotate & gap）"
        description="通过 rotate 控制倾斜角度，gap={[x, y]} 控制水平与垂直方向重复密度。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassText, GlassWatermark } from "@glassmorphic-ui/react"

export function RotateGapWatermarkDemo() {
  return (
    <GlassWatermark content="Confidential" rotate={-30} gap={[80, 64]}>
      <GlassCard style={{ padding: 44, textAlign: "center" }}>
        <GlassText>精细调节倾斜角度与铺排间距，平衡防截屏辨识度与正文可读性。</GlassText>
      </GlassCard>
    </GlassWatermark>
  )
}`}
      >
        <div className="demo-stack">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            <GlassSlider
              label="旋转角度 rotate"
              min={-60}
              max={60}
              value={rotate}
              onValueChange={setRotate}
              formatValue={(v) => `${v}°`}
            />
            <GlassSlider
              label="水平间距 gap[0]"
              min={40}
              max={180}
              step={4}
              value={gapX}
              onValueChange={setGapX}
              formatValue={(v) => `${v}px`}
            />
            <GlassSlider
              label="垂直间距 gap[1]"
              min={40}
              max={160}
              step={4}
              value={gapY}
              onValueChange={setGapY}
              formatValue={(v) => `${v}px`}
            />
          </div>
          <GlassWatermark content="Confidential · 严禁外传" rotate={rotate} gap={[gapX, gapY]}>
            <GlassCard style={{ padding: 44, textAlign: 'center' }}>
              <GlassText>
                当前参数：rotate={rotate}°，gap=[{gapX}, {gapY}]
              </GlassText>
            </GlassCard>
          </GlassWatermark>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义字体、颜色、偏移量与层级（font / offset / zIndex）"
        description="font 支持 fontSize、color、fontFamily；offset={[x, y]} 控制平铺起始偏移；zIndex 控制遮罩叠放层级。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassText, GlassWatermark } from "@glassmorphic-ui/react"

export function CustomFontOffsetWatermarkDemo() {
  return (
    <GlassWatermark
      content="AUDIT · 2026-12"
      font={{ fontSize: 15, color: "rgba(59, 130, 246, 0.22)", fontFamily: "ui-monospace, monospace" }}
      offset={[32, 20]}
      zIndex={12}
    >
      <GlassCard style={{ padding: 40, textAlign: "center" }}>
        <GlassText>自定义等宽字体、半透明蓝色墨迹与起始偏移位置。</GlassText>
      </GlassCard>
    </GlassWatermark>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {([
              { id: 'auto', label: '自动墨色' },
              { id: 'accent', label: '品牌蓝墨' },
              { id: 'danger', label: '警示红墨' },
            ] as const).map((item) => (
              <GlassButton
                key={item.id}
                size="sm"
                variant={tint === item.id ? 'filled' : 'ghost'}
                onClick={() => setTint(item.id)}
              >
                {item.label}
              </GlassButton>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
            <GlassSlider
              label="字号 font.fontSize"
              min={11}
              max={22}
              value={fontSize}
              onValueChange={setFontSize}
              formatValue={(v) => `${v}px`}
            />
            <GlassSlider
              label="水平偏移 offset[0]"
              min={0}
              max={100}
              step={4}
              value={offsetX}
              onValueChange={setOffsetX}
              formatValue={(v) => `${v}px`}
            />
            <GlassSlider
              label="垂直偏移 offset[1]"
              min={0}
              max={100}
              step={4}
              value={offsetY}
              onValueChange={setOffsetY}
              formatValue={(v) => `${v}px`}
            />
          </div>
          <GlassWatermark
            content="AUDIT · 2026-12"
            font={{ fontSize, color: resolvedFontColor, fontFamily: 'ui-monospace, SFMono-Regular, monospace' }}
            offset={[offsetX, offsetY]}
            zIndex={12}
          >
            <GlassCard style={{ padding: 40, textAlign: 'center' }}>
              <GlassText>
                fontSize={fontSize}px · offset=[{offsetX}, {offsetY}] · zIndex=12
              </GlassText>
            </GlassCard>
          </GlassWatermark>
        </div>
      </DemoCase>

      <DemoCase
        title="敏感报表卡片防截屏组合实战"
        description="水印浮层默认设置 pointer-events: none 与 aria-hidden='true'，包裹完整业务卡片后仍可正常点击按钮与选中文本。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassCard, GlassTag, GlassText, GlassWatermark } from "@glassmorphic-ui/react"

export function ConfidentialReportWatermarkDemo() {
  return (
    <GlassWatermark content="Alice Lin · ID 8842 · 内部机密" rotate={-20} gap={[90, 68]}>
      <GlassCard variant="thick" style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <GlassText variant="heading">Q4 研发效能与成本总览</GlassText>
          <GlassTag tone="warning" size="sm">内部机密</GlassTag>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 12 }}>
          <div><GlassText variant="caption" tone="muted">活跃组件</GlassText><GlassText variant="title">46</GlassText></div>
          <div><GlassText variant="caption" tone="muted">无障碍通过率</GlassText><GlassText variant="title">99.4%</GlassText></div>
          <div><GlassText variant="caption" tone="muted">平均渲染耗时</GlassText><GlassText variant="title">4.2ms</GlassText></div>
        </div>
        <div>
          <GlassButton size="sm" variant="filled">导出脱敏摘要</GlassButton>
        </div>
      </GlassCard>
    </GlassWatermark>
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassWatermark content="Alice Lin · ID 8842 · 内部机密" rotate={-20} gap={[90, 68]} font={{ fontSize: 13 }}>
            <GlassCard variant="thick" style={{ display: 'grid', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <GlassText variant="heading">Q4 研发效能与成本总览</GlassText>
                <GlassTag tone="warning" size="sm">内部机密</GlassTag>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12 }}>
                <div>
                  <GlassText variant="caption" tone="muted">覆盖组件数</GlassText>
                  <GlassText variant="title">46</GlassText>
                </div>
                <div>
                  <GlassText variant="caption" tone="muted">无障碍通过率</GlassText>
                  <GlassText variant="title">99.4%</GlassText>
                </div>
                <div>
                  <GlassText variant="caption" tone="muted">平均渲染耗时</GlassText>
                  <GlassText variant="title">4.2ms</GlassText>
                </div>
              </div>
              <div className="demo-row">
                <GlassButton
                  size="sm"
                  variant="filled"
                  onClick={() => toast.show({ title: '水印不阻断点击，已触发脱敏摘要导出', tone: 'success' })}
                >
                  导出脱敏摘要
                </GlassButton>
                <GlassButton
                  size="sm"
                  variant="ghost"
                  onClick={() => toast.show({ title: '已记录审计查看日志', tone: 'info' })}
                >
                  查看访问日志
                </GlassButton>
              </div>
            </GlassCard>
          </GlassWatermark>
        </div>
      </DemoCase>

      <DemoCase
        title="多行数组水印（content: string[]）与透明度控制（opacity）"
        description="传入字符串数组即可绘制双行或多行对齐水印（如品牌名 + 审计编号），支持独立调节 opacity 与 fontWeight。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassWatermark } from "@glassmorphic-ui/react"

export function MultiLineWatermarkDemo() {
  return (
    <GlassWatermark
      content={["Glassmorphic UI", "INTERNAL · 2026-12"]}
      font={{ fontSize: 13, fontWeight: 700 }}
      opacity={0.9}
      gap={[80, 72]}
    >
      <GlassCard variant="thick" style={{ minHeight: 160 }}>
        <strong>多行防泄密水印示例</strong>
        <p style={{ margin: "8px 0 0", opacity: 0.78 }}>
          适合同时标注系统名称、访问者账号与日期戳的内部报表容器。
        </p>
      </GlassCard>
    </GlassWatermark>
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassWatermark
            content={['Glassmorphic UI', 'INTERNAL · 2026-12']}
            font={{ fontSize: 13, fontWeight: 700 }}
            opacity={0.9}
            gap={[80, 72]}
          >
            <GlassCard variant="thick" style={{ minHeight: 160 }}>
              <strong>多行防泄密水印示例</strong>
              <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: 13 }}>
                适合同时标注系统名称、访问者账号与日期戳的内部报表容器。
              </p>
            </GlassCard>
          </GlassWatermark>
        </div>
      </DemoCase>
    </div>
  )
}

export function BadgeDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [count, setCount] = useState(105)
  const [maxCap, setMaxCap] = useState(99)
  const [showZero, setShowZero] = useState(false)
  const [hasNewAlert, setHasNewAlert] = useState(true)
  const [inboxUnread, setInboxUnread] = useState(5)

  const tones: Array<{ tone: GlassBadgeTone; label: string; value: number | string }> = [
    { tone: 'neutral', label: 'neutral', value: 12 },
    { tone: 'accent', label: 'accent', value: 'NEW' },
    { tone: 'success', label: 'success', value: 'OK' },
    { tone: 'warning', label: 'warning', value: 3 },
    { tone: 'danger', label: 'danger', value: 9 },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="五种语义色调（tone）独立徽标"
        description="支持 neutral、accent、success、warning、danger 五种语义色调，content 既可传入数字也可传入短文案。"
        backdrop={backdrop}
        code={`import { GlassBadge } from "@glassmorphic-ui/react"

export function BadgeTonesDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <GlassBadge content={12} tone="neutral" />
      <GlassBadge content="NEW" tone="accent" />
      <GlassBadge content="OK" tone="success" />
      <GlassBadge content={3} tone="warning" />
      <GlassBadge content={9} tone="danger" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 16 }}>
          {tones.map((item) => (
            <div key={item.tone} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <GlassBadge content={item.value} tone={item.tone} />
              <GlassText variant="caption" tone="muted">{item.label}</GlassText>
            </div>
          ))}
        </div>
      </DemoCase>

      <DemoCase
        title="数值上限封顶与零值显示控制（max & showZero）"
        description="超出 max 时自动展示为 max+（如 99+）；content 为 0 时默认隐藏，开启 showZero 可显式保留 0。"
        backdrop={backdrop}
        code={`import { GlassBadge } from "@glassmorphic-ui/react"

export function BadgeMaxZeroDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassBadge content={128} max={99} tone="danger" />
      <GlassBadge content={128} max={9} tone="warning" />
      <GlassBadge content={0} showZero tone="neutral" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row" style={{ gap: 16 }}>
            <GlassBadge content={count} max={maxCap} showZero={showZero} tone="danger">
              <GlassButton variant="tinted" onClick={() => setCount((c) => c + 1)}>
                消息中心（当前值：{count}）
              </GlassButton>
            </GlassBadge>
            <GlassBadge content={count} max={maxCap} showZero={showZero} tone="accent" />
          </div>
          <div className="demo-row">
            <GlassButton size="sm" variant="ghost" onClick={() => setCount(0)}>设为 0</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setCount((c) => Math.max(0, c - 10))}>-10</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setCount((c) => c + 50)}>+50</GlassButton>
            {([9, 99, 999] as const).map((cap) => (
              <GlassButton
                key={cap}
                size="sm"
                variant={maxCap === cap ? 'filled' : 'ghost'}
                onClick={() => setMaxCap(cap)}
              >
                max={cap}
              </GlassButton>
            ))}
            <GlassSwitch checked={showZero} onCheckedChange={setShowZero} label="showZero" />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="红点状态模式与读屏标签（dot & label）"
        description="dot 模式不展示具体数值，仅提示存在状态变更；传入 label 后视觉红点置为 aria-hidden 并生成读屏专用描述。"
        backdrop={backdrop}
        code={`import { GlassBadge, GlassButton } from "@glassmorphic-ui/react"

export function DotBadgeDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassBadge dot tone="success" label="服务运行正常" />
      <GlassBadge dot tone="warning" label="同步延迟告警" />
      <GlassBadge dot tone="danger" label="有未处理异常">
        <GlassButton size="sm">系统告警</GlassButton>
      </GlassBadge>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row" style={{ gap: 20 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <GlassBadge dot tone="success" label="服务运行正常" />
              <GlassText variant="caption">在线服务</GlassText>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <GlassBadge dot tone="warning" label="同步延迟告警" />
              <GlassText variant="caption">同步中</GlassText>
            </span>
            <GlassBadge dot={hasNewAlert} tone="danger" label={hasNewAlert ? '有新的未读通知' : undefined}>
              <GlassButton size="sm" onClick={() => setHasNewAlert((v) => !v)}>
                {hasNewAlert ? '清除通知红点' : '模拟新通知'}
              </GlassButton>
            </GlassBadge>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸与依附按钮 / 头像组合（size: sm / md / lg）"
        description="徽标覆盖层设置 pointer-events: none，依附到按钮或头像右上角时不会阻断点击与键盘聚焦。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassAvatar, GlassBadge, GlassButton } from "@glassmorphic-ui/react"

export function BadgeSizesAttachedDemo() {
  const [unread, setUnread] = useState(5)
  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
      <GlassBadge content={unread} size="sm" tone="danger" label={\`\${unread} 封未读邮件\`}>
        <GlassButton size="sm" onClick={() => setUnread((n) => (n > 0 ? n - 1 : 5))}>
          收件箱（点击已读）
        </GlassButton>
      </GlassBadge>
      <GlassBadge content={12} size="md" tone="accent" label="12 条私信">
        <GlassAvatar name="Alice Lin" shape="square" />
      </GlassBadge>
      <GlassBadge content={88} size="lg" tone="success" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 20 }}>
          <GlassBadge content={inboxUnread} size="sm" tone="danger" label={`${inboxUnread} 封未读邮件`}>
            <GlassButton size="sm" onClick={() => setInboxUnread((n) => (n > 0 ? n - 1 : 5))}>
              收件箱（点击已读）
            </GlassButton>
          </GlassBadge>
          <GlassBadge content={12} size="md" tone="accent" label="12 条未读私信">
            <GlassAvatar name="Alice Lin" shape="square" />
          </GlassBadge>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <GlassBadge content={4} size="sm" tone="accent" />
            <GlassBadge content={16} size="md" tone="success" />
            <GlassBadge content={88} size="lg" tone="danger" />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="行内状态点与呼吸脉冲（status / text / pulse / offset）"
        description="对标 Ant Design Badge：支持行内状态点 + 文字（processing 自带呼吸光环），以及依附控件时的 offset 偏移微调。"
        backdrop={backdrop}
        code={`import { GlassBadge, GlassButton } from "@glassmorphic-ui/react"

export function StatusBadgeDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
        <GlassBadge status="processing" text="构建运行中" />
        <GlassBadge status="success" text="已就绪" />
        <GlassBadge status="warning" text="延迟波动" />
        <GlassBadge status="error" text="节点离线" />
        <GlassBadge status="default" text="已归档" />
      </div>
      <GlassBadge dot pulse tone="success" offset={[2, 4]} label="实时在线">
        <GlassButton size="sm">监控面板</GlassButton>
      </GlassBadge>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ gap: 14 }}>
          <div className="demo-row" style={{ gap: 18 }}>
            <GlassBadge status="processing" text="构建运行中" />
            <GlassBadge status="success" text="已就绪" />
            <GlassBadge status="warning" text="延迟波动" />
            <GlassBadge status="error" text="节点离线" />
            <GlassBadge status="default" text="已归档" />
          </div>
          <div>
            <GlassBadge dot pulse tone="success" offset={[2, 4]} label="实时在线">
              <GlassButton size="sm">监控面板</GlassButton>
            </GlassBadge>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function EmptyDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [retrying, setRetrying] = useState(false)
  const [recovered, setRecovered] = useState(false)
  const [emptySize, setEmptySize] = useState<GlassEmptySize>('md')

  const handleRetry = () => {
    setRetrying(true)
    window.setTimeout(() => {
      setRetrying(false)
      setRecovered(true)
      toast.show({ title: '重新加载成功，已恢复数据', tone: 'success' })
    }, 800)
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="两种表面变体对比（variant: plain vs contained）"
        description="嵌入已有玻璃卡片或表格内部时推荐 plain；作为独立页面占位区域时使用 contained 带边框表面容器。"
        backdrop={backdrop}
        code={`import { GlassEmpty } from "@glassmorphic-ui/react"

export function EmptyVariantsDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassEmpty
        variant="plain"
        title="暂无收藏组件"
        description="点击任意组件右上角星标即可加入收藏。"
      />
      <GlassEmpty
        variant="contained"
        title="没有匹配结果"
        description="尝试调整筛选条件、清除搜索关键词，或稍后重新加载。"
      />
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, width: '100%' }}>
          <GlassEmpty
            variant="plain"
            title="暂无收藏组件（plain）"
            description="适合直接嵌入已有玻璃容器内部，避免双层边框重叠。"
          />
          <GlassEmpty
            variant="contained"
            title="没有匹配结果（contained）"
            description="自带实色/玻璃边框与独立内边距，适合独立空白占位区。"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="错误恢复态与操作按钮（tone='error' & action）"
        description="当数据拉取失败时设置 tone='error'，配合明确原因说明与恢复操作按钮构成闭环体验。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassEmpty } from "@glassmorphic-ui/react"

export function ErrorEmptyDemo() {
  return (
    <GlassEmpty
      variant="contained"
      tone="error"
      title="内容加载失败"
      description="与远端服务通信超时，请检查网络连接后重试。"
      action={
        <div style={{ display: "flex", gap: 8 }}>
          <GlassButton variant="filled" onClick={() => console.log("retry")}>重新加载</GlassButton>
          <GlassButton variant="ghost" onClick={() => console.log("status")}>查看服务状态</GlassButton>
        </div>
      }
    />
  )
}`}
      >
        <div className="demo-stack">
          {recovered ? (
            <GlassCard style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <GlassText variant="heading">数据已恢复加载</GlassText>
                <GlassText variant="caption" tone="muted">共拉取 12 条最新记录。</GlassText>
              </div>
              <GlassButton size="sm" variant="ghost" onClick={() => setRecovered(false)}>
                再次模拟失败态
              </GlassButton>
            </GlassCard>
          ) : (
            <GlassEmpty
              variant="contained"
              tone="error"
              title="内容加载失败"
              description="与远端服务通信超时，请检查网络连接后点击重试。"
              action={
                <div className="demo-row">
                  <GlassButton variant="filled" loading={retrying} onClick={handleRetry}>
                    {retrying ? '重试中…' : '重新加载'}
                  </GlassButton>
                  <GlassButton
                    variant="ghost"
                    onClick={() => toast.show({ title: '全部边缘节点当前状态正常', tone: 'info' })}
                  >
                    检查网络状态
                  </GlassButton>
                </div>
              }
            />
          )}
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸适配（size: sm / md / lg）"
        description="按容器体量选择 sm（侧栏/小卡片）、md（常规区块）或 lg（整页空白引导）。"
        backdrop={backdrop}
        code={`import { GlassEmpty } from "@glassmorphic-ui/react"

export function EmptySizesDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassEmpty variant="contained" size="sm" title="紧凑空态（sm）" description="适用于抽屉或侧边栏" />
      <GlassEmpty variant="contained" size="md" title="默认空态（md）" description="适用于常规数据面板" />
      <GlassEmpty variant="contained" size="lg" title="大尺寸空态（lg）" description="适用于整页首次引导" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <GlassButton
                key={sz}
                size="sm"
                variant={emptySize === sz ? 'filled' : 'ghost'}
                onClick={() => setEmptySize(sz)}
              >
                size="{sz}"
              </GlassButton>
            ))}
          </div>
          <GlassEmpty
            variant="contained"
            size={emptySize}
            title={`当前尺寸：${emptySize}`}
            description="不同尺寸会同步调整图标容器、标题字号与留白节奏。"
            action={<GlassButton size={emptySize === 'lg' ? 'md' : 'sm'} variant="tinted">新建项目</GlassButton>}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="自定义图标与隐藏图标（icon / icon={false}）"
        description="icon 支持传入自定义 SVG 或 React 节点；传入 icon={false} 可隐藏图标，保留紧凑纯文案提示。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassEmpty } from "@glassmorphic-ui/react"

export function CustomIconEmptyDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassEmpty
        variant="contained"
        icon={
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        }
        title="未找到相关文档"
        description="换一个更短的关键词，或浏览全部组件目录。"
        action={<GlassButton size="sm" variant="ghost">重置筛选</GlassButton>}
      />
      <GlassEmpty variant="contained" icon={false} size="sm" title="暂无新通知" description="所有消息均已处理完毕。" />
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, width: '100%' }}>
          <GlassEmpty
            variant="contained"
            icon={
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            }
            title="未找到相关文档"
            description="换一个关键词试试，或清除筛选条件。"
            action={
              <GlassButton size="sm" variant="ghost" onClick={() => toast.show({ title: '已清空筛选条件', tone: 'info' })}>
                重置筛选
              </GlassButton>
            }
          />
          <GlassEmpty
            variant="contained"
            icon={false}
            size="sm"
            title="暂无新通知（icon={false}）"
            description="移除图标后占用高度更紧凑，适合弹窗与侧栏卡片。"
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function SkeletonDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [loading, setLoading] = useState(true)
  const [lines, setLines] = useState(3)
  const [animation, setAnimation] = useState<GlassSkeletonAnimation>('pulse')
  const [cardLoading, setCardLoading] = useState(true)

  const simulateReload = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1200)
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="加载态与真实内容平滑切换（loading & label）"
        description="loading=true 时根节点设置 role='status'、aria-busy 与 label 播报；切换为 false 后无缝展示真实 children 内容。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCard, GlassSkeleton } from "@glassmorphic-ui/react"

export function ToggleSkeletonDemo() {
  const [loading, setLoading] = useState(true)
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassButton size="sm" onClick={() => setLoading((v) => !v)}>
        {loading ? "显示真实内容" : "重新进入加载"}
      </GlassButton>
      <GlassSkeleton loading={loading} lines={3} label="正在加载文档摘要">
        <GlassCard>
          <b>真实内容已加载</b>
          <p>切换 loading 后移除占位形状与 aria-busy，恢复原有子元素语义。</p>
        </GlassCard>
      </GlassSkeleton>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch checked={loading} onCheckedChange={setLoading} label="loading 加载态" />
            <GlassButton size="sm" variant="tinted" onClick={simulateReload}>
              模拟 1.2s 加载
            </GlassButton>
          </div>
          <GlassSkeleton loading={loading} lines={3} label="正在加载文档摘要">
            <GlassCard>
              <GlassText variant="heading">设计系统发布说明</GlassText>
              <GlassText tone="muted" style={{ marginTop: 6 }}>
                切换 loading 为 false 后移除占位骨架与 aria-busy，读屏器恢复正常遍历真实卡片语义。
              </GlassText>
            </GlassCard>
          </GlassSkeleton>
        </div>
      </DemoCase>

      <DemoCase
        title="三种形状与多行文本控制（variant & lines）"
        description="variant 支持 text（可配 lines 1–20 行）、rectangular 与 circular，覆盖头像、正文与封面占位场景。"
        backdrop={backdrop}
        code={`import { GlassSkeleton } from "@glassmorphic-ui/react"

export function SkeletonVariantsDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassSkeleton variant="text" lines={3} label="加载段落" />
      <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
        <GlassSkeleton variant="circular" size="lg" label="加载头像" />
        <GlassSkeleton variant="rectangular" width={220} height={64} label="加载缩略图" />
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div style={{ maxWidth: 280 }}>
            <GlassSlider
              label="文本行数（lines）"
              min={1}
              max={5}
              value={lines}
              onValueChange={setLines}
              formatValue={(v) => `${v} 行`}
            />
          </div>
          <GlassSkeleton variant="text" lines={lines} label="正在加载多行文本" />
          <div className="demo-row" style={{ gap: 16 }}>
            <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
              <GlassSkeleton variant="circular" size="lg" label="圆形占位" />
              <GlassText variant="caption" tone="muted">circular</GlassText>
            </div>
            <div style={{ display: 'grid', gap: 6, flex: '1 1 200px' }}>
              <GlassSkeleton variant="rectangular" width="100%" height={72} label="矩形占位" />
              <GlassText variant="caption" tone="muted">rectangular</GlassText>
            </div>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三种动效模式对比（animation: pulse / wave / none）"
        description="支持呼吸闪烁 pulse、光扫 wave 与静态 none；在系统开启 prefers-reduced-motion 时会自动降级为静态显示。"
        backdrop={backdrop}
        code={`import { GlassSkeleton } from "@glassmorphic-ui/react"

export function SkeletonAnimationDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassSkeleton variant="rectangular" width="100%" height={44} animation="pulse" label="pulse 动效" />
      <GlassSkeleton variant="rectangular" width="100%" height={44} animation="wave" label="wave 动效" />
      <GlassSkeleton variant="rectangular" width="100%" height={44} animation="none" label="无动效静态占位" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {(['pulse', 'wave', 'none'] as const).map((mode) => (
              <GlassButton
                key={mode}
                size="sm"
                variant={animation === mode ? 'filled' : 'ghost'}
                onClick={() => setAnimation(mode)}
              >
                animation="{mode}"
              </GlassButton>
            ))}
          </div>
          <GlassCard style={{ display: 'grid', gap: 10 }}>
            <GlassText variant="caption" tone="muted">当前预览动效：{animation}</GlassText>
            <GlassSkeleton variant="rectangular" width="100%" height={56} animation={animation} label="当前选定动效预览" />
            <GlassSkeleton variant="text" lines={2} animation={animation} label="文本动效预览" />
          </GlassCard>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸与自定义宽高组合卡片骨架（size / width / height）"
        description="支持 sm / md / lg 预设尺寸及自定义 CSS width / height，灵活拼装图文详情卡片骨架屏。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassSkeleton } from "@glassmorphic-ui/react"

export function CompositeCardSkeletonDemo() {
  return (
    <GlassCard style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <GlassSkeleton variant="circular" width={44} height={44} animation="wave" label="加载作者头像" />
        <div style={{ flex: 1, display: "grid", gap: 6 }}>
          <GlassSkeleton variant="text" size="md" width="45%" animation="wave" label="加载作者名称" />
          <GlassSkeleton variant="text" size="sm" width="30%" animation="wave" label="加载发布时间" />
        </div>
      </div>
      <GlassSkeleton variant="rectangular" width="100%" height={110} animation="wave" label="加载封面图" />
      <GlassSkeleton variant="text" size="md" lines={3} animation="wave" label="加载正文摘要" />
    </GlassCard>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row" style={{ justifyContent: 'space-between', width: '100%' }}>
            <div className="demo-row">
              <GlassSkeleton variant="circular" size="sm" label="小尺寸" />
              <GlassSkeleton variant="circular" size="md" label="中尺寸" />
              <GlassSkeleton variant="circular" size="lg" label="大尺寸" />
              <GlassText variant="caption" tone="muted">sm / md / lg</GlassText>
            </div>
            <GlassButton size="sm" variant="ghost" onClick={() => setCardLoading((v) => !v)}>
              {cardLoading ? '渲染真实卡片' : '切换卡片骨架'}
            </GlassButton>
          </div>
          <GlassCard style={{ display: 'grid', gap: 14 }}>
            {cardLoading ? (
              <>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <GlassSkeleton variant="circular" width={44} height={44} animation="wave" label="加载作者头像" />
                  <div style={{ flex: 1, display: 'grid', gap: 6 }}>
                    <GlassSkeleton variant="text" size="md" width="45%" animation="wave" label="加载作者名" />
                    <GlassSkeleton variant="text" size="sm" width="28%" animation="wave" label="加载发布时间" />
                  </div>
                </div>
                <GlassSkeleton variant="rectangular" width="100%" height={100} animation="wave" label="加载文章封面" />
                <GlassSkeleton variant="text" size="md" lines={2} animation="wave" label="加载摘要" />
              </>
            ) : (
              <>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <GlassAvatar name="Clara Wu" size={44} status="online" />
                  <div>
                    <GlassText variant="heading">Clara Wu</GlassText>
                    <GlassText variant="caption" tone="muted">10 分钟前 · 设计系统周报</GlassText>
                  </div>
                </div>
                <GlassText>
                  本周期完成了 14 个数据展示与交互覆盖层组件的完整属性演示覆盖，全部通过严格模式类型校验。
                </GlassText>
              </>
            )}
          </GlassCard>
        </div>
      </DemoCase>
    </div>
  )
}

export function TableDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()

  type ComponentRow = {
    id: string
    name: string
    category: string
    downloads: number
    status: 'stable' | 'new' | 'beta'
  }

  const allRows: ComponentRow[] = [
    { id: '1', name: 'GlassButton', category: '基础', downloads: 14820, status: 'stable' },
    { id: '2', name: 'GlassCard', category: '基础', downloads: 12640, status: 'stable' },
    { id: '3', name: 'GlassInput', category: '表单', downloads: 11390, status: 'stable' },
    { id: '4', name: 'GlassSelect', category: '表单', downloads: 9840, status: 'stable' },
    { id: '5', name: 'GlassTable', category: '数据展示', downloads: 8760, status: 'new' },
    { id: '6', name: 'GlassPopover', category: '浮层', downloads: 7520, status: 'new' },
    { id: '7', name: 'GlassCommandPalette', category: '浮层', downloads: 6310, status: 'beta' },
    { id: '8', name: 'GlassWatermark', category: '数据展示', downloads: 5190, status: 'stable' },
  ]

  const sortableColumns: GlassTableColumn<ComponentRow>[] = [
    {
      key: 'name',
      title: '组件名称',
      dataIndex: 'name',
      width: 190,
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: 'category',
      title: '分类',
      dataIndex: 'category',
      align: 'center',
      width: 110,
    },
    {
      key: 'downloads',
      title: '周下载量',
      dataIndex: 'downloads',
      align: 'right',
      defaultSortOrder: 'descend',
      sorter: (a, b) => a.downloads - b.downloads,
      render: (value) => <strong>{Number(value).toLocaleString()}</strong>,
    },
    {
      key: 'status',
      title: '状态',
      dataIndex: 'status',
      align: 'center',
      render: (value) => {
        const status = value as ComponentRow['status']
        const tone = status === 'stable' ? 'success' : status === 'new' ? 'accent' : 'warning'
        const label = status === 'stable' ? '稳定' : status === 'new' ? '新增' : 'Beta'
        return <GlassTag size="sm" tone={tone}>{label}</GlassTag>
      },
    },
  ]

  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>(['1', '5'])
  const [paginationMode, setPaginationMode] = useState<'local' | 'server' | 'none'>('local')
  const [serverPage, setServerPage] = useState(1)
  const [serverLoading, setServerLoading] = useState(false)
  const [tableSize, setTableSize] = useState<'sm' | 'md' | 'lg'>('md')
  const [tableLoading, setTableLoading] = useState(false)
  const [showEmpty, setShowEmpty] = useState(false)

  const serverPageSize = 3
  const serverTotal = 18
  const serverSlice: ComponentRow[] = Array.from({ length: serverPageSize }, (_, idx) => {
    const num = (serverPage - 1) * serverPageSize + idx + 1
    const base = allRows[(num - 1) % allRows.length]
    return {
      ...base,
      id: `srv-${num}`,
      name: `${base.name} #${num}`,
      downloads: 16000 - num * 480,
    }
  })

  const handleServerPageChange = (nextPage: number) => {
    setServerLoading(true)
    window.setTimeout(() => {
      setServerPage(nextPage)
      setServerLoading(false)
    }, 350)
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="列排序、对齐、列宽与自定义渲染（sorter / align / render）"
        description="支持 sorter 与 defaultSortOrder 初始排序，通过 align（left/center/right）、width 与 render 定制单元格呈现。"
        backdrop={backdrop}
        code={`import { GlassTable, GlassTag, type GlassTableColumn } from "@glassmorphic-ui/react"

type Row = { id: string; name: string; category: string; downloads: number; status: "stable" | "new" }

const columns: GlassTableColumn<Row>[] = [
  { key: "name", title: "组件名称", dataIndex: "name", width: 190, sorter: (a, b) => a.name.localeCompare(b.name) },
  { key: "category", title: "分类", dataIndex: "category", align: "center", width: 110 },
  {
    key: "downloads",
    title: "周下载量",
    dataIndex: "downloads",
    align: "right",
    defaultSortOrder: "descend",
    sorter: (a, b) => a.downloads - b.downloads,
    render: (value) => <strong>{Number(value).toLocaleString()}</strong>,
  },
  {
    key: "status",
    title: "状态",
    dataIndex: "status",
    align: "center",
    render: (value) => (
      <GlassTag size="sm" tone={value === "stable" ? "success" : "accent"}>
        {value === "stable" ? "稳定" : "新增"}
      </GlassTag>
    ),
  },
]

const data: Row[] = [
  { id: "1", name: "GlassButton", category: "基础", downloads: 14820, status: "stable" },
  { id: "2", name: "GlassTable", category: "数据展示", downloads: 8760, status: "new" },
]

export function SortableTableDemo() {
  return <GlassTable columns={columns} dataSource={data} rowKey="id" pagination={false} />
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassTable
            columns={sortableColumns}
            dataSource={allRows.slice(0, 5)}
            rowKey="id"
            pagination={false}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="行选择与批量操作栏（rowSelection）"
        description="支持跨页选中记忆、表头半选（indeterminate）状态，并可在顶部配合批量操作栏执行导出或清空。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTable, GlassTag, type GlassTableColumn } from "@glassmorphic-ui/react"

type Row = { id: string; name: string; category: string }

const columns: GlassTableColumn<Row>[] = [
  { key: "name", title: "组件名称", dataIndex: "name" },
  { key: "category", title: "分类", dataIndex: "category" },
]

const data: Row[] = [
  { id: "1", name: "GlassButton", category: "基础" },
  { id: "2", name: "GlassCard", category: "基础" },
  { id: "3", name: "GlassInput", category: "表单" },
  { id: "4", name: "GlassTable", category: "数据展示" },
]

export function SelectableTableDemo() {
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>(["1"])
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <GlassTag tone="accent">已选 {selectedRowKeys.length} 项</GlassTag>
        <GlassButton size="sm" variant="ghost" disabled={selectedRowKeys.length === 0} onClick={() => setSelectedRowKeys([])}>
          清空选择
        </GlassButton>
      </div>
      <GlassTable
        columns={columns}
        dataSource={data}
        rowKey={(row) => row.id}
        rowSelection={{ selectedRowKeys, onChange: (keys) => setSelectedRowKeys(keys) }}
        pagination={{ pageSize: 3 }}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row" style={{ justifyContent: 'space-between', width: '100%' }}>
            <div className="demo-row">
              <GlassTag tone={selectedRowKeys.length > 0 ? 'accent' : 'neutral'}>
                已选 {selectedRowKeys.length} 行
              </GlassTag>
              <GlassButton
                size="sm"
                variant="filled"
                disabled={selectedRowKeys.length === 0}
                onClick={() => toast.show({ title: `已批量导出 ${selectedRowKeys.length} 个组件配置`, tone: 'success' })}
              >
                批量导出
              </GlassButton>
              <GlassButton
                size="sm"
                variant="ghost"
                disabled={selectedRowKeys.length === 0}
                onClick={() => setSelectedRowKeys([])}
              >
                清空已选
              </GlassButton>
            </div>
            <GlassButton
              size="sm"
              variant="ghost"
              onClick={() => setSelectedRowKeys(allRows.map((r) => r.id))}
            >
              全选全部 8 行
            </GlassButton>
          </div>
          <GlassTable
            columns={sortableColumns}
            dataSource={allRows}
            rowKey={(record) => record.id}
            rowSelection={{
              selectedRowKeys,
              onChange: (keys) => setSelectedRowKeys(keys),
            }}
            pagination={{ pageSize: 4 }}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="本地分页、服务端受控分页与关闭分页（pagination）"
        description="传入 pageSize 启用本地切片分页；传入 current + total + onChange 启用服务端受控分页；传入 false 则展示全部行。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassTable, type GlassTableColumn } from "@glassmorphic-ui/react"

type Row = { id: string; name: string; category: string }

const columns: GlassTableColumn<Row>[] = [
  { key: "name", title: "组件名称", dataIndex: "name" },
  { key: "category", title: "分类", dataIndex: "category" },
]

export function ServerPaginationTableDemo({ slice }: { slice: Row[] }) {
  const [page, setPage] = useState(1)
  return (
    <GlassTable
      columns={columns}
      dataSource={slice}
      rowKey="id"
      pagination={{
        current: page,
        pageSize: 3,
        total: 18,
        onChange: (next) => setPage(next),
      }}
    />
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {([
              { id: 'local', label: '本地非受控分页' },
              { id: 'server', label: '服务端受控分页' },
              { id: 'none', label: '关闭分页（false）' },
            ] as const).map((mode) => (
              <GlassButton
                key={mode.id}
                size="sm"
                variant={paginationMode === mode.id ? 'filled' : 'ghost'}
                onClick={() => setPaginationMode(mode.id)}
              >
                {mode.label}
              </GlassButton>
            ))}
          </div>
          {paginationMode === 'local' && (
            <GlassTable
              columns={sortableColumns}
              dataSource={allRows}
              rowKey="id"
              pagination={{ defaultCurrent: 1, pageSize: 3 }}
            />
          )}
          {paginationMode === 'server' && (
            <GlassTable
              columns={sortableColumns}
              dataSource={serverSlice}
              rowKey="id"
              loading={serverLoading}
              pagination={{
                current: serverPage,
                pageSize: serverPageSize,
                total: serverTotal,
                onChange: handleServerPageChange,
              }}
            />
          )}
          {paginationMode === 'none' && (
            <GlassTable
              columns={sortableColumns}
              dataSource={allRows.slice(0, 5)}
              rowKey="id"
              pagination={false}
            />
          )}
        </div>
      </DemoCase>

      <DemoCase
        title="三档密度、加载遮罩与空数据态（size / loading / emptyText）"
        description="支持 sm / md / lg 行高密度；loading 渲染半透明玻璃遮罩并声明 aria-busy；emptyText 可传入文本或 GlassEmpty 组件。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassEmpty, GlassTable, type GlassTableColumn } from "@glassmorphic-ui/react"

type Row = { id: string; name: string; category: string }

const columns: GlassTableColumn<Row>[] = [
  { key: "name", title: "组件名称", dataIndex: "name" },
  { key: "category", title: "分类", dataIndex: "category" },
]

export function TableDensityStateDemo({ data }: { data: Row[] }) {
  const [size, setSize] = useState<"sm" | "md" | "lg">("md")
  const [loading, setLoading] = useState(false)
  const [empty, setEmpty] = useState(false)

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setSize(size === "sm" ? "lg" : "sm")}>切换密度</GlassButton>
        <GlassButton size="sm" onClick={() => setLoading((v) => !v)}>切换 loading</GlassButton>
        <GlassButton size="sm" variant="ghost" onClick={() => setEmpty((v) => !v)}>切换空数据</GlassButton>
      </div>
      <GlassTable
        columns={columns}
        dataSource={empty ? [] : data}
        rowKey="id"
        size={size}
        loading={loading}
        pagination={false}
        emptyText={<GlassEmpty size="sm" title="暂无匹配组件" description="请调整筛选条件后重试。" />}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            {(['sm', 'md', 'lg'] as const).map((sz) => (
              <GlassButton
                key={sz}
                size="sm"
                variant={tableSize === sz ? 'filled' : 'ghost'}
                onClick={() => setTableSize(sz)}
              >
                size="{sz}"
              </GlassButton>
            ))}
            <GlassSwitch checked={tableLoading} onCheckedChange={setTableLoading} label="loading 遮罩" />
            <GlassSwitch checked={showEmpty} onCheckedChange={setShowEmpty} label="空数据态" />
          </div>
          <GlassTable
            columns={sortableColumns}
            dataSource={showEmpty ? [] : allRows.slice(0, 3)}
            rowKey="id"
            size={tableSize}
            loading={tableLoading}
            pagination={false}
            emptyText={
              <GlassEmpty
                size="sm"
                title="暂无匹配组件记录"
                description="当前筛选条件下未检索到数据，可点击下方按钮恢复示例。"
                action={
                  <GlassButton size="sm" variant="tinted" onClick={() => setShowEmpty(false)}>
                    恢复示例数据
                  </GlassButton>
                }
              />
            }
          />
        </div>
      </DemoCase>

      <DemoCase
        title="行展开详情（expandable）、斑马纹（striped）、固定表头（scrollY）与省略列（ellipsis）"
        description="支持点击展开任意行详情面板、隔行斑马纹、纵向滚屏固定表头与超长文本自动省略。"
        backdrop={backdrop}
        code={`import { GlassTable, GlassTag } from "@glassmorphic-ui/react"

const nodes = [
  { id: "n1", name: "Edge CDN HK", region: "ap-east-1", endpoint: "https://edge-hk-01.glassmorphic-cloud.internal/v2/gateway", status: "正常", detail: "CPU 32% · 内存 4.2GB · 缓存命中率 99.1%" },
  { id: "n2", name: "SSR Render EU", region: "eu-central-1", endpoint: "https://ssr-eu-02.glassmorphic-cloud.internal/v2/preview", status: "波动", detail: "CPU 78% · 内存 9.6GB · 正在扩容 2 台实例" },
  { id: "n3", name: "Token Sync US", region: "us-west-2", endpoint: "https://tokens-us-03.glassmorphic-cloud.internal/v2/sync", status: "正常", detail: "CPU 18% · 内存 2.8GB · 延迟 24ms" },
  { id: "n4", name: "Audit Worker JP", region: "ap-northeast-1", endpoint: "https://audit-jp-04.glassmorphic-cloud.internal/v2/run", status: "正常", detail: "CPU 25% · 内存 3.1GB · 今日巡检 47/47 通过" },
]

export function AdvancedTableDemo() {
  return (
    <GlassTable
      dataSource={nodes}
      rowKey="id"
      striped
      stickyHeader
      scrollY={220}
      pagination={false}
      size="sm"
      expandable={{
        defaultExpandedRowKeys: ["n1"],
        expandedRowRender: (row) => <span>节点详情：{row.detail}</span>,
      }}
      columns={[
        { key: "name", title: "服务节点", dataIndex: "name" },
        { key: "region", title: "区域", dataIndex: "region" },
        { key: "endpoint", title: "接入地址（ellipsis）", dataIndex: "endpoint", ellipsis: true },
        { key: "status", title: "状态", dataIndex: "status", render: (v) => <GlassTag size="sm" tone={v === "正常" ? "success" : "warning"}>{String(v)}</GlassTag> },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassTable
            dataSource={[
              { id: 'n1', name: 'Edge CDN HK', region: 'ap-east-1', endpoint: 'https://edge-hk-01.glassmorphic-cloud.internal/v2/gateway', status: '正常', detail: 'CPU 32% · 内存 4.2GB · 缓存命中率 99.1%' },
              { id: 'n2', name: 'SSR Render EU', region: 'eu-central-1', endpoint: 'https://ssr-eu-02.glassmorphic-cloud.internal/v2/preview', status: '波动', detail: 'CPU 78% · 内存 9.6GB · 正在扩容 2 台实例' },
              { id: 'n3', name: 'Token Sync US', region: 'us-west-2', endpoint: 'https://tokens-us-03.glassmorphic-cloud.internal/v2/sync', status: '正常', detail: 'CPU 18% · 内存 2.8GB · 延迟 24ms' },
              { id: 'n4', name: 'Audit Worker JP', region: 'ap-northeast-1', endpoint: 'https://audit-jp-04.glassmorphic-cloud.internal/v2/run', status: '正常', detail: 'CPU 25% · 内存 3.1GB · 今日巡检 47/47 通过' },
            ]}
            rowKey="id"
            striped
            stickyHeader
            scrollY={220}
            pagination={false}
            size="sm"
            expandable={{
              defaultExpandedRowKeys: ['n1'],
              expandedRowRender: (row) => <span>节点详情：{row.detail}</span>,
            }}
            columns={[
              { key: 'name', title: '服务节点', dataIndex: 'name' },
              { key: 'region', title: '区域', dataIndex: 'region' },
              { key: 'endpoint', title: '接入地址（ellipsis）', dataIndex: 'endpoint', ellipsis: true },
              { key: 'status', title: '状态', dataIndex: 'status', render: (v) => <GlassTag size="sm" tone={v === '正常' ? 'success' : 'warning'}>{String(v)}</GlassTag> },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}
