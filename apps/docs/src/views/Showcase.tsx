'use client'

import { useState } from 'react'
import {
  GlassAlert,
  GlassAvatar,
  GlassAvatarGroup,
  GlassButton,
  GlassCard,
  GlassCollapse,
  GlassDescriptions,
  GlassDivider,
  GlassInput,
  GlassMenu,
  GlassPopconfirm,
  GlassProgress,
  GlassSegmented,
  GlassSelect,
  GlassSlider,
  GlassSpace,
  GlassSpin,
  GlassStatistic,
  GlassSwitch,
  GlassTable,
  GlassTag,
  GlassText,
  GlassTextarea,
  GlassTimeline,
  useGlassToast,
} from '@glassmorphic-ui/react'

type ServiceRow = {
  id: string
  service: string
  region: string
  latency: number
  status: 'healthy' | 'degraded'
}

const SERVICES: ServiceRow[] = [
  { id: 'edge-1', service: 'Edge Material CDN', region: 'ap-east-1', latency: 18, status: 'healthy' },
  { id: 'auth-2', service: 'Session Gateway', region: 'us-west-2', latency: 42, status: 'healthy' },
  { id: 'render-3', service: 'SSR Preview Pool', region: 'eu-central-1', latency: 114, status: 'degraded' },
  { id: 'tokens-4', service: 'Token Registry API', region: 'ap-east-1', latency: 26, status: 'healthy' },
]

function DashboardTemplate() {
  const toast = useGlassToast()
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    window.setTimeout(() => {
      setRefreshing(false)
      toast.show({ title: '集群指标已刷新', tone: 'success' })
    }, 650)
  }

  const columns = [
    { key: 'service', title: '服务节点', dataIndex: 'service' as const, sorter: (a: ServiceRow, b: ServiceRow) => a.service.localeCompare(b.service) },
    { key: 'region', title: '区域', dataIndex: 'region' as const },
    {
      key: 'latency',
      title: 'P95 延迟',
      dataIndex: 'latency' as const,
      align: 'right' as const,
      sorter: (a: ServiceRow, b: ServiceRow) => a.latency - b.latency,
      render: (value: unknown) => `${value} ms`,
    },
    {
      key: 'status',
      title: '状态',
      dataIndex: 'status' as const,
      render: (value: unknown) => (
        <GlassTag size="sm" tone={value === 'healthy' ? 'success' : 'warning'}>
          {value === 'healthy' ? '正常' : '波动'}
        </GlassTag>
      ),
    },
  ]

  return (
    <div className="showcase-grid">
      <div className="showcase-topbar">
        <div>
          <GlassText as="h2" variant="heading">Glass Cloud 控制台</GlassText>
          <GlassText tone="muted" variant="caption">遵循“最多两层玻璃嵌套”：外层画布 + thick 数据卡片 + 内部实色/控件层</GlassText>
        </div>
        <GlassSpace>
          <GlassAvatarGroup max={3} size="sm">
            <GlassAvatar name="Alice Lin" status="online" size="sm" />
            <GlassAvatar name="Bob Chen" status="busy" size="sm" />
            <GlassAvatar name="Clara Wu" size="sm" />
            <GlassAvatar name="David Zhou" size="sm" />
          </GlassAvatarGroup>
          <GlassButton size="sm" onClick={handleRefresh} loading={refreshing}>刷新指标</GlassButton>
          <GlassPopconfirm
            title="重启已选中的服务节点？"
            description="滚动重启预计耗时 15 秒，期间自动切换至健康副本。"
            okText="确认重启"
            okDanger
            onConfirm={() => {
              toast.show({
                title: selectedIds.length ? `已下发重启：${selectedIds.length} 个节点` : '已下发全集群滚动重启',
                tone: 'success',
              })
            }}
          >
            <GlassButton size="sm" variant="filled">触发滚动重启</GlassButton>
          </GlassPopconfirm>
        </GlassSpace>
      </div>

      <GlassAlert tone="info" title="实时监控已连接">
        当前工作区开启了自动降级策略：当用户系统启用“降低透明度”时，仪表盘卡片会自动切至高对比实底。
      </GlassAlert>

      <div className="showcase-kpi-row">
        <GlassStatistic
          title="活跃节点"
          value="24 / 24"
          trend="up"
          trendLabel="99.98% SLA"
          loading={refreshing}
          description="全部边缘节点心跳正常"
        />
        <GlassStatistic
          title="平均首屏渲染"
          value={142}
          suffix="ms"
          trend="down"
          trendLabel="-11.2%"
          loading={refreshing}
          description="Next.js 16 静态预渲染加速"
        />
        <GlassStatistic
          title="待处理告警"
          value={1}
          trend="flat"
          trendLabel="eu-central-1"
          loading={refreshing}
          description="欧洲中部节点延迟偏高"
        />
      </div>

      <GlassSpin spinning={refreshing} tip="拉取实时节点状态…">
        <GlassCard variant="thick" size="md">
          <div className="demo-stack">
            <GlassProgress label="v0.2 灰度发布进度" value={76} tone="info" formatValue={(v) => `${v}%`} />
            <GlassTable
              columns={columns}
              dataSource={SERVICES}
              rowKey="id"
              rowSelection={{ selectedRowKeys: selectedIds, onChange: (keys) => setSelectedIds(keys) }}
              pagination={false}
              size="sm"
            />
          </div>
        </GlassCard>
      </GlassSpin>

      <div className="showcase-lower-grid">
        <GlassDescriptions
          title="集群运行概览"
          bordered
          size="sm"
          columns={2}
          items={[
            { key: 'ver', label: '组件库版本', value: 'v0.1.0 (59 API)' },
            { key: 'region', label: '主集群区域', value: 'ap-east-1' },
            { key: 'fallback', label: '降级策略', value: 'prefers-reduced-transparency' },
            { key: 'audit', label: '最近巡检', value: '34 / 34 视觉断言通过' },
          ]}
        />
        <GlassCard variant="thick" size="md">
          <GlassText as="h3" variant="label" tone="muted" style={{ marginBottom: 12, display: 'block' }}>最近发布轨迹</GlassText>
          <GlassTimeline
            compact
            items={[
              { key: 't1', tone: 'success', time: '14:20', title: '灰度放量至 76%', description: '核心组件包构建与校验通过' },
              { key: 't2', tone: 'accent', time: '13:55', title: '同步动态 Token 覆写链', description: 'Portal 与主题定制器保持实时一致' },
              { key: 't3', tone: 'warning', time: '13:10', title: 'eu-central-1 延迟告警', description: '已自动开启边缘副本分流' },
            ]}
          />
        </GlassCard>
      </div>
    </div>
  )
}

