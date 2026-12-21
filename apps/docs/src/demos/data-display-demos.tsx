'use client'

import { useState } from 'react'
import {
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassEmpty,
  GlassInput,
  GlassList,
  GlassQRCode,
  GlassSkeleton,
  GlassTable,
  GlassTag,
  GlassText,
  GlassWatermark,
  useGlassToast,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function ListDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()

  const items = [
    {
      key: '1',
      title: 'Glassmorphic UI',
      description: '玻璃拟态 React 组件库，内置明暗主题与无障碍语义',
      avatar: <span style={{ fontSize: 18 }}>💎</span>,
      actions: [
        <GlassButton key="view" size="sm" variant="ghost" onClick={() => toast.show({ title: '点击了右侧独立按钮：查看', tone: 'info' })}>
          查看
        </GlassButton>,
      ],
      onClick: () => toast.show({ title: '点击了列表项主体：Glassmorphic UI' }),
    },
    {
      key: '2',
      title: 'Design Tokens',
      description: '语义颜色、圆角、动效与透明度降级变量',
      avatar: <span style={{ fontSize: 18 }}>🎨</span>,
      actions: [
        <GlassButton key="edit" size="sm" variant="ghost" onClick={() => toast.show({ title: '点击了右侧独立按钮：编辑', tone: 'success' })}>
          编辑
        </GlassButton>,
      ],
    },
    {
      key: '3',
      title: 'Accessibility Baseline',
      description: '原生语义元素、键盘模型与 44px 触控基线',
      avatar: <span style={{ fontSize: 18 }}>♿</span>,
    },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="带边框、头像、可点击主体与独立操作区"
        description="主体按钮与右侧 actions 为兄弟节点，点击右侧按钮不会冒泡误触整行 onClick。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassList, type GlassListItem } from "@glassmorphic-ui/react"

const items: GlassListItem[] = [
  {
    key: "1",
    title: "Glassmorphic UI",
    description: "玻璃拟态 React 组件库",
    avatar: <span>💎</span>,
    actions: [<GlassButton key="view" size="sm" variant="ghost" onClick={() => console.log("action")}>查看</GlassButton>],
    onClick: () => console.log("row click"),
  },
  {
    key: "2",
    title: "Design Tokens",
    description: "语义颜色、圆角与降级变量",
    avatar: <span>🎨</span>,
  },
]

export function BorderedListDemo() {
  return <GlassList items={items} bordered />
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassList items={items} bordered />
        </div>
      </DemoCase>

      <DemoCase
        title="极简无边框列表"
        description="关闭 bordered 与 split 适合嵌入已有卡片或侧栏容器内展示轻量条目。"
        backdrop={backdrop}
        code={`import { GlassList } from "@glassmorphic-ui/react"

export function PlainListDemo({ items }) {
  return <GlassList items={items} bordered={false} split={false} />
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassList items={items.map(({ actions: _a, onClick: _c, ...rest }) => rest)} bordered={false} split={false} />
        </div>
      </DemoCase>
    </div>
  )
}

export function QRCodeDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [url, setUrl] = useState('https://glassmorphic-ui.example.com')
  const [level, setLevel] = useState<'L' | 'M' | 'Q' | 'H'>('M')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="实时编码与纠错级别切换"
        description="内置 ISO/IEC 18004 标准编码器（GF(256) Reed-Solomon 纠错），修改文本或 L/M/Q/H 级别即实时重算可扫描矩阵。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassInput, GlassQRCode } from "@glassmorphic-ui/react"

export function LiveQRCodeDemo() {
  const [value, setValue] = useState("https://glassmorphic-ui.example.com")
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassInput label="二维码内容" value={value} onChange={(e) => setValue(e.target.value)} />
      <GlassQRCode value={value || " "} size={160} level="M" />
    </div>
  )
}`}
      >
        <GlassQRCode value={url || ' '} size={160} level={level} />
        <div className="demo-stack" style={{ flex: '1 1 240px', maxWidth: 380 }}>
          <GlassInput label="二维码内容" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="输入链接或文本" />
          <div className="demo-row">
            {(['L', 'M', 'Q', 'H'] as const).map((lv) => (
              <GlassButton key={lv} size="sm" variant={level === lv ? 'filled' : 'ghost'} onClick={() => setLevel(lv)}>
                纠错 {lv}
              </GlassButton>
            ))}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义配色与尺寸"
        description="通过 bgColor、fgColor、size 与 quietZone 定制视觉风格，建议保持高对比度以确保扫码识别率。"
        backdrop={backdrop}
        code={`import { GlassQRCode } from "@glassmorphic-ui/react"

export function CustomQRCodeDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassQRCode value="https://glassmorphic-ui.example.com" size={140} bgColor="#ffffff" fgColor="#101a37" />
      <GlassQRCode value="https://glassmorphic-ui.example.com" size={140} level="H" bgColor="#101a37" fgColor="#81e3df" />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassQRCode value="https://glassmorphic-ui.example.com" size={140} bgColor="#ffffff" fgColor="#101a37" />
          <GlassQRCode value="https://glassmorphic-ui.example.com" size={140} level="H" bgColor="#101a37" fgColor="#81e3df" />
        </div>
      </DemoCase>
    </div>
  )
}

export function WatermarkDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="明暗主题自适应水印"
        description="不传 font.color 时自动随 GlassProvider 主题切换墨色，并在 HiDPI 屏下保持清晰 1× 逻辑像素。"
        backdrop={backdrop}
        code={`import { GlassText, GlassWatermark } from "@glassmorphic-ui/react"

export function AutoThemeWatermarkDemo() {
  return (
    <GlassWatermark content="Glassmorphic UI">
      <div style={{ padding: 48, textAlign: "center" }}>
        <GlassText>切换页面顶部明暗主题，观察水印自动适配对比度。</GlassText>
      </div>
    </GlassWatermark>
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassWatermark content="Glassmorphic UI">
            <div style={{ padding: 48, textAlign: 'center' }}>
              <GlassText>切换页面顶部明暗主题，观察水印自动适配对比度。</GlassText>
            </div>
          </GlassWatermark>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义文案、旋转角与密度"
        description="通过 content、rotate、gap 与 font 精细控制水印样式。"
        backdrop={backdrop}
        code={`import { GlassText, GlassWatermark } from "@glassmorphic-ui/react"

export function CustomWatermarkDemo() {
  return (
    <GlassWatermark
      content="Confidential · 内部资料"
      rotate={-30}
      gap={[80, 64]}
      font={{ fontSize: 13 }}
    >
      <div style={{ padding: 48, textAlign: "center" }}>
        <GlassText>水印层设置 pointer-events: none 与 aria-hidden，不阻断内容交互。</GlassText>
      </div>
    </GlassWatermark>
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassWatermark content="Confidential · 内部资料" rotate={-30} gap={[80, 64]} font={{ fontSize: 13 }}>
            <div style={{ padding: 48, textAlign: 'center' }}>
              <GlassText>水印层设置 pointer-events: none 与 aria-hidden，不阻断内容交互。</GlassText>
            </div>
          </GlassWatermark>
        </div>
      </DemoCase>
    </div>
  )
}

export function BadgeDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [unread, setUnread] = useState(5)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="独立计数、上限封顶与状态点"
        description="支持 max 封顶显示（如 99+）、showZero 零值显示，以及仅装饰或带读屏 label 的 dot 模式。"
        backdrop={backdrop}
        code={`import { GlassBadge } from "@glassmorphic-ui/react"

export function StandaloneBadgeDemo() {
  return (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <GlassBadge content={8} />
      <GlassBadge content={128} max={99} tone="warning" />
      <GlassBadge content={0} showZero tone="neutral" />
      <GlassBadge dot label="服务在线" tone="success" />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassBadge content={8} />
          <GlassBadge content={128} max={99} tone="warning" />
          <GlassBadge content={0} showZero tone="neutral" />
          <GlassBadge dot label="服务在线" tone="success" />
        </div>
      </DemoCase>

      <DemoCase
        title="依附交互控件与尺寸"
        description="徽标覆盖层 pointer-events: none，不阻断被包裹按钮的点击与键盘交互。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassBadge, GlassButton } from "@glassmorphic-ui/react"

export function AttachedBadgeDemo() {
  const [unread, setUnread] = useState(5)
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassBadge content={unread} label={\`\${unread} 封未读邮件\`}>
        <GlassButton onClick={() => setUnread((n) => (n > 0 ? n - 1 : 5))}>
          收件箱（点击已读）
        </GlassButton>
      </GlassBadge>
      <GlassBadge content={2} size="sm" tone="accent" />
      <GlassBadge content={12} size="md" tone="success" />
      <GlassBadge content={88} size="lg" tone="danger" />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassBadge content={unread} label={`${unread} 封未读邮件`}>
            <GlassButton onClick={() => setUnread((n) => (n > 0 ? n - 1 : 5))}>收件箱（点击已读）</GlassButton>
          </GlassBadge>
          <GlassBadge content={2} size="sm" tone="accent" />
          <GlassBadge content={12} size="md" tone="success" />
          <GlassBadge content={88} size="lg" tone="danger" />
        </div>
      </DemoCase>
    </div>
  )
}

export function EmptyDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()

  return (
    <div className="demo-case-list">
      <DemoCase
        title="中性空状态（Plain 与 Contained）"
        description="在已有玻璃容器内推荐 plain，独立占位区域可使用 contained 带边框实色容器。"
        backdrop={backdrop}
        code={`import { GlassEmpty } from "@glassmorphic-ui/react"

export function NeutralEmptyDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassEmpty />
      <GlassEmpty
        variant="contained"
        title="没有匹配结果"
        description="尝试调整筛选条件、清除搜索关键词，或稍后重新加载。"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassEmpty />
          <GlassEmpty variant="contained" title="没有匹配结果" description="尝试调整筛选条件、清除搜索关键词，或稍后重新加载当前数据集合。" />
        </div>
      </DemoCase>

      <DemoCase
        title="错误恢复空态与紧凑无图标模式"
        description="tone='error' 需配合清晰文案与恢复按钮，icon={false} 可用于紧凑卡片占位。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassEmpty } from "@glassmorphic-ui/react"

export function ErrorEmptyDemo() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <GlassEmpty
        tone="error"
        title="内容加载失败"
        description="网络连接中断，请检查后重试。"
        action={<GlassButton variant="filled" onClick={() => console.log("retry")}>重试</GlassButton>}
      />
      <GlassEmpty icon={false} size="sm" title="暂无通知" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassEmpty
            tone="error"
            title="内容加载失败"
            description="网络连接中断，请检查后重试。"
            action={<GlassButton variant="filled" onClick={() => toast.show({ title: '已发起重试请求', tone: 'info' })}>重试</GlassButton>}
          />
          <GlassEmpty icon={false} size="sm" title="暂无通知" />
        </div>
      </DemoCase>
    </div>
  )
}

export function SkeletonDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [loading, setLoading] = useState(true)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="加载占位与真实内容切换"
        description="loading=true 时根节点声明 aria-busy 与单一 status live region；切换为 false 后恢复真实内容语义。"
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
          <div>
            <GlassButton size="sm" variant="filled" onClick={() => setLoading((v) => !v)}>
              {loading ? '显示真实内容' : '重新进入加载'}
            </GlassButton>
          </div>
          <GlassSkeleton loading={loading} lines={3} label="正在加载文档摘要">
            <GlassCard>
              <b>真实内容已加载</b>
              <p style={{ margin: '6px 0 0', color: 'var(--muted)' }}>切换 loading 后移除占位形状与 aria-busy，恢复原有子元素语义。</p>
            </GlassCard>
          </GlassSkeleton>
        </div>
      </DemoCase>

      <DemoCase
        title="形状变体与动效模式"
        description="支持 text / rectangular / circular 三种形状，以及 pulse / wave / none 动效（减少动效偏好下自动静态降级）。"
        backdrop={backdrop}
        code={`import { GlassSkeleton } from "@glassmorphic-ui/react"

export function SkeletonVariantsDemo() {
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <GlassSkeleton variant="circular" size="lg" label="正在加载头像" />
        <div style={{ flex: 1 }}>
          <GlassSkeleton variant="text" lines={2} animation="pulse" label="正在加载标题" />
        </div>
      </div>
      <GlassSkeleton variant="rectangular" width="100%" height={96} animation="wave" label="正在加载封面" />
      <GlassSkeleton variant="text" lines={2} animation="none" label="静态占位" />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <GlassSkeleton variant="circular" size="lg" label="正在加载头像" />
            <div style={{ flex: 1 }}>
              <GlassSkeleton variant="text" lines={2} animation="pulse" label="正在加载标题" />
            </div>
          </div>
          <GlassSkeleton variant="rectangular" width="100%" height={96} animation="wave" label="正在加载封面" />
          <GlassSkeleton variant="text" lines={2} animation="none" label="静态占位" />
        </div>
      </DemoCase>
    </div>
  )
}

export function TableDemos({ backdrop }: { backdrop: StageBackdrop }) {
  type TableRow = { id: string; name: string; category: string; status: 'stable' | 'new' }
  const initialData: TableRow[] = [
    { id: '1', name: 'GlassButton', category: '基础', status: 'stable' },
    { id: '2', name: 'GlassCard', category: '基础', status: 'stable' },
    { id: '3', name: 'GlassInput', category: '表单', status: 'stable' },
    { id: '4', name: 'GlassSelect', category: '表单', status: 'stable' },
    { id: '5', name: 'GlassAlert', category: '反馈', status: 'new' },
    { id: '6', name: 'GlassTable', category: '数据展示', status: 'new' },
  ]

  const columns = [
    { key: 'name', title: '组件', dataIndex: 'name' as const, sorter: (a: TableRow, b: TableRow) => a.name.localeCompare(b.name) },
    { key: 'category', title: '分类', dataIndex: 'category' as const },
    {
      key: 'status',
      title: '状态',
      dataIndex: 'status' as const,
      render: (value: unknown) => {
        const status = value as 'stable' | 'new'
        return <GlassTag size="sm" tone={status === 'stable' ? 'success' : 'accent'}>{status === 'stable' ? '稳定' : '新增'}</GlassTag>
      },
    },
  ]

  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [tableLoading, setTableLoading] = useState(false)
  const [showEmpty, setShowEmpty] = useState(false)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="排序、行选择与非受控分页"
        description="点击表头可切换升序/降序/还原，支持跨页选中记忆与开箱即用的本地分页。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassTable, GlassTag, type GlassTableColumn } from "@glassmorphic-ui/react"

type Row = { id: string; name: string; category: string; status: "stable" | "new" }

const data: Row[] = [
  { id: "1", name: "GlassButton", category: "基础", status: "stable" },
  { id: "2", name: "GlassCard", category: "基础", status: "stable" },
  { id: "3", name: "GlassInput", category: "表单", status: "stable" },
  { id: "4", name: "GlassSelect", category: "表单", status: "stable" },
  { id: "5", name: "GlassAlert", category: "反馈", status: "new" },
  { id: "6", name: "GlassTable", category: "数据展示", status: "new" },
]

const columns: GlassTableColumn<Row>[] = [
  { key: "name", title: "组件", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name) },
  { key: "category", title: "分类", dataIndex: "category" },
  {
    key: "status",
    title: "状态",
    dataIndex: "status",
    render: (value) => (
      <GlassTag size="sm" tone={value === "stable" ? "success" : "accent"}>
        {value === "stable" ? "稳定" : "新增"}
      </GlassTag>
    ),
  },
]

export function BasicTableDemo() {
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([])
  return (
    <GlassTable
      columns={columns}
      dataSource={data}
      rowKey="id"
      rowSelection={{ selectedRowKeys, onChange: (keys) => setSelectedRowKeys(keys) }}
      pagination={{ pageSize: 4 }}
    />
  )
}`}
      >
        <div className="demo-stack">
          <GlassTable
            columns={columns}
            dataSource={initialData}
            rowKey="id"
            rowSelection={{ selectedRowKeys: selectedRows, onChange: (keys: string[]) => setSelectedRows(keys) }}
            pagination={{ pageSize: 4 }}
            size="md"
          />
          <GlassTag tone={selectedRows.length > 0 ? 'accent' : 'neutral'}>已选 {selectedRows.length} 行</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="加载遮罩与空数据状态"
        description="loading=true 展示覆盖式加载遮罩并设置 aria-busy；dataSource 为空时渲染自定义 emptyText。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassTable } from "@glassmorphic-ui/react"

export function TableStateDemo({ columns, data }) {
  const [loading, setLoading] = useState(false)
  const [empty, setEmpty] = useState(false)
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setLoading((v) => !v)}>
          {loading ? "结束加载" : "切换加载遮罩"}
        </GlassButton>
        <GlassButton size="sm" variant="ghost" onClick={() => setEmpty((v) => !v)}>
          {empty ? "恢复数据" : "切换空数据"}
        </GlassButton>
      </div>
      <GlassTable
        columns={columns}
        dataSource={empty ? [] : data.slice(0, 3)}
        rowKey="id"
        loading={loading}
        pagination={false}
        size="sm"
        emptyText="当前筛选条件下暂无组件记录"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" onClick={() => setTableLoading((v) => !v)}>{tableLoading ? '结束加载' : '切换加载遮罩'}</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setShowEmpty((v) => !v)}>{showEmpty ? '恢复数据' : '切换空数据'}</GlassButton>
          </div>
          <GlassTable
            columns={columns}
            dataSource={showEmpty ? [] : initialData.slice(0, 3)}
            rowKey="id"
            loading={tableLoading}
            pagination={false}
            size="sm"
            emptyText="当前筛选条件下暂无组件记录"
          />
        </div>
      </DemoCase>
    </div>
  )
}
