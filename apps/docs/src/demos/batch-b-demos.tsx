'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassCard,
  GlassDescriptions,
  GlassInputNumber,
  GlassPagination,
  GlassSpin,
  GlassStatistic,
  GlassSwitch,
  GlassTag,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function PaginationDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [page, setPage] = useState(3)
  const [pageSize, setPageSize] = useState(20)
  const [simplePage, setSimplePage] = useState(2)
  const [jumpPage, setJumpPage] = useState(8)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础分页与智能省略号"
        description="页数较多时自动折叠为省略号，点击省略号可快速向前/向后跳 5 页，支持非受控 defaultCurrent。"
        backdrop={backdrop}
        code={`import { GlassPagination } from "@glassmorphic-ui/react"

export function BasicPaginationDemo() {
  return <GlassPagination total={200} defaultCurrent={6} defaultPageSize={10} />
}`}
      >
        <GlassPagination total={200} defaultCurrent={6} defaultPageSize={10} />
      </DemoCase>

      <DemoCase
        title="受控页码、每页条数与总数区间（showTotal / showSizeChanger）"
        description="配合 current、pageSize、onChange、showSizeChanger 与 showTotal 函数构建完整列表分页栏。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassPagination } from "@glassmorphic-ui/react"

export function ControlledPaginationDemo() {
  const [page, setPage] = useState(3)
  const [pageSize, setPageSize] = useState(20)

  return (
    <GlassPagination
      total={248}
      current={page}
      pageSize={pageSize}
      pageSizeOptions={[10, 20, 50, 100]}
      onChange={(nextPage, nextSize) => {
        setPage(nextPage)
        setPageSize(nextSize)
      }}
      showTotal={(total, [start, end]) => \`第 \${start}-\${end} 条 / 共 \${total} 条\`}
      showSizeChanger
    />
  )
}`}
      >
        <div className="demo-stack">
          <GlassPagination
            total={248}
            current={page}
            pageSize={pageSize}
            pageSizeOptions={[10, 20, 50, 100]}
            onChange={(nextPage, nextSize) => {
              setPage(nextPage)
              setPageSize(nextSize)
            }}
            showTotal={(total, [start, end]) => `第 ${start}-${end} 条 / 共 ${total} 条`}
            showSizeChanger
          />
          <GlassTag tone="accent">当前：第 {page} 页 · {pageSize} 条/页</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="快速跳页（showQuickJumper）"
        description="输入目标页码后按 Enter 或失焦即可直接跳转，超出范围会自动裁剪至有效页码区间。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassPagination } from "@glassmorphic-ui/react"

export function QuickJumperDemo() {
  const [page, setPage] = useState(8)
  return <GlassPagination total={300} current={page} onChange={(next) => setPage(next)} showQuickJumper showTotal />
}`}
      >
        <GlassPagination total={300} current={jumpPage} onChange={(next) => setJumpPage(next)} showQuickJumper showTotal />
      </DemoCase>

      <DemoCase
        title="精简模式（simple）、小尺寸（size='sm'）与禁用状态"
        description="移动端或卡片底栏推荐使用 simple 或 sm 尺寸；disabled 禁用所有页码与输入控件。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassPagination } from "@glassmorphic-ui/react"

export function CompactPaginationDemo() {
  const [page, setPage] = useState(2)
  return (
    <div style={{ display: "grid", gap: 14 }}>
      <GlassPagination total={120} current={page} onChange={(next) => setPage(next)} simple />
      <GlassPagination total={80} defaultCurrent={2} size="sm" showTotal />
      <GlassPagination total={60} defaultCurrent={1} disabled />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassPagination total={120} current={simplePage} onChange={(next) => setSimplePage(next)} simple />
          <GlassPagination total={80} defaultCurrent={2} size="sm" showTotal />
          <GlassPagination total={60} defaultCurrent={1} disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function InputNumberDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [blur, setBlur] = useState<number | null>(24)
  const [price, setPrice] = useState<number | null>(19.5)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控数值、边界裁剪（min / max）与步长（step）"
        description="支持 −/+ 步进按钮及键盘 ↑/↓、PageUp/PageDown（×10）、Home/End（边界），失焦时自动裁剪。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassInputNumber } from "@glassmorphic-ui/react"

export function BasicInputNumberDemo() {
  const [blur, setBlur] = useState<number | null>(24)

  return (
    <GlassInputNumber
      label="高斯模糊半径"
      value={blur}
      onValueChange={setBlur}
      min={0}
      max={48}
      step={2}
      suffix="px"
      hint="范围 0–48px，支持 ↑/↓、PageUp/PageDown 与 Home/End"
    />
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 360 }}>
          <GlassInputNumber
            label="高斯模糊半径"
            value={blur}
            onValueChange={setBlur}
            min={0}
            max={48}
            step={2}
            suffix="px"
            hint="范围 0–48px，支持 ↑/↓、PageUp/PageDown 与 Home/End"
          />
          <GlassTag tone="accent">当前值：{blur === null ? '空' : `${blur}px`}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="小数精度（precision）与前后缀（prefix / suffix）"
        description="内置定点舍入消除 0.1 + 0.2 浮点漂移，适合金额、比例与配额设置。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassInputNumber } from "@glassmorphic-ui/react"

export function PrecisionInputNumberDemo() {
  const [price, setPrice] = useState<number | null>(19.5)
  return (
    <GlassInputNumber
      label="节点单价"
      prefix="¥"
      suffix="/月"
      value={price}
      onValueChange={setPrice}
      min={0}
      step={0.5}
      precision={2}
    />
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 360 }}>
          <GlassInputNumber
            label="节点单价"
            prefix="¥"
            suffix="/月"
            value={price}
            onValueChange={setPrice}
            min={0}
            step={0.5}
            precision={2}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（size）与隐藏步进按钮（controls={false}）"
        description="提供 sm / md / lg 三档高度，关闭 controls 可作为纯数字输入使用。"
        backdrop={backdrop}
        code={`import { GlassInputNumber } from "@glassmorphic-ui/react"

export function InputNumberSizesDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <GlassInputNumber label="小尺寸（sm）" size="sm" defaultValue={8} />
      <GlassInputNumber label="中尺寸（md）" size="md" defaultValue={16} />
      <GlassInputNumber label="大尺寸（lg）" size="lg" defaultValue={32} />
      <GlassInputNumber label="无步进按钮" defaultValue={1024} controls={false} suffix="MB" />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 360 }}>
          <GlassInputNumber label="小尺寸（sm）" size="sm" defaultValue={8} />
          <GlassInputNumber label="中尺寸（md）" size="md" defaultValue={16} />
          <GlassInputNumber label="大尺寸（lg）" size="lg" defaultValue={32} />
          <GlassInputNumber label="无步进按钮" defaultValue={1024} controls={false} suffix="MB" />
        </div>
      </DemoCase>

      <DemoCase
        title="错误校验（error）、只读（readOnly）与禁用（disabled）"
        description="error 会自动标注 aria-invalid 并以 role='alert' 宣告错误原因。"
        backdrop={backdrop}
        code={`import { GlassInputNumber } from "@glassmorphic-ui/react"

export function InputNumberStatesDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <GlassInputNumber label="并发上限" defaultValue={0} min={1} error="并发上限至少为 1" />
      <GlassInputNumber label="配额（只读）" defaultValue={50} readOnly suffix="个" />
      <GlassInputNumber label="已锁定数值" defaultValue={10} disabled />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 360 }}>
          <GlassInputNumber label="并发上限" defaultValue={0} min={1} error="并发上限至少为 1" />
          <GlassInputNumber label="配额（只读）" defaultValue={50} readOnly suffix="个" />
          <GlassInputNumber label="已锁定数值" defaultValue={10} disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function SpinDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [loading, setLoading] = useState(true)
  const [delayed, setDelayed] = useState(false)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="三档尺寸（sm / md / lg）"
        description="根据承载区域选择合适大小的指示环，自动提供 role='status'。"
        backdrop={backdrop}
        code={`import { GlassSpin } from "@glassmorphic-ui/react"

export function SpinSizesDemo() {
  return (
    <div style={{ display: "flex", gap: 28, alignItems: "center", flexWrap: "wrap" }}>
      <GlassSpin size="sm" />
      <GlassSpin size="md" />
      <GlassSpin size="lg" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 28 }}>
          <GlassSpin size="sm" />
          <GlassSpin size="md" />
          <GlassSpin size="lg" />
        </div>
      </DemoCase>

      <DemoCase
        title="色调（tone）与提示文案（tip）"
        description="支持 accent 强调色与 neutral 中性色，配合 tip 清晰传达当前加载动作。"
        backdrop={backdrop}
        code={`import { GlassSpin } from "@glassmorphic-ui/react"

export function SpinToneTipDemo() {
  return (
    <div style={{ display: "flex", gap: 36, alignItems: "center", flexWrap: "wrap" }}>
      <GlassSpin tone="accent" tip="加载材质配置…" />
      <GlassSpin tone="neutral" tip="同步边缘节点…" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ gap: 36 }}>
          <GlassSpin tone="accent" tip="加载材质配置…" />
          <GlassSpin tone="neutral" tip="同步边缘节点…" />
        </div>
      </DemoCase>

      <DemoCase
        title="容器毛玻璃遮罩（spinning + children）"
        description="包裹任意数据卡片或表单区，spinning=true 时自动施加 aria-busy 与柔化遮罩层。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCard, GlassSpin, GlassSwitch } from "@glassmorphic-ui/react"

export function SpinOverlayDemo() {
  const [loading, setLoading] = useState(true)

  return (
    <div style={{ display: "grid", gap: 14, width: "100%" }}>
      <GlassSwitch label="开启容器遮罩" checked={loading} onCheckedChange={setLoading} />
      <GlassSpin spinning={loading} tip="正在刷新集群指标…">
        <GlassCard variant="thick">
          <strong>边缘集群 eu-central-1</strong>
          <p style={{ margin: "8px 0 0", opacity: 0.78 }}>
            当前共 24 个在线实例，平均首屏响应 142ms，全部满足 99.98% SLA。
          </p>
        </GlassCard>
      </GlassSpin>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSwitch label="开启容器遮罩" checked={loading} onCheckedChange={setLoading} />
          <GlassSpin spinning={loading} tip="正在刷新集群指标…">
            <GlassCard variant="thick">
              <strong>边缘集群 eu-central-1</strong>
              <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: 13 }}>
                当前共 24 个在线实例，平均首屏响应 142ms，全部满足 99.98% SLA。
              </p>
            </GlassCard>
          </GlassSpin>
        </div>
      </DemoCase>

      <DemoCase
        title="延迟显示防闪烁（delay）"
        description="设置 delay（如 500ms）后，仅当请求耗时超过阈值才出现加载遮罩，避免极快响应闪烁。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCard, GlassSpin, GlassSwitch } from "@glassmorphic-ui/react"

export function SpinDelayDemo() {
  const [loading, setLoading] = useState(false)
  return (
    <div style={{ display: "grid", gap: 12, width: "100%" }}>
      <GlassSwitch label="触发 500ms 延迟加载" checked={loading} onCheckedChange={setLoading} />
      <GlassSpin spinning={loading} delay={500} tip="已超过 500ms，展示加载态…">
        <GlassCard variant="regular">快速关闭开关不会出现闪烁，保持开启 500ms 后显示加载遮罩。</GlassCard>
      </GlassSpin>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSwitch label="触发 500ms 延迟加载" checked={delayed} onCheckedChange={setDelayed} />
          <GlassSpin spinning={delayed} delay={500} tip="已超过 500ms，展示加载态…">
            <GlassCard variant="regular">快速关闭开关不会出现闪烁，保持开启 500ms 后显示加载遮罩。</GlassCard>
          </GlassSpin>
        </div>
      </DemoCase>
    </div>
  )
}

export function StatisticDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [loading, setLoading] = useState(false)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="千分位格式化、小数精度（precision）与前后缀"
        description="自动格式化数字并使用 tabular-nums 等宽字体，支持自定义 groupSeparator、prefix 与 suffix。"
        backdrop={backdrop}
        code={`import { GlassStatistic } from "@glassmorphic-ui/react"

export function FormattedStatisticDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
      <GlassStatistic title="总调用次数" value={2849120} />
      <GlassStatistic title="月度营收" prefix="¥" value={89420.5} precision={2} />
      <GlassStatistic title="平均响应时间" value={42.6} precision={1} suffix="ms" groupSeparator="" />
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, width: '100%' }}>
          <GlassStatistic title="总调用次数" value={2849120} />
          <GlassStatistic title="月度营收" prefix="¥" value={89420.5} precision={2} />
          <GlassStatistic title="平均响应时间" value={42.6} precision={1} suffix="ms" groupSeparator="" />
        </div>
      </DemoCase>

      <DemoCase
        title="三种趋势徽章（up / down / flat）与底部说明"
        description="同时提供语义色与方向箭头（↑/↓/→），确保色弱用户也能准确识别指标走势。"
        backdrop={backdrop}
        code={`import { GlassStatistic } from "@glassmorphic-ui/react"

export function TrendStatisticDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
      <GlassStatistic title="月活开发者" value={128460} trend="up" trendLabel="+14.2%" description="较上月新增 15,980 人" />
      <GlassStatistic title="错误率" value={0.18} precision={2} suffix="%" trend="down" trendLabel="-0.09%" description="回滚后持续下降" />
      <GlassStatistic title="SLA 达标率" value="99.98%" trend="flat" trendLabel="持平" description="连续 30 天稳定运行" />
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, width: '100%' }}>
          <GlassStatistic title="月活开发者" value={128460} trend="up" trendLabel="+14.2%" description="较上月新增 15,980 人" />
          <GlassStatistic title="错误率" value={0.18} precision={2} suffix="%" trend="down" trendLabel="-0.09%" description="回滚后持续下降" />
          <GlassStatistic title="SLA 达标率" value="99.98%" trend="flat" trendLabel="持平" description="连续 30 天稳定运行" />
        </div>
      </DemoCase>

      <DemoCase
        title="材质变体（variant）与三档尺寸（size）"
        description="支持 regular / thick / solid 玻璃卡片表面；在已有卡片内部使用时传 variant='plain' 避免多余玻璃嵌套。"
        backdrop={backdrop}
        code={`import { GlassStatistic } from "@glassmorphic-ui/react"

export function StatisticVariantsDemo() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14 }}>
      <GlassStatistic title="紧凑（sm / regular）" value={482} size="sm" variant="regular" />
      <GlassStatistic title="标准（md / thick）" value={1280} size="md" variant="thick" />
      <GlassStatistic title="强调（lg / solid）" value={96.4} suffix="%" size="lg" variant="solid" />
      <GlassStatistic title="无外框（plain）" value="24/24" variant="plain" />
    </div>
  )
}`}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 14, width: '100%' }}>
          <GlassStatistic title="紧凑（sm / regular）" value={482} size="sm" variant="regular" />
          <GlassStatistic title="标准（md / thick）" value={1280} size="md" variant="thick" />
          <GlassStatistic title="强调（lg / solid）" value={96.4} suffix="%" size="lg" variant="solid" />
          <GlassStatistic title="无外框（plain）" value="24/24" variant="plain" />
        </div>
      </DemoCase>

      <DemoCase
        title="骨架加载态（loading）"
        description="数据刷新期间自动切换为 GlassSkeleton 占位，防止数字闪烁与布局跳动。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassStatistic } from "@glassmorphic-ui/react"

export function StatisticLoadingDemo() {
  const [loading, setLoading] = useState(false)
  return (
    <div style={{ display: "grid", gap: 14, width: "100%" }}>
      <GlassButton size="sm" onClick={() => setLoading((v) => !v)}>
        {loading ? "结束加载" : "模拟骨架加载"}
      </GlassButton>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
        <GlassStatistic title="活跃连接" value={3842} loading={loading} description="实时 WebSocket 会话" />
        <GlassStatistic title="带宽吞吐" value={640.2} suffix="Mbps" loading={loading} description="边缘 CDN 出口" />
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div>
            <GlassButton size="sm" onClick={() => setLoading((v) => !v)}>
              {loading ? '结束加载' : '模拟骨架加载'}
            </GlassButton>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14, width: '100%' }}>
            <GlassStatistic title="活跃连接" value={3842} loading={loading} description="实时 WebSocket 会话" />
            <GlassStatistic title="带宽吞吐" value={640.2} suffix="Mbps" loading={loading} description="边缘 CDN 出口" />
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function DescriptionsDemos({ backdrop }: { backdrop: StageBackdrop }) {
  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础详情列表、标题插槽（extra）与跨列（span）"
        description="使用原生 dl / dt / dd 语义呈现键值元信息，通过 columns 与 item.span 控制列布局。"
        backdrop={backdrop}
        code={`import { GlassDescriptions, GlassTag } from "@glassmorphic-ui/react"

