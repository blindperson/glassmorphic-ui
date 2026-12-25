'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassCard,
  GlassCheckbox,
  GlassCheckboxGroup,
  GlassColorPicker,
  GlassInput,
  GlassRadio,
  GlassRadioGroup,
  GlassSelect,
  GlassSlider,
  GlassSwitch,
  GlassTag,
  GlassUpload,
  useGlassToast,
  type GlassSelectOption,
  type GlassUploadFile,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function InputDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [nickname, setNickname] = useState('Glass Studio')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')
  const [password, setPassword] = useState('Glass2026!')
  const [showPassword, setShowPassword] = useState(false)
  const [domain, setDomain] = useState('design-system')
  const toast = useGlassToast()

  const validateEmail = (val: string) => {
    if (!val.trim()) return '请输入邮箱地址。'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())) return '邮箱格式不正确，需包含 @ 与有效域名。'
    return ''
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础受控输入与 hint 说明"
        description="label 与 hint 自动通过 htmlFor 和 aria-describedby 关联，受控 value / onChange 可实时同步输入值。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput, GlassTag } from "@glassmorphic-ui/react"

export function BasicInputDemo() {
  const [nickname, setNickname] = useState("Glass Studio")

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <GlassInput
        label="工作区名称"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
        placeholder="输入你的团队或项目名称"
        hint="将显示在文档顶栏与分享卡片中，建议 2-24 个字符。"
      />
      <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
        <GlassTag tone="accent">当前值：{nickname || "（空）"}</GlassTag>
        <GlassButton size="sm" variant="ghost" onClick={() => setNickname("")}>清空</GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput
            label="工作区名称"
            value={nickname}
            onChange={(event) => setNickname(event.target.value)}
            placeholder="输入你的团队或项目名称"
            hint="将显示在文档顶栏与分享卡片中，建议 2-24 个字符。"
          />
          <div className="demo-row">
            <GlassTag tone="accent">当前值：{nickname || '（空）'}（{nickname.length} 字）</GlassTag>
            <GlassButton size="sm" variant="ghost" onClick={() => setNickname('')}>清空</GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="实时表单校验（error 与 aria-invalid）"
        description="传入 error 自动渲染 role='alert' 告警文案并设置 aria-invalid='true'；也可直接透传 aria-invalid 标记异常。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput, GlassTag } from "@glassmorphic-ui/react"

export function InputValidationDemo() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  const validate = (val: string) => {
    if (!val.trim()) return "请输入邮箱地址。"
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(val.trim())) return "邮箱格式不正确，需包含 @ 与有效域名。"
    return ""
  }

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <GlassInput
        label="接收通知邮箱"
        type="email"
        required
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          if (error) setError(validate(e.target.value))
        }}
        onBlur={() => setError(validate(email))}
        hint="仅用于发送组件库版本发布通知。"
        error={error}
        placeholder="you@example.com"
      />
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <GlassButton size="sm" variant="filled" onClick={() => setError(validate(email))}>
          校验邮箱
        </GlassButton>
        {!error && email && <GlassTag tone="success">校验通过</GlassTag>}
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput
            label="接收通知邮箱"
            type="email"
            required
            value={email}
            onChange={(event) => {
              const next = event.target.value
              setEmail(next)
              if (emailError) setEmailError(validateEmail(next))
            }}
            onBlur={() => setEmailError(validateEmail(email))}
            hint="仅用于发送组件库版本发布通知。"
            error={emailError}
            placeholder="you@example.com"
          />
          <div className="demo-row">
            <GlassButton size="sm" variant="filled" onClick={() => setEmailError(validateEmail(email))}>
              校验邮箱
            </GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => { setEmail('bad-email'); setEmailError(validateEmail('bad-email')) }}>
              填入非法示例
            </GlassButton>
            {emailError === '' && email.trim() !== '' && <GlassTag tone="success">校验通过</GlassTag>}
          </div>
          <GlassInput
            label="仅透传 aria-invalid 态"
            defaultValue="ERR-409-CONFLICT"
            aria-invalid="true"
            hint="无 error 文案时，也可通过原生 aria-invalid='true' 标记字段无效。"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（sm / md / lg）"
        description="提供 sm / md / lg 三档高度与字号，适配紧凑工具栏、常规表单与落地页搜索框。"
        backdrop={backdrop}
        code={`import { GlassInput } from "@glassmorphic-ui/react"

export function InputSizesDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <GlassInput size="sm" label="小尺寸（sm）" placeholder="适合紧凑表格筛选栏" />
      <GlassInput size="md" label="中尺寸（md · 默认）" placeholder="适合常规表单输入" />
      <GlassInput size="lg" label="大尺寸（lg）" placeholder="适合主搜索或强调入口" />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput size="sm" label="小尺寸（sm）" placeholder="适合紧凑表格筛选栏" />
          <GlassInput size="md" label="中尺寸（md · 默认）" placeholder="适合常规表单输入" />
          <GlassInput size="lg" label="大尺寸（lg）" placeholder="适合主搜索或强调入口" />
        </div>
      </DemoCase>

      <DemoCase
        title="前后缀（prefix / suffix）与密码显隐"
        description="prefix 与 suffix 渲染在统一玻璃边框容器内，支持搜索图标、协议/域名、货币单位以及配合外部开关的密码显隐。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput } from "@glassmorphic-ui/react"

export function InputAffixDemo() {
  const [domain, setDomain] = useState("design-system")
  const [password, setPassword] = useState("Glass2026!")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 440 }}>
      <GlassInput label="组件检索" prefix="🔍" placeholder="输入 GlassInput / GlassModal..." />
      <GlassInput
        label="自定义域名"
        prefix="https://"
        suffix=".glass.ui"
        value={domain}
        onChange={(e) => setDomain(e.target.value)}
      />
      <GlassInput label="年度预算" prefix="¥" suffix="CNY" type="number" defaultValue="12800" />
      <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
        <div style={{ flex: 1 }}>
          <GlassInput
            label="访问密钥"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            suffix={showPassword ? "明文" : "密文"}
          />
        </div>
        <GlassButton size="md" onClick={() => setShowPassword((prev) => !prev)}>
          {showPassword ? "隐藏" : "显示"}
        </GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 440 }}>
          <GlassInput label="组件检索" prefix="🔍" placeholder="输入 GlassInput / GlassModal..." />
          <GlassInput
            label="自定义域名"
            prefix="https://"
            suffix=".glass.ui"
            value={domain}
            onChange={(event) => setDomain(event.target.value)}
            hint={`访问地址：https://${domain || 'your-app'}.glass.ui`}
          />
          <GlassInput label="年度预算" prefix="¥" suffix="CNY" type="number" defaultValue="12800" />
          <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 240px' }}>
              <GlassInput
                label="访问密钥"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                suffix={showPassword ? '明文' : '密文'}
              />
            </div>
            <GlassButton size="md" onClick={() => setShowPassword((prev) => !prev)}>
              {showPassword ? '隐藏密钥' : '显示密钥'}
            </GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="required、readOnly 与 disabled 状态"
        description="required 在标签右侧自动渲染必填星号；readOnly 允许选中复制但禁止修改；disabled 彻底禁用交互。"
        backdrop={backdrop}
        code={`import { GlassInput } from "@glassmorphic-ui/react"

export function InputStatesDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <GlassInput label="项目代号" required placeholder="必填字段" hint="标签自动追加星号并同步原生 required 属性。" />
      <GlassInput
        label="只读 Token（readOnly）"
        value="gm_live_9f82c1a04d2e"
        readOnly
        hint="可聚焦并全选复制，但无法编辑内容。"
      />
      <GlassInput label="禁用标识（disabled）" value="gm-locked-01" disabled hint="已锁定，提交时不会包含在表单数据中。" />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput label="项目代号" required placeholder="必填字段" hint="标签自动追加星号并同步原生 required 属性。" />
          <GlassInput
            label="只读 Token（readOnly）"
            value="gm_live_9f82c1a04d2e"
            readOnly
            onFocus={(event) => event.currentTarget.select()}
            hint="点击即可全选复制，内容不可编辑。"
          />
          <div className="demo-row">
            <GlassButton
              size="sm"
              variant="ghost"
              onClick={() => toast.show({ title: '已复制只读 Token', description: 'gm_live_9f82c1a04d2e', tone: 'success' })}
            >
              模拟复制只读值
            </GlassButton>
          </div>
          <GlassInput label="禁用标识（disabled）" value="gm-locked-01" disabled hint="已锁定，不可聚焦与修改。" />
        </div>
      </DemoCase>

      <DemoCase
        title="一键清除（allowClear）、字数统计（showCount）、警告态与 Password / Search"
        description="内置 allowClear、showCount、status='warning' 以及 Ant Design 风格复合子组件 GlassInput.Password 与 GlassInput.Search。"
        backdrop={backdrop}
        code={`import { GlassInput } from "@glassmorphic-ui/react"

export function ExtendedInputDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 420 }}>
      <GlassInput label="项目别名" defaultValue="glassmorphic-ui" allowClear showCount maxLength={32} />
      <GlassInput label="并发阈值（warning）" defaultValue="95%" status="warning" hint="接近建议上限 90%，请注意水位" />
      <GlassInput.Password label="访问令牌" defaultValue="gm_secret_2026" allowClear />
      <GlassInput.Search label="检索组件" placeholder="输入关键词后按 Enter 或点击搜索" onSearch={(val) => console.log(val)} />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput label="项目别名" defaultValue="glassmorphic-ui" allowClear showCount maxLength={32} />
          <GlassInput label="并发阈值（warning）" defaultValue="95%" status="warning" hint="接近建议上限 90%，请注意水位" />
          <GlassInput.Password label="访问令牌" defaultValue="gm_secret_2026" allowClear />
          <GlassInput.Search
            label="检索组件"
            placeholder="输入关键词后按 Enter 或点击搜索"
            onSearch={(val) => toast.show({ title: `执行搜索：${val || '(空关键词)'}`, tone: 'info' })}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function SwitchDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [controlled, setControlled] = useState(true)
  const [sizeState, setSizeState] = useState(true)
  const [darkTrack, setDarkTrack] = useState(true)
  const [compactOn, setCompactOn] = useState(false)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控（checked）与非受控（defaultChecked）"
        description="原生 input[type='checkbox'][role='switch'] 语义，支持受控同步与非受控默认状态，键盘 Space 即可切换。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSwitch, GlassTag } from "@glassmorphic-ui/react"