function SettingsTemplate() {
  const toast = useGlassToast()
  const [section, setSection] = useState('general')
  const [workspaceName, setWorkspaceName] = useState('Glassmorphic Studio')
  const [summary, setSummary] = useState('用于设计系统原型验证与组件评审的协作空间。')
  const [region, setRegion] = useState('ap-east')
  const [motionEnabled, setMotionEnabled] = useState(true)
  const [blurLevel, setBlurLevel] = useState(24)

  return (
    <div className="showcase-settings">
      <aside className="showcase-settings-nav">
        <GlassMenu
          selectedKey={section}
          onSelect={setSection}
          ariaLabel="设置分区"
          items={[
            { key: 'general', label: '常规设置', icon: '⚙' },
            { key: 'material', label: '材质与动效', icon: '◈' },
            { key: 'security', label: '安全与权限', icon: '🔒' },
          ]}
        />
      </aside>
      <GlassCard variant="thick" size="lg" style={{ minWidth: 0 }}>
        <div className="demo-stack">
          <div>
            <GlassText as="h2" variant="heading">工作区设置</GlassText>
            <GlassText tone="muted" variant="caption">分区：{section === 'general' ? '常规设置' : section === 'material' ? '材质与动效' : '安全与权限'}</GlassText>
          </div>
          <GlassInput label="工作区名称" required value={workspaceName} onChange={(e) => setWorkspaceName(e.target.value)} />
          <GlassTextarea label="空间简介" value={summary} onChange={(e) => setSummary(e.target.value)} maxLength={120} showCount autoResize rows={2} />
          <GlassSelect
            label="默认部署区域"
            value={region}
            onChange={setRegion}
            options={[
              { value: 'ap-east', label: '亚太东区（东京 / 新加坡）' },
              { value: 'us-west', label: '美西节点（俄勒冈）' },
              { value: 'eu-central', label: '欧洲中部（法兰克福）' },
            ]}
          />
          <GlassDivider spacing="sm" />
          <GlassSwitch label="启用微交互过渡动画" checked={motionEnabled} onCheckedChange={setMotionEnabled} />
          <GlassSlider label="推荐面板模糊半径" min={8} max={40} value={blurLevel} onValueChange={setBlurLevel} formatValue={(v) => `${v}px`} />
          <GlassCollapse
            size="sm"
            items={[
              {
                key: 'advanced',
                header: '高级降级与无障碍策略',
                content: '在低性能设备或系统开启 prefers-reduced-transparency 时，所有玻璃面板自动切换为实色背景并保留 44px 触控区域。',
              },
            ]}
          />
          <div className="demo-row" style={{ justifyContent: 'space-between', paddingTop: 8 }}>
            <GlassPopconfirm
              title="确认归档当前工作区？"
              description="归档后成员将变为只读状态，可在 30 天内恢复。"
              okText="确认归档"
              okDanger
              onConfirm={() => { toast.show({ title: `已归档工作区：${workspaceName}`, tone: 'warning' }) }}
            >
              <GlassButton variant="ghost" danger>归档工作区</GlassButton>
            </GlassPopconfirm>
            <GlassButton
              variant="filled"
              onClick={() => { toast.show({ title: '工作区设置已保存', description: `${workspaceName} · ${region}`, tone: 'success' }) }}
            >
              保存更改
            </GlassButton>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}

export function Showcase() {
  const [template, setTemplate] = useState('dashboard')

  return (
    <article className="doc-page">
      <p className="eyebrow">SHOWCASE</p>
      <h1>真实场景组合模板</h1>
      <p className="lead">基于现有组件拼装的完整交互界面，示范多层玻璃嵌套约束、高对比阅读衬底与表单反馈闭环。可搭配右上角「主题定制」实时换肤。</p>

      <div style={{ marginTop: 24, marginBottom: 20 }}>
        <GlassSegmented
          value={template}
          onChange={setTemplate}
          ariaLabel="选择场景模板"
          options={[
            { value: 'dashboard', label: 'SaaS 控制台仪表盘', icon: '⊞' },
            { value: 'settings', label: '工作区设置中心', icon: '⚙' },
          ]}
        />
      </div>

      <div className="showcase-canvas demo-stage-canvas-vibrant">
        {template === 'dashboard' ? <DashboardTemplate /> : <SettingsTemplate />}
      </div>
    </article>
  )
}
