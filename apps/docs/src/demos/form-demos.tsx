'use client'

import { useState } from 'react'
import {
  GlassButton,
  GlassCheckbox,
  GlassColorPicker,
  GlassInput,
  GlassRadio,
  GlassSelect,
  GlassSlider,
  GlassSwitch,
  GlassTag,
  GlassUpload,
  useGlassToast,
  type GlassUploadFile,
} from '@glassmorphic-ui/react'
import { DemoCase, type StageBackdrop } from './shared'

export function InputDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  const validate = () => {
    if (!email.trim()) setError('请输入邮箱地址。')
    else if (!email.includes('@')) setError('邮箱格式不正确，需包含 @ 符号。')
    else setError('')
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础输入与表单校验"
        description="label、hint 与 error 自动通过 htmlFor / aria-describedby / role='alert' 建立关联。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassInput } from "@glassmorphic-ui/react"

export function EmailInputDemo() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <GlassInput
        label="邮箱地址"
        required
        value={email}
        onChange={(e) => { setEmail(e.target.value); setError("") }}
        hint="仅用于发送组件库更新通知。"
        error={error}
        placeholder="you@example.com"
      />
      <GlassButton size="sm" onClick={() => setError(email.includes("@") ? "" : "请输入有效邮箱地址。")}>
        验证输入
      </GlassButton>
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput
            label="邮箱地址"
            required
            value={email}
            onChange={(event) => { setEmail(event.target.value); setError('') }}
            hint="仅用于发送组件库更新通知。"
            error={error}
            placeholder="you@example.com"
          />
          <div className="demo-row">
            <GlassButton size="sm" variant="filled" onClick={validate}>验证输入</GlassButton>
            {error === '' && email.includes('@') && <GlassTag tone="success">格式通过</GlassTag>}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="尺寸、内置前后缀与禁用态"
        description="prefix 与 suffix 渲染在统一边框容器内部，支持 sm / md / lg 三档尺寸。"
        backdrop={backdrop}
        code={`import { GlassInput } from "@glassmorphic-ui/react"

export function InputAffixDemo() {
  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
      <GlassInput size="sm" label="搜索" prefix="🔍" placeholder="输入关键词" />
      <GlassInput size="lg" label="预算金额" prefix="¥" suffix="CNY" placeholder="0.00" />
      <GlassInput label="只读标识" value="gm-token-01" disabled />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 420 }}>
          <GlassInput size="sm" label="搜索" prefix="🔍" placeholder="小尺寸 + 前缀" />
          <GlassInput size="lg" label="预算金额" prefix="¥" suffix="CNY" placeholder="大尺寸 + 前后缀" />
          <GlassInput label="只读标识" value="gm-token-01" disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function SwitchDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [enabled, setEnabled] = useState(true)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控开关与三档尺寸"
        description="原生 input[type='checkbox'][role='switch'] 语义，支持键盘 Space 切换与 sm / md / lg 尺寸。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSwitch } from "@glassmorphic-ui/react"

export function SwitchSizeDemo() {
  const [enabled, setEnabled] = useState(true)
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassSwitch label="小尺寸" size="sm" checked={enabled} onCheckedChange={setEnabled} />
      <GlassSwitch label="中尺寸" size="md" checked={enabled} onCheckedChange={setEnabled} />
      <GlassSwitch label="大尺寸" size="lg" checked={enabled} onCheckedChange={setEnabled} />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSwitch label="小尺寸" size="sm" checked={enabled} onCheckedChange={setEnabled} />
            <GlassSwitch label="中尺寸" size="md" checked={enabled} onCheckedChange={setEnabled} />
            <GlassSwitch label="大尺寸" size="lg" checked={enabled} onCheckedChange={setEnabled} />
          </div>
          <GlassTag tone={enabled ? 'accent' : 'neutral'}>当前状态：{enabled ? '已开启' : '已关闭'}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="轨道内短文案与禁用态"
        description="使用 checkedLabel / uncheckedLabel 在轨道内展示短状态文案，自动加宽轨道避免与滑块重叠。"
        backdrop={backdrop}
        code={`import { GlassSwitch } from "@glassmorphic-ui/react"

export function SwitchLabeledDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
      <GlassSwitch defaultChecked checkedLabel="开" uncheckedLabel="关" aria-label="玻璃动效状态" />
      <GlassSwitch label="禁用（开启）" checked disabled />
      <GlassSwitch label="禁用（关闭）" checked={false} disabled />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassSwitch defaultChecked checkedLabel="开" uncheckedLabel="关" aria-label="玻璃动效状态" />
          <GlassSwitch label="禁用（开启）" checked disabled />
          <GlassSwitch label="禁用（关闭）" checked={false} disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function CheckboxDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const options = ['Light 主题', 'Dark 主题', '降低透明度']
  const [selected, setSelected] = useState<string[]>(['Light 主题', 'Dark 主题'])

  const allChecked = selected.length === options.length
  const indeterminate = selected.length > 0 && !allChecked

  const toggleAll = (next: boolean) => {
    setSelected(next ? [...options] : [])
  }

  const toggleOne = (item: string, next: boolean) => {
    setSelected((prev) => (next ? [...prev, item] : prev.filter((x) => x !== item)))
  }

  return (
    <div className="demo-case-list">
      <DemoCase
        title="全选与半选（indeterminate）联动"
        description="indeterminate 会同步到底层原生 input.indeterminate 属性，适用于批量勾选场景。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassCheckbox } from "@glassmorphic-ui/react"

const options = ["Light 主题", "Dark 主题", "降低透明度"]

export function IndeterminateCheckboxDemo() {
  const [selected, setSelected] = useState(["Light 主题", "Dark 主题"])
  const allChecked = selected.length === options.length
  const indeterminate = selected.length > 0 && !allChecked

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <GlassCheckbox
        label="全部验收项"
        checked={allChecked}
        indeterminate={indeterminate}
        onCheckedChange={(next) => setSelected(next ? [...options] : [])}
      />
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap", paddingLeft: 20 }}>
        {options.map((item) => (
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
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassCheckbox label="全部验收项" checked={allChecked} indeterminate={indeterminate} onCheckedChange={toggleAll} />
          <div className="demo-row" style={{ paddingLeft: 18 }}>
            {options.map((item) => (
              <GlassCheckbox
                key={item}
                label={item}
                checked={selected.includes(item)}
                onCheckedChange={(next) => toggleOne(item, next)}
              />
            ))}
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="尺寸与禁用状态"
        description="支持 sm / md / lg 尺寸以及禁用选中、禁用未选状态。"
        backdrop={backdrop}
        code={`import { GlassCheckbox } from "@glassmorphic-ui/react"

export function CheckboxSizeDemo() {
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <GlassCheckbox label="小尺寸" size="sm" defaultChecked />
      <GlassCheckbox label="中尺寸" size="md" defaultChecked />
      <GlassCheckbox label="大尺寸" size="lg" defaultChecked />
      <GlassCheckbox label="禁用已选" checked disabled />
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassCheckbox label="小尺寸" size="sm" defaultChecked />
          <GlassCheckbox label="中尺寸" size="md" defaultChecked />
          <GlassCheckbox label="大尺寸" size="lg" defaultChecked />
          <GlassCheckbox label="禁用已选" checked disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function RadioDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [plan, setPlan] = useState('daily')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="语义化单选组"
        description="使用原生 fieldset + legend 组织同 name 单选框，支持方向键移动与 Space 选择。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassRadio } from "@glassmorphic-ui/react"

export function RadioGroupDemo() {
  const [plan, setPlan] = useState("daily")
  return (
    <fieldset style={{ border: 0, padding: 0, margin: 0, display: "flex", gap: 16, flexWrap: "wrap" }}>
      <legend style={{ fontWeight: 700, marginBottom: 8 }}>通知频率</legend>
      <GlassRadio name="plan" value="realtime" label="实时" checked={plan === "realtime"} onCheckedChange={(next) => next && setPlan("realtime")} />
      <GlassRadio name="plan" value="daily" label="每日摘要" checked={plan === "daily"} onCheckedChange={(next) => next && setPlan("daily")} />
      <GlassRadio name="plan" value="never" label="从不" checked={plan === "never"} onCheckedChange={(next) => next && setPlan("never")} />
    </fieldset>
  )
}`}
      >
        <div className="demo-stack">
          <fieldset className="gm-radio-demo">
            <legend>通知频率</legend>
            <GlassRadio name="notification-plan" value="realtime" label="实时" checked={plan === 'realtime'} onCheckedChange={(next) => { if (next) setPlan('realtime') }} />
            <GlassRadio name="notification-plan" value="daily" label="每日摘要" checked={plan === 'daily'} onCheckedChange={(next) => { if (next) setPlan('daily') }} />
            <GlassRadio name="notification-plan" value="never" label="从不" checked={plan === 'never'} onCheckedChange={(next) => { if (next) setPlan('never') }} />
          </fieldset>
          <GlassTag tone="accent">当前选择：{plan}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="尺寸、禁用与校验无效态"
        description="透传 aria-invalid 与 aria-describedby 即可展示危险态圆环并关联错误说明。"
        backdrop={backdrop}
        code={`import { GlassRadio } from "@glassmorphic-ui/react"

export function RadioStateDemo() {
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <GlassRadio name="r-size" label="小" size="sm" defaultChecked />
        <GlassRadio name="r-size" label="中" size="md" />
        <GlassRadio name="r-size" label="大" size="lg" />
        <GlassRadio name="r-disabled" label="禁用" disabled />
      </div>
      <GlassRadio name="r-invalid" label="需要重新选择" aria-invalid="true" aria-describedby="radio-err" />
      <p id="radio-err" role="alert">请选择有效的通知频率。</p>
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassRadio name="radio-size-demo" label="小" size="sm" defaultChecked />
            <GlassRadio name="radio-size-demo" label="中" size="md" />
            <GlassRadio name="radio-size-demo" label="大" size="lg" />
            <GlassRadio name="radio-disabled" label="禁用" disabled />
          </div>
          <GlassRadio name="radio-invalid-example" label="无效示例" aria-invalid="true" aria-describedby="radio-demo-error" />
          <p id="radio-demo-error" className="demo-error">请选择一个有效通知频率。</p>
        </div>
      </DemoCase>
    </div>
  )
}

export function SliderDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [blur, setBlur] = useState(20)

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控滑块与数值格式化"
        description="通过 formatValue 格式化可见 output 并自动同步 aria-valuetext，支持方向键 / Home / End / PageUp / PageDown。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSlider } from "@glassmorphic-ui/react"

export function BlurSliderDemo() {
  const [blur, setBlur] = useState(20)
  return (
    <GlassSlider
      label="背景模糊半径"
      value={blur}
      onValueChange={setBlur}
      min={0}
      max={40}
      formatValue={(v) => \`\${v}px\`}
      hint="建议正文面板保持在 20px 以上以提升可读性。"
    />
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 440 }}>
          <GlassSlider
            label="背景模糊半径"
            value={blur}
            onValueChange={setBlur}
            min={0}
            max={40}
            formatValue={(v) => `${v}px`}
            hint="建议正文面板保持在 20px 以上以提升可读性。"
          />
        </div>
      </DemoCase>

      <DemoCase
        title="步进、尺寸、错误态与禁用"
        description="支持 step 离散步进、error 错误提示告警与 disabled 禁用状态。"
        backdrop={backdrop}
        code={`import { GlassSlider } from "@glassmorphic-ui/react"

export function SliderVariantsDemo() {
  return (
    <div style={{ display: "grid", gap: 14, maxWidth: 440 }}>
      <GlassSlider label="步进示例（step=5）" defaultValue={30} step={5} size="sm" />
      <GlassSlider label="高风险阈值" defaultValue={85} size="lg" error="当前值超过建议范围。" />
      <GlassSlider label="禁用范围" defaultValue={45} disabled />
    </div>
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 440 }}>
          <GlassSlider label="步进示例（step=5）" defaultValue={30} step={5} size="sm" />
          <GlassSlider label="高风险阈值" defaultValue={85} size="lg" error="当前值超过建议范围。" />
          <GlassSlider label="禁用范围" defaultValue={45} disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function SelectDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [fruit, setFruit] = useState('apple')
  const [region, setRegion] = useState('')

  const options = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana — 较长选项用于验证窄屏换行' },
    { value: 'cherry', label: 'Cherry（禁用）', disabled: true },
    { value: 'peach', label: 'Peach' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础选择与可清空（Portal 防裁切）"
        description="下拉 listbox 通过 Portal 挂载到 body 并自适应翻转，不会被外层 overflow:hidden 裁切。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSelect, type GlassSelectOption } from "@glassmorphic-ui/react"

const options: GlassSelectOption[] = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana — 较长选项" },
  { value: "cherry", label: "Cherry（禁用）", disabled: true },
  { value: "peach", label: "Peach" },
]

export function BasicSelectDemo() {
  const [value, setValue] = useState("apple")
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <GlassSelect label="默认" options={options} value={value} onChange={setValue} hint="支持方向键与 Enter 选择。" />
      <GlassSelect label="可清空" options={options} value={value} onChange={setValue} clearable />
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <div className="demo-row">
            <GlassSelect label="默认" options={options} value={fruit} onChange={setFruit} hint="支持方向键与 Enter 选择。" />
            <GlassSelect label="可清空" options={options} value={fruit} onChange={setFruit} clearable />
          </div>
          <GlassTag tone="accent">当前值：{fruit || '（空）'}</GlassTag>
        </div>
      </DemoCase>

      <DemoCase
        title="尺寸、错误提示与禁用态"
        description="支持 size='lg'、error 校验告警及 disabled 禁用状态。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassSelect } from "@glassmorphic-ui/react"

export function SelectStatesDemo({ options }) {
  const [region, setRegion] = useState("")
  return (
    <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
      <GlassSelect
        label="部署区域"
        required
        size="lg"
        options={options}
        value={region}
        onChange={setRegion}
        error={region ? undefined : "请先选择一个区域。"}
      />
      <GlassSelect label="禁用状态" options={options} value="cherry" disabled />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ alignItems: 'flex-start' }}>
          <GlassSelect
            label="部署区域"
            required
            size="lg"
            options={options}
            value={region}
            onChange={setRegion}
            error={region ? undefined : '请先选择一个区域。'}
          />
          <GlassSelect label="禁用状态" options={options} value="cherry" disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function ColorPickerDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [color, setColor] = useState('#81e3df')

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控取色与自由编辑 Hex"
        description="整合原生取色器、预设色板与可自由键入/退格的十六进制输入框，失焦自动校验回正。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassColorPicker } from "@glassmorphic-ui/react"

export function AccentColorPickerDemo() {
  const [color, setColor] = useState("#81e3df")
  return <GlassColorPicker label="主题强调色" value={color} onChange={setColor} />
}`}
      >
        <GlassColorPicker label="主题强调色" value={color} onChange={setColor} />
        <div className="demo-menu-aside">
          <strong>实时预览</strong>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 18, height: 18, borderRadius: 6, background: color, border: '1px solid var(--gm-control-border)' }} />
            <code>{color}</code>
          </span>
          <span>可直接选中输入框退格改写 3 位或 6 位十六进制色值。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="自定义预设色板与禁用态"
        description="presets 支持大小写不敏感匹配，disabled 同时锁定色块、输入框与全部预设按钮。"
        backdrop={backdrop}
        code={`import { GlassColorPicker } from "@glassmorphic-ui/react"

export function PresetColorPickerDemo() {
  return (
    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
      <GlassColorPicker
        label="品牌色预设"
        defaultValue="#ff8fa3"
        presets={["#FF8FA3", "#81E3DF", "#FFD188", "#B4C6FF", "#FFFFFF", "#101A37"]}
      />
      <GlassColorPicker label="禁用状态" value="#81e3df" disabled />
    </div>
  )
}`}
      >
        <div className="demo-row" style={{ alignItems: 'flex-start', gap: 24 }}>
          <GlassColorPicker
            label="品牌色预设"
            defaultValue="#ff8fa3"
            presets={['#FF8FA3', '#81E3DF', '#FFD188', '#B4C6FF', '#FFFFFF', '#101A37']}
          />
          <GlassColorPicker label="禁用状态" value={color} disabled />
        </div>
      </DemoCase>
    </div>
  )
}

export function UploadDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [files, setFiles] = useState<GlassUploadFile[]>([
    { uid: 'demo-1', name: 'glass-spec.png', status: 'done' },
  ])

  return (
    <div className="demo-case-list">
      <DemoCase
        title="点击与拖拽上传（带状态流转）"
        description="拖拽时自动校验 accept 与 multiple，支持上传进度条、成功/失败状态及 44px 移除按钮。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassUpload, type GlassUploadFile } from "@glassmorphic-ui/react"

export function BasicUploadDemo() {
  const [fileList, setFileList] = useState<GlassUploadFile[]>([
    { uid: "demo-1", name: "glass-spec.png", status: "done" },
  ])

  return (
    <GlassUpload
      fileList={fileList}
      accept=".jpg,.jpeg,.png,.svg,image/*"
      multiple
      hint="支持 JPG、PNG、SVG，单个文件不超过 5MB"
      onChange={(next) =>
        setFileList((prev) => [
          ...prev,
          ...next.map((f, i) => ({ uid: \`f-\${Date.now()}-\${i}\`, name: f.name, status: "ready" as const })),
        ])
      }
      onRemove={(uid) => setFileList((prev) => prev.filter((item) => item.uid !== uid))}
    />
  )
}`}
      >
        <div className="demo-stack" style={{ maxWidth: 480 }}>
          <GlassUpload
            fileList={files}
            accept=".jpg,.jpeg,.png,.svg,image/*"
            multiple
            hint="支持 JPG、PNG、SVG，单个文件不超过 5MB"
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
            <GlassButton size="sm" onClick={() => setFiles((prev) => prev.map((f, i) => ({ ...f, status: i === 0 ? 'uploading' : f.status, percent: i === 0 ? 58 : f.percent })))}>模拟上传中</GlassButton>
            <GlassButton size="sm" onClick={() => setFiles((prev) => prev.map((f) => ({ ...f, status: 'done', percent: 100 })))}>模拟全部完成</GlassButton>
            <GlassButton size="sm" variant="ghost" onClick={() => setFiles((prev) => prev.map((f, i) => ({ ...f, status: i === 0 ? 'error' : f.status })))}>模拟首项失败</GlassButton>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="禁用上传区"
        description="禁用态同时阻止点击、键盘激活、拖拽投放与列表移除。"
        backdrop={backdrop}
        code={`import { GlassUpload } from "@glassmorphic-ui/react"

export function DisabledUploadDemo() {
  return (
    <GlassUpload
      disabled
      dragText="当前无上传权限"
      hint="请联系管理员开通存储写入权限"
    />
  )
}`}
      >
        <div style={{ width: 'min(480px, 100%)' }}>
          <GlassUpload disabled dragText="当前无上传权限" hint="请联系管理员开通存储写入权限" />
        </div>
      </DemoCase>
    </div>
  )
}