export function ControlledSwitchDemo() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
        <GlassSwitch label="受控：启用环境光取色" checked={enabled} onCheckedChange={setEnabled} />
        <GlassSwitch label="非受控：自动保存草稿" defaultChecked />
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <GlassTag tone={enabled ? "accent" : "neutral"}>受控状态：{enabled ? "已开启" : "已关闭"}</GlassTag>
        <GlassButton size="sm" variant="ghost" onClick={() => setEnabled((prev) => !prev)}>
          外部反转
        </GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch label="受控：启用环境光取色" checked={controlled} onCheckedChange={setControlled} />
            <GlassSwitch label="非受控：自动保存草稿" defaultChecked />
          </div>
          <div className="demo-row">
            <GlassTag tone={controlled ? 'accent' : 'neutral'}>受控状态：{controlled ? '已开启' : '已关闭'}</GlassTag>
            <GlassButton size="sm" variant="ghost" onClick={() => setControlled((prev) => !prev)}>
              外部反转
            </GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（sm / md / lg）"
        description="支持 sm / md / lg 三档轨道与滑块尺寸，保持清晰的焦点环与 44px 有效触控热区。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSwitch } from "@glassmorphic-ui/react"

export function SwitchSizeDemo() {
  const [enabled, setEnabled] = useState(true)

  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
      <GlassSwitch label="小尺寸（sm）" size="sm" checked={enabled} onCheckedChange={setEnabled} />
      <GlassSwitch label="中尺寸（md）" size="md" checked={enabled} onCheckedChange={setEnabled} />
      <GlassSwitch label="大尺寸（lg）" size="lg" checked={enabled} onCheckedChange={setEnabled} />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassSwitch label="小尺寸（sm）" size="sm" checked={sizeState} onCheckedChange={setSizeState} />
          <GlassSwitch label="中尺寸（md）" size="md" checked={sizeState} onCheckedChange={setSizeState} />
          <GlassSwitch label="大尺寸（lg）" size="lg" checked={sizeState} onCheckedChange={setSizeState} />
        </div>
      </DemoCase>

      <DemoCase
        title="轨道内短文案（checkedLabel / uncheckedLabel）"
        description="在轨道内显示简短状态标识（1-3 字符），组件自动加宽轨道防止与圆形滑块重叠。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSwitch } from "@glassmorphic-ui/react"

export function SwitchTrackLabelDemo() {
  const [active, setActive] = useState(true)

  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
      <GlassSwitch
        label="中文标识"
        checked={active}
        onCheckedChange={setActive}
        checkedLabel="开"
        uncheckedLabel="关"
      />
      <GlassSwitch
        label="英文标识"
        defaultChecked={false}
        checkedLabel="ON"
        uncheckedLabel="OFF"
      />
      <GlassSwitch
        label="大尺寸主题切换"
        size="lg"
        defaultChecked
        checkedLabel="暗"
        uncheckedLabel="亮"
      />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassSwitch label="中文标识" checked={darkTrack} onCheckedChange={setDarkTrack} checkedLabel="开" uncheckedLabel="关" />
          <GlassSwitch label="英文标识" defaultChecked={false} checkedLabel="ON" uncheckedLabel="OFF" />
          <GlassSwitch label="大尺寸主题切换" size="lg" defaultChecked checkedLabel="暗" uncheckedLabel="亮" />
        </div>
      </DemoCase>

      <DemoCase
        title="禁用态与无可见标签（aria-label）"
        description="disabled 支持开启/关闭两种锁定态；不传 label 时务必通过 aria-label 提供读屏可访问名称。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSwitch, GlassTag } from "@glassmorphic-ui/react"

export function SwitchDisabledAndAriaDemo() {
  const [compact, setCompact] = useState(false)

  return (
    <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
      <GlassSwitch label="禁用（开启）" checked disabled />
      <GlassSwitch label="禁用（关闭）" checked={false} disabled />
      <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
        <GlassSwitch
          checked={compact}
          onCheckedChange={setCompact}
          checkedLabel="开"
          uncheckedLabel="关"
          aria-label="表格紧凑模式"
        />
        <GlassTag tone="neutral">无 label 紧凑开关：{compact ? "开启" : "关闭"}</GlassTag>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassSwitch label="禁用（开启）" checked disabled />
          <GlassSwitch label="禁用（关闭）" checked={false} disabled />
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <GlassSwitch
              checked={compactOn}
              onCheckedChange={setCompactOn}
              checkedLabel="开"
              uncheckedLabel="关"
              aria-label="表格紧凑模式"
            />
            <GlassTag tone="neutral">仅 aria-label：{compactOn ? '开启' : '关闭'}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="异步加载态（loading）"
        description="开启 loading 后滑块内呈现微旋转环并自动禁用交互与标为 aria-busy，适用于需请求接口确认的状态开关。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSwitch } from "@glassmorphic-ui/react"

export function AsyncSwitchDemo() {
  const [checked, setChecked] = useState(true)
  const [loading, setLoading] = useState(false)

  const handleToggle = (next: boolean) => {
    setLoading(true)
    setTimeout(() => {
      setChecked(next)
      setLoading(false)
    }, 600)
  }

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      <GlassSwitch label="点击模拟异步切换" checked={checked} loading={loading} onCheckedChange={handleToggle} />
      <GlassSwitch label="静态加载示例" checked loading />
    </div>
  )
}`}
      >
        <AsyncSwitchPreview />
      </DemoCase>
    </div>
  )
}

function AsyncSwitchPreview() {
  const [checked, setChecked] = useState(true)
  const [loading, setLoading] = useState(false)
  return (
    <div className="demo-row" style={{ gap: 20 }}>
      <GlassSwitch
        label="点击模拟异步切换"
        checked={checked}
        loading={loading}
        onCheckedChange={(next) => {
          setLoading(true)
          window.setTimeout(() => {
            setChecked(next)
            setLoading(false)
          }, 600)
        }}
      />
      <GlassSwitch label="静态加载示例" checked loading />
    </div>
  )
}

export function CheckboxDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const auditItems = ['Light 主题', 'Dark 主题', '降低透明度', '320px 窄屏']
  const [selected, setSelected] = useState<string[]>(['Light 主题', 'Dark 主题'])
  const [groupDir, setGroupDir] = useState<'horizontal' | 'vertical'>('horizontal')
  const [channels, setChannels] = useState<string[]>(['email', 'webhook'])
  const [features, setFeatures] = useState<string[]>(['ssr', 'a11y'])

  const allChecked = selected.length === auditItems.length
  const indeterminate = selected.length > 0 && !allChecked

  return (
    <div className="demo-case-list">
      <DemoCase
        title="全选与半选（indeterminate）联动"
        description="indeterminate 会同步到底层原生 input.indeterminate 属性，适用于批量勾选与权限树场景。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCheckbox, GlassTag } from "@glassmorphic-ui/react"

const items = ["Light 主题", "Dark 主题", "降低透明度", "320px 窄屏"]

export function IndeterminateCheckboxDemo() {
  const [selected, setSelected] = useState(["Light 主题", "Dark 主题"])
  const allChecked = selected.length === items.length
  const indeterminate = selected.length > 0 && !allChecked

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <GlassCheckbox
        label="全选验收清单"
        checked={allChecked}
        indeterminate={indeterminate}
        onCheckedChange={(next) => setSelected(next ? [...items] : [])}
      />
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", paddingLeft: 20 }}>
        {items.map((item) => (
          <GlassCheckbox
            key={item}
            label={item}
            checked={selected.includes(item)}
            onCheckedChange={(next) =>
              setSelected((prev) => (next ? [...prev, item] : prev.filter((x) => x !== item)))
            }
          />
        ))}
      </div>
      <GlassTag tone="accent">已勾选 {selected.length} / {items.length}</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassCheckbox
            label="全选验收清单"
            checked={allChecked}
            indeterminate={indeterminate}
            onCheckedChange={(next) => setSelected(next ? [...auditItems] : [])}
          />
          <div className="demo-row" style={{ paddingLeft: 18 }}>
            {auditItems.map((item) => (
              <GlassCheckbox
                key={item}
                label={item}
                checked={selected.includes(item)}
                onCheckedChange={(next) =>
                  setSelected((prev) => (next ? [...prev, item] : prev.filter((x) => x !== item)))
                }
              />
            ))}
          </div>
          <div>
            <GlassTag tone={allChecked ? 'success' : 'accent'}>已勾选 {selected.length} / {auditItems.length}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（sm / md / lg）与禁用态"
        description="支持 sm / md / lg 尺寸以及禁用已选、禁用未选和禁用半选三种只读锁定态。"
        backdrop={backdrop}
        code={`import { GlassCheckbox } from "@glassmorphic-ui/react"

export function CheckboxSizeAndDisabledDemo() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <GlassCheckbox label="小尺寸（sm）" size="sm" defaultChecked />
        <GlassCheckbox label="中尺寸（md）" size="md" defaultChecked />
        <GlassCheckbox label="大尺寸（lg）" size="lg" defaultChecked />
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <GlassCheckbox label="禁用已选" checked disabled />
        <GlassCheckbox label="禁用未选" checked={false} disabled />
        <GlassCheckbox label="禁用半选" indeterminate disabled />
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassCheckbox label="小尺寸（sm）" size="sm" defaultChecked />
            <GlassCheckbox label="中尺寸（md）" size="md" defaultChecked />
            <GlassCheckbox label="大尺寸（lg）" size="lg" defaultChecked />
          </div>
          <div className="demo-row">
            <GlassCheckbox label="禁用已选" checked disabled />
            <GlassCheckbox label="禁用未选" checked={false} disabled />
            <GlassCheckbox label="禁用半选" indeterminate disabled />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="GlassCheckboxGroup 横向与纵向受控数组"
        description="GlassCheckboxGroup 使用原生 fieldset + legend 统一管理字符串数组值，支持 direction='horizontal' / 'vertical' 切换。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassCheckboxGroup, GlassTag } from "@glassmorphic-ui/react"

export function CheckboxGroupDirectionDemo() {
  const [direction, setDirection] = useState<"horizontal" | "vertical">("horizontal")
  const [channels, setChannels] = useState(["email", "webhook"])

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" variant={direction === "horizontal" ? "filled" : "tinted"} onClick={() => setDirection("horizontal")}>横向排列</GlassButton>
        <GlassButton size="sm" variant={direction === "vertical" ? "filled" : "tinted"} onClick={() => setDirection("vertical")}>纵向排列</GlassButton>
      </div>
      <GlassCheckboxGroup
        label="告警推送渠道"
        direction={direction}
        value={channels}
        onValueChange={setChannels}
        options={[
          { value: "email", label: "邮件通知" },
          { value: "webhook", label: "Webhook 回调" },
          { value: "sms", label: "短信告警" },
          { value: "pager", label: "值班电话（未开通）", disabled: true },
        ]}
      />
      <GlassTag tone="accent">已选：{channels.join("、") || "无"}</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant={groupDir === 'horizontal' ? 'filled' : 'tinted'} onClick={() => setGroupDir('horizontal')}>
              direction=&quot;horizontal&quot;
            </GlassButton>
            <GlassButton size="sm" variant={groupDir === 'vertical' ? 'filled' : 'tinted'} onClick={() => setGroupDir('vertical')}>
              direction=&quot;vertical&quot;
            </GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setChannels([])}>清空</GlassButton>
          </div>
          <GlassCheckboxGroup
            label="告警推送渠道"
            direction={groupDir}
            value={channels}
            onValueChange={setChannels}
            options={[
              { value: 'email', label: '邮件通知' },
              { value: 'webhook', label: 'Webhook 回调' },
              { value: 'sms', label: '短信告警' },
              { value: 'pager', label: '值班电话（未开通）', disabled: true },
            ]}
          />
          <div>
            <GlassTag tone="accent">已选数组：{channels.length ? channels.join(', ') : '[]'}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="GlassCheckboxGroup 卡片多选模式"
        description="设置 optionType='card' 并配合 description 与单项 disabled，快速构建玻璃卡片式功能勾选器。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCheckboxGroup, GlassTag } from "@glassmorphic-ui/react"

export function CheckboxGroupCardDemo() {
  const [features, setFeatures] = useState(["ssr", "a11y"])

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <GlassCheckboxGroup
        label="启用组件库能力"
        optionType="card"
        value={features}
        onValueChange={setFeatures}
        options={[
          { value: "ssr", label: "Next.js SSR", description: "全部组件标记 'use client' 边界" },
          { value: "a11y", label: "键盘与读屏", description: "完整 ARIA 语义、焦点环与跳过禁用项" },
          { value: "tokens", label: "动态 Token", description: "支持运行时主题变量切换与 CSS 导出" },
          { value: "legacy", label: "IE11 兼容模式", description: "已停止支持该旧版运行环境", disabled: true },
        ]}
      />
      <GlassTag tone="accent">已开启 {features.length} 项能力</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ width: '100%' }}>
          <GlassCheckboxGroup
            label="启用组件库能力"
            optionType="card"
            value={features}
            onValueChange={setFeatures}
            options={[
              { value: 'ssr', label: 'Next.js SSR', description: "全部组件标记 'use client' 边界" },
              { value: 'a11y', label: '键盘与读屏', description: '完整 ARIA 语义、焦点环与跳过禁用项' },
              { value: 'tokens', label: '动态 Token', description: '支持运行时主题变量切换与 CSS 导出' },
              { value: 'legacy', label: 'IE11 兼容模式', description: '已停止支持该旧版运行环境', disabled: true },
            ]}
          />
          <div>
            <GlassTag tone="accent">已开启：{features.join('、') || '无'}</GlassTag>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function RadioDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [plan, setPlan] = useState('daily')
  const [consent, setConsent] = useState('')
  const [consentSubmitted, setConsentSubmitted] = useState(true)
  const [surface, setSurface] = useState('thick')
  const [radioDir, setRadioDir] = useState<'horizontal' | 'vertical'>('vertical')

  const isConsentInvalid = consentSubmitted && consent !== 'agree'

  return (
    <div className="demo-case-list">
      <DemoCase
        title="原生互斥单选组与受控状态"
        description="使用原生 fieldset + legend 组织同 name 的 GlassRadio，键盘方向键切换选项并实时同步受控值。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassRadio, GlassTag } from "@glassmorphic-ui/react"

export function ControlledRadioDemo() {
  const [plan, setPlan] = useState("daily")

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <fieldset style={{ border: 0, padding: 0, margin: 0, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <legend style={{ fontWeight: 700, marginBottom: 8 }}>通知频率</legend>
        <GlassRadio name="plan" value="realtime" label="实时推送" checked={plan === "realtime"} onCheckedChange={(next) => next && setPlan("realtime")} />
        <GlassRadio name="plan" value="daily" label="每日摘要" checked={plan === "daily"} onCheckedChange={(next) => next && setPlan("daily")} />
        <GlassRadio name="plan" value="weekly" label="每周汇总" checked={plan === "weekly"} onCheckedChange={(next) => next && setPlan("weekly")} />
        <GlassRadio name="plan" value="never" label="从不" checked={plan === "never"} onCheckedChange={(next) => next && setPlan("never")} />
      </fieldset>
      <GlassTag tone="accent">当前选择：{plan}</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <fieldset className="gm-radio-demo">
            <legend>通知频率</legend>
            <GlassRadio name="notification-plan" value="realtime" label="实时推送" checked={plan === 'realtime'} onCheckedChange={(next) => { if (next) setPlan('realtime') }} />
            <GlassRadio name="notification-plan" value="daily" label="每日摘要" checked={plan === 'daily'} onCheckedChange={(next) => { if (next) setPlan('daily') }} />
            <GlassRadio name="notification-plan" value="weekly" label="每周汇总" checked={plan === 'weekly'} onCheckedChange={(next) => { if (next) setPlan('weekly') }} />
            <GlassRadio name="notification-plan" value="never" label="从不" checked={plan === 'never'} onCheckedChange={(next) => { if (next) setPlan('never') }} />
          </fieldset>
          <div>
            <GlassTag tone="accent">当前选择：{plan}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（sm / md / lg）与禁用态"
        description="提供 sm / md / lg 三档圆环尺寸，以及禁用已选与禁用未选状态。"
        backdrop={backdrop}
        code={`import { GlassRadio } from "@glassmorphic-ui/react"

export function RadioSizeAndDisabledDemo() {
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <GlassRadio name="radio-sizes" label="小尺寸（sm）" size="sm" defaultChecked />
        <GlassRadio name="radio-sizes" label="中尺寸（md）" size="md" />
        <GlassRadio name="radio-sizes" label="大尺寸（lg）" size="lg" />
      </div>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <GlassRadio name="radio-dis-checked" label="禁用已选" checked disabled />
        <GlassRadio name="radio-dis-unchecked" label="禁用未选" checked={false} disabled />
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassRadio name="radio-size-demo" label="小尺寸（sm）" size="sm" defaultChecked />
            <GlassRadio name="radio-size-demo" label="中尺寸（md）" size="md" />
            <GlassRadio name="radio-size-demo" label="大尺寸（lg）" size="lg" />
          </div>
          <div className="demo-row">
            <GlassRadio name="radio-dis-checked" label="禁用已选" checked disabled />
            <GlassRadio name="radio-dis-unchecked" label="禁用未选" checked={false} disabled />
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="校验错误态（aria-invalid）"
        description="透传 aria-invalid='true' 与 aria-describedby 即可展示危险态圆环并关联无障碍错误提示；选择合法项后自动解除告警。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassRadio, GlassTag } from "@glassmorphic-ui/react"

export function RadioValidationDemo() {
  const [consent, setConsent] = useState("")
  const isInvalid = consent !== "agree"

  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <GlassRadio
          name="release-consent"
          value="agree"
          label="已核对破坏性变更"
          checked={consent === "agree"}
          onCheckedChange={(next) => next && setConsent("agree")}
          aria-invalid={isInvalid || undefined}
          aria-describedby={isInvalid ? "radio-consent-error" : undefined}
        />
        <GlassRadio
          name="release-consent"
          value="skip"
          label="跳过检查（不允许）"
          checked={consent === "skip"}
          onCheckedChange={(next) => next && setConsent("skip")}
          aria-invalid={isInvalid || undefined}
          aria-describedby={isInvalid ? "radio-consent-error" : undefined}
        />
      </div>
      {isInvalid ? (
        <p id="radio-consent-error" role="alert">发布前必须勾选「已核对破坏性变更」。</p>
      ) : (
        <GlassTag tone="success">已满足发布前置条件</GlassTag>
      )}
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassRadio
              name="radio-consent-demo"
              value="agree"
              label="已核对破坏性变更"
              checked={consent === 'agree'}
              onCheckedChange={(next) => { if (next) setConsent('agree') }}
              aria-invalid={isConsentInvalid || undefined}
              aria-describedby={isConsentInvalid ? 'radio-demo-error' : undefined}
            />
            <GlassRadio
              name="radio-consent-demo"
              value="skip"
              label="跳过检查（不允许）"
              checked={consent === 'skip'}
              onCheckedChange={(next) => { if (next) setConsent('skip') }}
              aria-invalid={isConsentInvalid || undefined}
              aria-describedby={isConsentInvalid ? 'radio-demo-error' : undefined}
            />
            <GlassButton size="sm" variant="ghost" onClick={() => { setConsent(''); setConsentSubmitted(true) }}>
              重置校验
            </GlassButton>
          </div>
          {isConsentInvalid ? (
            <p id="radio-demo-error" className="demo-error" role="alert">发布前必须选择「已核对破坏性变更」。</p>
          ) : (
            <div><GlassTag tone="success">已满足发布前置条件</GlassTag></div>
          )}
        </div>
      </DemoCase>

      <DemoCase
        title="GlassRadioGroup 纵向与卡片单选模式"
        description="GlassRadioGroup 自动分配共享 name 并生成原生 fieldset / legend，支持 direction 排列与 optionType='card' 卡片形态。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassRadioGroup } from "@glassmorphic-ui/react"

export function RadioGroupModesDemo() {
  const [surface, setSurface] = useState("thick")

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <GlassRadioGroup
        label="部署环境（纵向列表）"
        direction="vertical"
        defaultValue="staging"
        options={[
          { value: "dev", label: "Development 本地开发" },
          { value: "staging", label: "Staging 预发布" },
          { value: "prod", label: "Production 生产（只读锁定）", disabled: true },
        ]}
      />
      <GlassRadioGroup
        label="默认正文材质（卡片模式）"
        optionType="card"
        value={surface}
        onValueChange={setSurface}
        options={[
          { value: "regular", label: "Regular 标准", description: "适合中景卡片与常规功能区" },
          { value: "thick", label: "Thick 厚玻璃", description: "复杂背景上的高对比度正文容器" },
          { value: "solid", label: "Solid 实色", description: "深层嵌套或强制降透明场景" },
          { value: "thin", label: "Thin 轻薄（不推荐正文）", description: "正文可读性偏低，此场景已禁用", disabled: true },
        ]}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ width: '100%' }}>
          <div className="demo-row">
            <GlassButton size="sm" variant={radioDir === 'vertical' ? 'filled' : 'tinted'} onClick={() => setRadioDir('vertical')}>
              列表纵向
            </GlassButton>
            <GlassButton size="sm" variant={radioDir === 'horizontal' ? 'filled' : 'tinted'} onClick={() => setRadioDir('horizontal')}>
              列表横向
            </GlassButton>
          </div>
          <GlassRadioGroup
            label="部署环境（标准模式）"
            direction={radioDir}
            defaultValue="staging"
            options={[
              { value: 'dev', label: 'Development 本地开发' },
              { value: 'staging', label: 'Staging 预发布' },
              { value: 'prod', label: 'Production 生产（只读锁定）', disabled: true },
            ]}
          />
          <GlassRadioGroup
            label="默认正文材质（卡片模式）"
            optionType="card"
            value={surface}
            onValueChange={setSurface}
            options={[
              { value: 'regular', label: 'Regular 标准', description: '适合中景卡片与常规功能区' },
              { value: 'thick', label: 'Thick 厚玻璃', description: '复杂背景上的高对比度正文容器' },
              { value: 'solid', label: 'Solid 实色', description: '深层嵌套或强制降透明场景' },
              { value: 'thin', label: 'Thin 轻薄（正文禁用）', description: '复杂背景上正文可读性不足', disabled: true },
            ]}
          />
          <div>
            <GlassTag tone="accent">已选材质：{surface}</GlassTag>
          </div>
        </div>
      </DemoCase>
    </div>
  )
}

export function SliderDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [blur, setBlur] = useState(20)
  const [threshold, setThreshold] = useState(84)

  const thresholdError = threshold > 80 ? `当前阈值 ${threshold}% 超过安全上限（80%），可能引发过载。` : undefined

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控滑块与 formatValue 格式化"
        description="value + onValueChange 精确受控，formatValue 同时格式化右侧 output 与读屏 aria-valuetext。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSlider } from "@glassmorphic-ui/react"

export function ControlledSliderDemo() {
  const [blur, setBlur] = useState(20)

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 440 }}>
      <GlassSlider
        label="背景模糊半径"
        value={blur}
        onValueChange={setBlur}
        min={0}
        max={40}
        formatValue={(v) => \`\${v}px\`}
        hint="拖动滑块或使用方向键 / Home / End 精细调节。"
      />
      <div style={{ display: "flex", gap: 8 }}>
        <GlassButton size="sm" onClick={() => setBlur(8)}>8px 轻薄</GlassButton>
        <GlassButton size="sm" onClick={() => setBlur(20)}>20px 标准</GlassButton>
        <GlassButton size="sm" onClick={() => setBlur(36)}>36px 浓郁</GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 460 }}>
          <GlassSlider
            label="背景模糊半径"
            value={blur}
            onValueChange={setBlur}
            min={0}
            max={40}
            formatValue={(v) => `${v}px`}
            hint="拖动滑块或使用方向键 / Home / End / PageUp 精细调节。"
          />
          <div
            style={{
              padding: '14px 16px',
              borderRadius: 14,
              border: '1px solid var(--gm-border-subtle)',
              background: 'rgb(255 255 255 / 14%)',
              backdropFilter: `blur(${blur}px) saturate(140%)`,
              WebkitBackdropFilter: `blur(${blur}px) saturate(140%)`,
            }}
          >
            实时毛玻璃预览：当前 <code>backdrop-filter: blur({blur}px)</code>
          </div>
          <div className="demo-row">
            <GlassButton size="sm" onClick={() => setBlur(8)}>8px 轻薄</GlassButton>
            <GlassButton size="sm" variant="filled" onClick={() => setBlur(20)}>20px 标准</GlassButton>
            <GlassButton size="sm" onClick={() => setBlur(36)}>36px 浓郁</GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="非受控与自定义 min / max / step"
        description="支持 defaultValue 非受控模式，以及负区间、大步进与小数步进。"
        backdrop={backdrop}
        code={`import { GlassSlider } from "@glassmorphic-ui/react"

export function UncontrolledSliderStepDemo() {
  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 440 }}>
      <GlassSlider
        label="色温偏移（-50 ~ +50，step=10）"
        defaultValue={10}
        min={-50}
        max={50}
        step={10}
        formatValue={(v) => (v > 0 ? \`+\${v}K\` : \`\${v}K\`)}
      />
      <GlassSlider
        label="表面不透明度（0 ~ 1，step=0.05）"
        defaultValue={0.65}
        min={0}
        max={1}
        step={0.05}
        formatValue={(v) => \`\${Math.round(v * 100)}%\`}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 460 }}>
          <GlassSlider
            label="色温偏移（-50 ~ +50，step=10）"
            defaultValue={10}
            min={-50}
            max={50}
            step={10}
            formatValue={(v) => (v > 0 ? `+${v}K` : `${v}K`)}
          />
          <GlassSlider
            label="表面不透明度（0 ~ 1，step=0.05）"
            defaultValue={0.65}
            min={0}
            max={1}
            step={0.05}
            formatValue={(v) => `${Math.round(v * 100)}%`}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸与隐藏数值（showValue={false}）"
        description="支持 sm / md / lg 三档轨道与滑块尺寸，传入 showValue={false} 可隐藏右侧实时数值输出。"
        backdrop={backdrop}
        code={`import { GlassSlider } from "@glassmorphic-ui/react"

export function SliderSizesDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 440 }}>
      <GlassSlider label="小尺寸（sm）" size="sm" defaultValue={35} formatValue={(v) => \`\${v}%\`} />
      <GlassSlider label="中尺寸（md · 默认）" size="md" defaultValue={60} formatValue={(v) => \`\${v}%\`} />
      <GlassSlider label="大尺寸（lg）" size="lg" defaultValue={80} formatValue={(v) => \`\${v}%\`} />
      <GlassSlider label="极简滑块（showValue=false）" defaultValue={50} showValue={false} />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 460 }}>
          <GlassSlider label="小尺寸（sm）" size="sm" defaultValue={35} formatValue={(v) => `${v}%`} />
          <GlassSlider label="中尺寸（md · 默认）" size="md" defaultValue={60} formatValue={(v) => `${v}%`} />
          <GlassSlider label="大尺寸（lg）" size="lg" defaultValue={80} formatValue={(v) => `${v}%`} />
          <GlassSlider label="极简滑块（showValue={false}）" defaultValue={50} showValue={false} />
        </div>
      </DemoCase>

      <DemoCase
        title="hint 说明、动态 error 校验与 disabled"
        description="error 自动设置 aria-invalid='true' 并通过 role='alert' 播报；将阈值拉回 80% 以下即可恢复正常状态。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSlider } from "@glassmorphic-ui/react"

export function SliderValidationDemo() {
  const [threshold, setThreshold] = useState(84)

  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 440 }}>
      <GlassSlider
        label="CPU 告警阈值"
        value={threshold}
        onValueChange={setThreshold}
        formatValue={(v) => \`\${v}%\`}
        hint="推荐维持在 40% - 80% 之间。"
        error={threshold > 80 ? \`当前阈值 \${threshold}% 超过安全上限（80%）。\` : undefined}
      />
      <GlassSlider label="已锁定配额（disabled）" defaultValue={45} formatValue={(v) => \`\${v} GB\`} disabled />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 460 }}>
          <GlassSlider
            label="CPU 告警阈值"
            value={threshold}
            onValueChange={setThreshold}
            formatValue={(v) => `${v}%`}
            hint="推荐维持在 40% - 80% 之间，拉动至 80% 以下可消除错误态。"
            error={thresholdError}
          />
          <GlassSlider label="已锁定配额（disabled）" defaultValue={45} formatValue={(v) => `${v} GB`} disabled />
        </div>
      </DemoCase>

      <DemoCase
        title="可点击刻度标记（marks）、前后缀图标与离散点模式（included={false}）"
        description="传入 marks 展示刻度标签并支持点击快速定位；prefix / suffix 适配音量/亮度等直观调节场景。"
        backdrop={backdrop}
        code={`import { GlassSlider } from "@glassmorphic-ui/react"

export function MarksSliderDemo() {
  return (
    <div style={{ display: "grid", gap: 20, maxWidth: 460 }}>
      <GlassSlider
        label="环境音量"
        defaultValue={60}
        prefix="🔈"
        suffix="🔊"
        formatValue={(v) => \`\${v}%\`}
        marks={{ 0: "静音", 25: "25%", 50: "适中", 75: "75%", 100: "最大" }}
      />
      <GlassSlider
        label="离散档位（included={false}）"
        defaultValue={50}
        step={25}
        included={false}
        marks={{ 0: "Thin", 25: "Regular", 50: "Thick", 75: "Bar", 100: "Solid" }}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 460, gap: 20 }}>
          <GlassSlider
            label="环境音量"
            defaultValue={60}
            prefix="🔈"
            suffix="🔊"
            formatValue={(v) => `${v}%`}
            marks={{ 0: '静音', 25: '25%', 50: '适中', 75: '75%', 100: '最大' }}
          />
          <GlassSlider
            label="离散档位（included={false}）"
            defaultValue={50}
            step={25}
            included={false}
            marks={{ 0: 'Thin', 25: 'Regular', 50: 'Thick', 75: 'Bar', 100: 'Solid' }}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function SelectDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [framework, setFramework] = useState('')
  const [clearableVal, setClearableVal] = useState('apple')
  const [region, setRegion] = useState('')
  const [portalVal, setPortalVal] = useState('tokyo')

  const frameworkOptions: GlassSelectOption[] = [
    { value: 'next', label: 'Next.js 16（App Router）' },
    { value: 'vite', label: 'Vite + React 19 — 极速本地热更新与轻量化构建' },
    { value: 'remix', label: 'React Router v7 / Remix' },
    { value: 'astro', label: 'Astro Islands' },
  ]

  const fruitOptions: GlassSelectOption[] = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana — 较长选项用于验证窄屏换行' },
    { value: 'cherry', label: 'Cherry（库存不足 · 禁用）', disabled: true },
    { value: 'peach', label: 'Peach' },
  ]

  const regionOptions: GlassSelectOption[] = [
    { value: 'tokyo', label: 'ap-northeast-1（东京）' },
    { value: 'singapore', label: 'ap-southeast-1（新加坡）' },
    { value: 'frankfurt', label: 'eu-central-1（法兰克福）' },
    { value: 'virginia', label: 'us-east-1（弗吉尼亚 · 维护中）', disabled: true },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础受控选择与 placeholder"
        description="受控 value + onChange 管理选中值，未选时展示自定义 placeholder，完整支持方向键、Home/End、Enter 与 Escape。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSelect, GlassTag, type GlassSelectOption } from "@glassmorphic-ui/react"

const options: GlassSelectOption[] = [
  { value: "next", label: "Next.js 16（App Router）" },
  { value: "vite", label: "Vite + React 19 — 极速本地热更新" },
  { value: "remix", label: "React Router v7 / Remix" },
  { value: "astro", label: "Astro Islands" },
]

export function BasicSelectDemo() {
  const [value, setValue] = useState("")

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <GlassSelect
        label="前端框架"
        placeholder="请选择项目脚手架..."
        options={options}
        value={value}
        onChange={setValue}
      />
      <GlassTag tone="accent">已选框架：{value || "未选择"}</GlassTag>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 380 }}>
          <GlassSelect
            label="前端框架"
            placeholder="请选择项目脚手架..."
            options={frameworkOptions}
            value={framework}
            onChange={setFramework}
          />
          <div>
            <GlassTag tone="accent">已选值：{framework || '（空）'}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="clearable 一键清空与非受控 defaultValue"
        description="开启 clearable 后在有值时展示清空按钮，点击后自动将焦点回落至触发按钮；也支持仅传 defaultValue 的非受控模式。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSelect } from "@glassmorphic-ui/react"

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "peach", label: "Peach" },
]

export function ClearableAndUncontrolledSelectDemo() {
  const [value, setValue] = useState("apple")

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
      <GlassSelect label="受控 + 可清空" options={options} value={value} onChange={setValue} clearable />
      <GlassSelect label="非受控（defaultValue）" options={options} defaultValue="peach" clearable />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row" style={{ alignItems: 'flex-start' }}>
            <GlassSelect label="受控 + 可清空" options={fruitOptions} value={clearableVal} onChange={setClearableVal} clearable />
            <GlassSelect label="非受控（defaultValue）" options={fruitOptions} defaultValue="peach" clearable />
          </div>
          <div>
            <GlassTag tone="accent">受控当前值：{clearableVal || '（已清空）'}</GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="三档尺寸（sm / md / lg）与禁用选项"
        description="支持 sm / md / lg 三档尺寸，键盘上下导航会自动跳过 option.disabled 为 true 的选项。"
        backdrop={backdrop}
        code={`import { GlassSelect } from "@glassmorphic-ui/react"

const options = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry（库存不足 · 禁用）", disabled: true },
  { value: "peach", label: "Peach" },
]

export function SelectSizesDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
      <GlassSelect label="小尺寸（sm）" size="sm" options={options} defaultValue="apple" />
      <GlassSelect label="中尺寸（md）" size="md" options={options} defaultValue="banana" />
      <GlassSelect label="大尺寸（lg）" size="lg" options={options} defaultValue="peach" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ alignItems: 'flex-start' }}>
          <GlassSelect label="小尺寸（sm）" size="sm" options={fruitOptions} defaultValue="apple" />
          <GlassSelect label="中尺寸（md）" size="md" options={fruitOptions} defaultValue="banana" />
          <GlassSelect label="大尺寸（lg）" size="lg" options={fruitOptions} defaultValue="peach" />
        </div>
      </DemoCase>

      <DemoCase
        title="hint、error 校验与整体 disabled"
        description="结合 required、hint 与 error 实现无障碍表单校验；disabled 锁定下拉交互并保持清晰视觉区分。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSelect } from "@glassmorphic-ui/react"

const regions = [
  { value: "tokyo", label: "ap-northeast-1（东京）" },
  { value: "singapore", label: "ap-southeast-1（新加坡）" },
  { value: "frankfurt", label: "eu-central-1（法兰克福）" },
]

export function SelectValidationDemo() {
  const [region, setRegion] = useState("")

  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
      <GlassSelect
        label="部署区域"
        required
        options={regions}
        value={region}
        onChange={setRegion}
        clearable
        hint="节点确定后可在控制台迁移。"
        error={region ? undefined : "请先选择一个可用区。"}
      />
      <GlassSelect label="锁定区域（disabled）" options={regions} value="tokyo" disabled hint="当前套餐不支持切换区域。" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ alignItems: 'flex-start' }}>
          <GlassSelect
            label="部署区域"
            required
            options={regionOptions}
            value={region}
            onChange={setRegion}
            clearable
            hint="节点确定后仍可在控制台迁移。"
            error={region ? undefined : '请先选择一个可用区。'}
          />
          <GlassSelect
            label="锁定区域（disabled）"
            options={regionOptions}
            value="tokyo"
            disabled
            hint="当前套餐不支持切换区域。"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="overflow: hidden 卡片内 Portal 防裁切"
        description="下拉列表通过 createPortal 挂载到 document.body 并动态计算定位，即使外层容器设置了 overflow: hidden 与紧凑高度也不会被裁切。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCard, GlassSelect } from "@glassmorphic-ui/react"

const regions = [
  { value: "tokyo", label: "ap-northeast-1（东京）" },
  { value: "singapore", label: "ap-southeast-1（新加坡）" },
  { value: "frankfurt", label: "eu-central-1（法兰克福）" },
]

export function SelectPortalOverflowDemo() {
  const [region, setRegion] = useState("tokyo")

  return (
    <GlassCard variant="thick" style={{ maxWidth: 380, overflow: "hidden", maxHeight: 148 }}>
      <p style={{ margin: "0 0 10px", fontSize: 13 }}>外层卡片已设置 overflow: hidden 与 maxHeight: 148px：</p>
      <GlassSelect label="边缘节点" options={regions} value={region} onChange={setRegion} />
    </GlassCard>
  )
}`}
      >
        <GlassCard variant="thick" style={{ width: 'min(400px, 100%)', overflow: 'hidden', maxHeight: 152 }}>
          <p style={{ margin: '0 0 10px', fontSize: 13, opacity: 0.85 }}>
            外层卡片已设置 <code>overflow: hidden</code> 与 <code>maxHeight: 152px</code>，点击下方展开验证不被裁切：
          </p>
          <GlassSelect label="边缘节点" options={regionOptions} value={portalVal} onChange={setPortalVal} />
        </GlassCard>
      </DemoCase>

      <DemoCase
        title="可搜索过滤（searchable）、多选标签（multiple / maxTagCount）与选项分组"
        description="支持下拉内置搜索框实时筛选、多选玻璃胶囊标签与 maxTagCount 折叠，以及 option.group / icon / description。"
        backdrop={backdrop}
        code={`import { GlassSelect } from "@glassmorphic-ui/react"

const groupedOptions = [
  { value: "react", label: "React 19", group: "框架", icon: "⚛", description: "支持 RSC 与并发渲染" },
  { value: "next", label: "Next.js 16", group: "框架", icon: "▲", description: "App Router 静态与 SSR" },
  { value: "tailwind", label: "Tailwind v4", group: "样式", icon: "◈", description: "CSS-first 材质工具类" },
  { value: "tokens", label: "Design Tokens", group: "样式", icon: "🎨", description: "语义变量实时换肤" },
]

export function SearchableMultiSelectDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 420 }}>
      <GlassSelect label="单选搜索 + 分组描述" searchable clearable options={groupedOptions} defaultValue="next" />
      <GlassSelect
        label="多选标签（multiple + maxTagCount=2）"
        multiple
        searchable
        clearable
        maxTagCount={2}
        options={groupedOptions}
        defaultValues={["react", "next", "tokens"]}
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassSelect
            label="单选搜索 + 分组描述"
            searchable
            clearable
            defaultValue="next"
            options={[
              { value: 'react', label: 'React 19', group: '框架', icon: '⚛', description: '支持 RSC 与并发渲染' },
              { value: 'next', label: 'Next.js 16', group: '框架', icon: '▲', description: 'App Router 静态与 SSR' },
              { value: 'tailwind', label: 'Tailwind v4', group: '样式', icon: '◈', description: 'CSS-first 材质工具类' },
              { value: 'tokens', label: 'Design Tokens', group: '样式', icon: '🎨', description: '语义变量实时换肤' },
            ]}
          />
          <GlassSelect
            label="多选标签（multiple + maxTagCount=2）"
            multiple
            searchable
            clearable
            maxTagCount={2}
            defaultValues={['react', 'next', 'tokens']}
            options={[
              { value: 'react', label: 'React 19', group: '框架', icon: '⚛', description: '支持 RSC 与并发渲染' },
              { value: 'next', label: 'Next.js 16', group: '框架', icon: '▲', description: 'App Router 静态与 SSR' },
              { value: 'tailwind', label: 'Tailwind v4', group: '样式', icon: '◈', description: 'CSS-first 材质工具类' },
              { value: 'tokens', label: 'Design Tokens', group: '样式', icon: '🎨', description: '语义变量实时换肤' },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}

export function ColorPickerDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [accent, setAccent] = useState('#81e3df')
  const [paletteKey, setPaletteKey] = useState<'aurora' | 'sunset'>('aurora')
  const [brandColor, setBrandColor] = useState('#ff8fa3')

  const palettes = {
    aurora: ['#81E3DF', '#A4EEE0', '#70B8FF', '#B4C6FF', '#C4A6FF', '#101A37'],
    sunset: ['#FF8FA3', '#FFB36B', '#FFD188', '#F87171', '#E879F9', '#2B1538'],
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控取色与自由编辑 Hex"
        description="整合原生取色器、预设色板与可自由退格键入的十六进制输入框，支持 3 位/6 位色值并在失焦时自动校验回正。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassColorPicker } from "@glassmorphic-ui/react"

export function ControlledColorPickerDemo() {
  const [color, setColor] = useState("#81e3df")

  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
      <GlassColorPicker label="主题强调色" value={color} onChange={setColor} />
      <div style={{ display: "grid", gap: 8 }}>
        <div style={{ width: 64, height: 64, borderRadius: 14, background: color, border: "1px solid var(--gm-control-border)" }} />
        <code>{color}</code>
        <GlassButton size="sm" variant="ghost" onClick={() => setColor("#81e3df")}>恢复默认</GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ alignItems: 'flex-start', gap: 24 }}>
          <GlassColorPicker label="主题强调色" value={accent} onChange={setAccent} />
          <div className="demo-menu-aside">
            <strong>实时色卡预览</strong>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: accent, border: '1px solid var(--gm-control-border)' }} />
              <code>{accent}</code>
            </span>
            <span>试试在输入框里键入 <code>#f8a</code> 或随意退格，失焦后自动规范化。</span>
            <div>
              <GlassButton size="sm" variant="ghost" onClick={() => setAccent('#81e3df')}>恢复 #81e3df</GlassButton>
            </div>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="非受控 defaultValue 模式"
        description="仅传入 defaultValue 即可由组件内部维护状态，无需额外声明 useState。"
        backdrop={backdrop}
        code={`import { GlassColorPicker } from "@glassmorphic-ui/react"

export function UncontrolledColorPickerDemo() {
  return (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
      <GlassColorPicker label="卡片高光色" defaultValue="#b4c6ff" />
      <GlassColorPicker label="警示辅助色" defaultValue="#ffd188" />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ alignItems: 'flex-start', gap: 24 }}>
          <GlassColorPicker label="卡片高光色" defaultValue="#b4c6ff" />
          <GlassColorPicker label="警示辅助色" defaultValue="#ffd188" />
        </div>
      </DemoCase>

      <DemoCase
        title="自定义 presets 品牌色板"
        description="presets 支持自定义任意数量十六进制色值，并自动做大小写不敏感匹配以高亮当前激活色块。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassColorPicker } from "@glassmorphic-ui/react"

export function CustomPresetsColorPickerDemo() {
  const [color, setColor] = useState("#ff8fa3")

  return (
    <GlassColorPicker
      label="品牌色板"
      value={color}
      onChange={setColor}
      presets={["#FF8FA3", "#FFB36B", "#FFD188", "#F87171", "#E879F9", "#2B1538"]}
    />
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassButton size="sm" variant={paletteKey === 'aurora' ? 'filled' : 'tinted'} onClick={() => { setPaletteKey('aurora'); setBrandColor('#81e3df') }}>
              极光色板
            </GlassButton>
            <GlassButton size="sm" variant={paletteKey === 'sunset' ? 'filled' : 'tinted'} onClick={() => { setPaletteKey('sunset'); setBrandColor('#ff8fa3') }}>
              暖阳色板
            </GlassButton>
            <GlassTag tone="accent">当前：{brandColor}</GlassTag>
          </div>
          <GlassColorPicker
            label={paletteKey === 'aurora' ? '极光主题色板' : '暖阳主题色板'}
            value={brandColor}
            onChange={setBrandColor}
            presets={palettes[paletteKey]}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="label 配置与 disabled 禁用态"
        description="可省略可见 label 并改用 aria-label 适配紧凑面板；disabled 同时锁定色块、Hex 输入框与所有预设按钮。"
        backdrop={backdrop}
        code={`import { GlassColorPicker } from "@glassmorphic-ui/react"

export function ColorPickerLabelAndDisabledDemo() {
  return (
    <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
      <GlassColorPicker aria-label="无可见标签取色器" defaultValue="#a4eee0" />
      <GlassColorPicker label="禁用状态（disabled）" value="#81e3df" disabled />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ alignItems: 'flex-start', gap: 24 }}>
          <div className="demo-stack" style={{ gap: 6 }}>
            <GlassTag tone="neutral">省略 label（使用 aria-label）</GlassTag>
            <GlassColorPicker aria-label="无可见标签取色器" defaultValue="#a4eee0" />
          </div>
          <GlassColorPicker label="禁用状态（disabled）" value={accent} disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function UploadDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [files, setFiles] = useState<GlassUploadFile[]>([
    { uid: 'demo-1', name: 'glass-tokens-v2.png', status: 'done' },
    { uid: 'demo-2', name: 'hero-backdrop.svg', status: 'uploading', percent: 64 },
  ])
  const [allowMultiple, setAllowMultiple] = useState(true)
  const [acceptMode, setAcceptMode] = useState<'image' | 'doc'>('image')
  const [filteredFiles, setFilteredFiles] = useState<GlassUploadFile[]>([])
  const [customFiles, setCustomFiles] = useState<GlassUploadFile[]>([])
  const [errorFiles, setErrorFiles] = useState<GlassUploadFile[]>([
    { uid: 'err-1', name: 'oversized-video.mp4', status: 'error' },
    { uid: 'err-2', name: 'design-guidelines.pdf', status: 'done' },
  ])

  const acceptRule = acceptMode === 'image' ? '.jpg,.jpeg,.png,.svg,image/*' : '.pdf,.doc,.docx,.md'

  return (
    <div className="demo-case-list">
      <DemoCase
        title="点击与拖拽上传（fileList 状态流转与 onRemove）"
        description="受控 fileList 支持 ready / uploading（带进度条）/ done / error 四种状态，移除按钮满足 44px 触控目标。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassUpload, type GlassUploadFile } from "@glassmorphic-ui/react"

export function UploadWorkflowDemo() {
  const [fileList, setFileList] = useState<GlassUploadFile[]>([
    { uid: "demo-1", name: "glass-tokens-v2.png", status: "done" },
    { uid: "demo-2", name: "hero-backdrop.svg", status: "uploading", percent: 64 },
  ])

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 480 }}>
      <GlassUpload
        fileList={fileList}
        multiple
        hint="支持点击选择或直接拖拽本地文件"
        onChange={(next) =>
          setFileList((prev) => [
            ...prev,
            ...next.map((f, i) => ({ uid: \`f-\${Date.now()}-\${i}\`, name: f.name, status: "ready" as const })),
          ])
        }
        onRemove={(uid) => setFileList((prev) => prev.filter((item) => item.uid !== uid))}
      />
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <GlassButton size="sm" onClick={() => setFileList((prev) => prev.map((f) => ({ ...f, status: "uploading", percent: 72 })))}>
          模拟上传中
        </GlassButton>
        <GlassButton size="sm" variant="filled" onClick={() => setFileList((prev) => prev.map((f) => ({ ...f, status: "done", percent: 100 })))}>
          全部标记完成
        </GlassButton>
      </div>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 500 }}>
          <GlassUpload
            fileList={files}
            multiple
            hint="支持点击选择或直接拖拽本地文件，下方按钮可模拟状态流转。"
            onChange={(next) => {
              setFiles((prev) => [
                ...prev,
                ...next.map((file, i) => ({ uid: `f-${Date.now()}-${i}`, name: file.name, status: 'ready' as const })),
              ])
              toast.show({ title: `已添加 ${next.length} 个文件`, tone: 'info' })
            }}
            onRemove={(uid) => setFiles((prev) => prev.filter((item) => item.uid !== uid))}
          />
          <div className="demo-row">
            <GlassButton
              size="sm"
              onClick={() =>
                setFiles((prev) => [
                  ...prev,
                  { uid: `mock-${Date.now()}`, name: `snapshot-${prev.length + 1}.png`, status: 'ready' },
                ])
              }
            >
              添加模拟文件
            </GlassButton>
            <GlassButton size="sm" onClick={() => setFiles((prev) => prev.map((f, i) => ({ ...f, status: i === 0 ? 'uploading' : f.status, percent: i === 0 ? 58 : f.percent })))}>
              模拟上传中
            </GlassButton>
            <GlassButton size="sm" variant="filled" onClick={() => setFiles((prev) => prev.map((f) => ({ ...f, status: 'done', percent: 100 })))}>
              全部完成
            </GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="限制文件类型（accept）与多选（multiple）"
        description="拖拽投放时自动依据 accept 过滤不符合后缀或 MIME 类型的文件；multiple={false} 时仅保留首个文件。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassUpload, type GlassUploadFile } from "@glassmorphic-ui/react"

export function UploadAcceptAndMultipleDemo() {
  const [files, setFiles] = useState<GlassUploadFile[]>([])

  return (
    <GlassUpload
      fileList={files}
      accept=".jpg,.jpeg,.png,.svg,image/*"
      multiple={false}
      dragText="仅允许上传单个图片文件"
      hint="accept='.jpg,.jpeg,.png,.svg,image/*' · multiple={false}"
      onChange={(next) =>
        setFiles(next.map((f, i) => ({ uid: \`img-\${Date.now()}-\${i}\`, name: f.name, status: "done" })))
      }
      onRemove={(uid) => setFiles((prev) => prev.filter((item) => item.uid !== uid))}
    />
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 500 }}>
          <div className="demo-row">
            <GlassButton size="sm" variant={acceptMode === 'image' ? 'filled' : 'tinted'} onClick={() => setAcceptMode('image')}>
              仅图片
            </GlassButton>
            <GlassButton size="sm" variant={acceptMode === 'doc' ? 'filled' : 'tinted'} onClick={() => setAcceptMode('doc')}>
              仅 PDF / 文档
            </GlassButton>
            <GlassSwitch label="允许多选（multiple）" size="sm" checked={allowMultiple} onCheckedChange={setAllowMultiple} />
          </div>
          <GlassUpload
            fileList={filteredFiles}
            accept={acceptRule}
            multiple={allowMultiple}
            dragText={allowMultiple ? '点击或拖拽多个文件' : '点击或拖拽单个文件（单选模式）'}
            hint={`当前规则：accept="${acceptRule}" · multiple={${String(allowMultiple)}}`}
            onChange={(next) => {
              const mapped: GlassUploadFile[] = next.map((file, i) => ({
                uid: `flt-${Date.now()}-${i}`,
                name: file.name,
                status: 'done',
              }))
              setFilteredFiles((prev) => (allowMultiple ? [...prev, ...mapped] : mapped))
              toast.show({ title: `已接收 ${next.length} 个符合规则的文件`, tone: 'success' })
            }}
            onRemove={(uid) => setFilteredFiles((prev) => prev.filter((item) => item.uid !== uid))}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="自定义 dragText 与 hint 提示"
        description="dragText 与 hint 均接受 ReactNode，可自由编排品牌化引导标题、格式说明与体积规范。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassUpload, type GlassUploadFile } from "@glassmorphic-ui/react"

export function CustomTextUploadDemo() {
  const [files, setFiles] = useState<GlassUploadFile[]>([])

  return (
    <GlassUpload
      fileList={files}
      multiple
      dragText={<span>拖入设计稿或 <strong>点击浏览本地目录</strong></span>}
      hint={<span>支持 Figma 导出包、PNG、SVG，单次最多 10 个文件，单文件 ≤ 20MB</span>}
      onChange={(next) =>
        setFiles((prev) => [
          ...prev,
          ...next.map((f, i) => ({ uid: \`c-\${Date.now()}-\${i}\`, name: f.name, status: "ready" as const })),
        ])
      }
      onRemove={(uid) => setFiles((prev) => prev.filter((item) => item.uid !== uid))}
    />
  )
}`}
      >
        <div style={{ width: 'min(500px, 100%)' }}>
          <GlassUpload
            fileList={customFiles}
            multiple
            dragText={<span>拖入设计稿或 <strong>点击浏览本地目录</strong></span>}
            hint={<span>支持 Figma 导出包、PNG、SVG，单次最多 10 个文件，单文件 ≤ 20MB</span>}
            onChange={(next) =>
              setCustomFiles((prev) => [
                ...prev,
                ...next.map((file, i) => ({ uid: `c-${Date.now()}-${i}`, name: file.name, status: 'ready' as const })),
              ])
            }
            onRemove={(uid) => setCustomFiles((prev) => prev.filter((item) => item.uid !== uid))}
          />
        </div>
      </DemoCase>

      <DemoCase
        title="禁用态（disabled）与错误状态文件项"
        description="disabled 阻止点击、键盘激活、拖拽投放与列表移除；status='error' 高亮失败项并支持单独移除或重试。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassUpload, type GlassUploadFile } from "@glassmorphic-ui/react"

export function UploadErrorAndDisabledDemo() {
  const [files, setFiles] = useState<GlassUploadFile[]>([
    { uid: "err-1", name: "oversized-video.mp4", status: "error" },
    { uid: "err-2", name: "design-guidelines.pdf", status: "done" },
  ])

  return (
    <div style={{ display: "grid", gap: 16, maxWidth: 480 }}>
      <GlassUpload
        fileList={files}
        dragText="包含上传失败项的文件列表"
        hint="可点击右侧 × 移除失败文件"
        onRemove={(uid) => setFiles((prev) => prev.filter((item) => item.uid !== uid))}
      />
      <GlassUpload
        disabled
        dragText="当前无上传权限（disabled）"
        hint="请联系管理员开通存储写入权限"
      />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 500 }}>
          <GlassUpload
            fileList={errorFiles}
            dragText="包含失败状态的文件列表"
            hint="oversized-video.mp4 超出体积限制标记为 error，可移除或点击下方重试。"
            onChange={(next) =>
              setErrorFiles((prev) => [
                ...prev,
                ...next.map((file, i) => ({ uid: `e-${Date.now()}-${i}`, name: file.name, status: 'ready' as const })),
              ])
            }
            onRemove={(uid) => setErrorFiles((prev) => prev.filter((item) => item.uid !== uid))}
          />
          <div className="demo-row">
            <GlassButton
              size="sm"
              variant="ghost"
              onClick={() =>
                setErrorFiles([
                  { uid: 'err-1', name: 'oversized-video.mp4', status: 'error' },
                  { uid: 'err-2', name: 'design-guidelines.pdf', status: 'done' },
                ])
              }
            >
              恢复失败示例
            </GlassButton>
          </div>
          <GlassUpload
            disabled
            fileList={[{ uid: 'locked-1', name: 'readonly-archive.zip', status: 'done' }]}
            dragText="当前无上传权限（disabled）"
            hint="禁用态同时阻止上传与列表移除操作"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="图片缩略图列表（listType='picture'）与数量/体积上限（maxCount / maxSize）"
        description="开启 listType='picture' 展示缩略图预览；超过 maxSize 或 maxCount 时触发 onReject 并自动锁定上传区。"
        backdrop={backdrop}
        code={`import { GlassUpload } from "@glassmorphic-ui/react"

export function PictureLimitUploadDemo() {
  return (
    <GlassUpload
      listType="picture"
      maxCount={3}
      maxSize={2 * 1024 * 1024}
      accept="image/*"
      hint="最多上传 3 张图片，单张不超过 2MB"
      fileList={[
        { uid: "img-1", name: "aurora-backdrop.png", status: "done" },
        { uid: "img-2", name: "glass-card-spec.png", status: "uploading", percent: 72 },
      ]}
    />
  )
}`}
      >
        <div style={{ width: '100%', maxWidth: 460 }}>
          <GlassUpload
            listType="picture"
            maxCount={3}
            maxSize={2 * 1024 * 1024}
            accept="image/*"
            hint="最多上传 3 张图片，单张不超过 2MB"
            fileList={[
              { uid: 'img-1', name: 'aurora-backdrop.png', status: 'done' },
              { uid: 'img-2', name: 'glass-card-spec.png', status: 'uploading', percent: 72 },
            ]}
          />
        </div>
      </DemoCase>
    </div>
  )
}