export function BasicDescriptionsDemo() {
  return (
    <GlassDescriptions
      title="发布环境配置"
      extra={<GlassTag tone="success">已就绪</GlassTag>}
      columns={2}
      items={[
        { key: "pkg", label: "组件包", value: "@glassmorphic-ui/react" },
        { key: "ver", label: "版本", value: "v0.1.0" },
        { key: "runtime", label: "运行时", value: "React 18+ / Next.js 16" },
        { key: "a11y", label: "降级策略", value: "prefers-reduced-transparency" },
        { key: "note", label: "发布说明", value: "零运行时外部依赖，所有公开组件均声明 'use client' 并支持 forwardRef。", span: 2 },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassDescriptions
            title="发布环境配置"
            extra={<GlassTag tone="success">已就绪</GlassTag>}
            columns={2}
            items={[
              { key: 'pkg', label: '组件包', value: '@glassmorphic-ui/react' },
              { key: 'ver', label: '版本', value: 'v0.1.0' },
              { key: 'runtime', label: '运行时', value: 'React 18+ / Next.js 16' },
              { key: 'a11y', label: '降级策略', value: 'prefers-reduced-transparency' },
              { key: 'note', label: '发布说明', value: "零运行时外部依赖，所有公开组件均声明 'use client' 并支持 forwardRef。", span: 2 },
            ]}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="带边框表格模式（bordered）与水平布局"
        description="开启 bordered 后标签列呈现独立衬底，适合展示密集的配置参数或订单快照。"
        backdrop={backdrop}
        code={`import { GlassDescriptions } from "@glassmorphic-ui/react"

export function BorderedHorizontalDemo() {
  return (
    <GlassDescriptions
      title="SSL 证书信息"
      bordered
      columns={2}
      items={[
        { key: "domain", label: "绑定域名", value: "docs.glassmorphic-ui.dev" },
        { key: "issuer", label: "签发机构", value: "Let's Encrypt R11" },
        { key: "algo", label: "加密算法", value: "ECDSA P-256" },
        { key: "expire", label: "过期时间", value: "2027-03-20" },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassDescriptions
            title="SSL 证书信息"
            bordered
            columns={2}
            items={[
              { key: 'domain', label: '绑定域名', value: 'docs.glassmorphic-ui.dev' },
              { key: 'issuer', label: '签发机构', value: "Let's Encrypt R11" },
              { key: 'algo', label: '加密算法', value: 'ECDSA P-256' },
              { key: 'expire', label: '过期时间', value: '2027-03-20' },
            ]}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="垂直布局（layout='vertical'）、三列与紧凑尺寸（size='sm'）"
        description="标签与值上下排列，在多列展示长字符串时比水平模式更不易拥挤。"
        backdrop={backdrop}
        code={`import { GlassDescriptions } from "@glassmorphic-ui/react"

export function VerticalBorderedDemo() {
  return (
    <GlassDescriptions
      title="集群节点明细"
      bordered
      layout="vertical"
      size="sm"
      columns={3}
      items={[
        { key: "region", label: "部署区域", value: "ap-east-1 (香港)" },
        { key: "cpu", label: "CPU 使用率", value: "34.2%" },
        { key: "mem", label: "内存占用", value: "6.4 GB / 16 GB" },
        { key: "endpoint", label: "网关地址", value: "https://edge-hk.glass-cloud.internal", span: 3 },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%' }}>
          <GlassDescriptions
            title="集群节点明细"
            bordered
            layout="vertical"
            size="sm"
            columns={3}
            items={[
              { key: 'region', label: '部署区域', value: 'ap-east-1 (香港)' },
              { key: 'cpu', label: 'CPU 使用率', value: '34.2%' },
              { key: 'mem', label: '内存占用', value: '6.4 GB / 16 GB' },
              { key: 'endpoint', label: '网关地址', value: 'https://edge-hk.glass-cloud.internal', span: 3 },
            ]}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="无外框嵌入模式（variant='plain'）"
        description="在 GlassModal、GlassSheet 或 GlassCard 内部使用时设置 variant='plain' 避免多余玻璃叠加。"
        backdrop={backdrop}
        code={`import { GlassCard, GlassDescriptions } from "@glassmorphic-ui/react"

export function PlainDescriptionsDemo() {
  return (
    <GlassCard variant="thick">
      <GlassDescriptions
        variant="plain"
        columns={1}
        size="sm"
        items={[
          { key: "owner", label: "负责人", value: "Alice Lin" },
          { key: "branch", label: "部署分支", value: "master" },
          { key: "commit", label: "最近提交", value: "4bbcc9f · fix pnpm-workspace" },
        ]}
      />
    </GlassCard>
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 460 }}>
          <GlassCard variant="thick">
            <GlassDescriptions
              variant="plain"
              columns={1}
              size="sm"
              items={[
                { key: 'owner', label: '负责人', value: 'Alice Lin' },
                { key: 'branch', label: '部署分支', value: 'master' },
                { key: 'commit', label: '最近提交', value: '4bbcc9f · fix pnpm-workspace' },
              ]}
            />
          </GlassCard>
        </div>
      </DemoCase>
    </div>
  )
}
