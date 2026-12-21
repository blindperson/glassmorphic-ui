'use client'

import { useState } from 'react'
import {
  GlassAlert,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassCheckbox,
  GlassDivider,
  GlassEmpty,
  GlassInput,
  GlassProgress,
  GlassRadio,
  GlassSelect,
  GlassSlider,
  GlassSpace,
  GlassSwitch,
  GlassTag,
} from '@glassmorphic-ui/react'
import { join } from '../demos/shared'

export function Playground() {
  const [reduce, setReduce] = useState(false)
  const [background, setBackground] = useState('aurora')
  const [switchOn, setSwitchOn] = useState(true)
  const [checked, setChecked] = useState(false)
  const [fruit, setFruit] = useState('apple')
  const [plan, setPlan] = useState('daily')
  const [volume, setVolume] = useState(65)
  const options = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'cherry', label: 'Cherry', disabled: true },
  ]
  return (
    <article className="doc-page">
      <p className="eyebrow">PLAYGROUND</p>
      <h1>整体验证材质表现</h1>
      <p className="lead">切换站点主题、背景与透明度偏好，实时检查组件可读性；逐组件 API 请前往对应页面。</p>
      <div className={join('playground', `background-${background}`, reduce && 'gm-reduce-transparency')}>
        <div className="play-controls">
          <label>
            背景
            <select value={background} onChange={(event) => setBackground(event.target.value)}>
              <option value="aurora">Aurora</option>
              <option value="sunset">Sunset</option>
              <option value="mesh">Mesh</option>
            </select>
          </label>
          <label>
            <input type="checkbox" checked={reduce} onChange={(event) => setReduce(event.target.checked)} />
            局部降低透明度
          </label>
        </div>
        <div className="play-surface">
          <GlassCard variant="thick" className="demo-card">
            <b>阅读优先的材质层</b>
            <p>复杂背景中使用 thick 表面，透明度降低时自动回退为实色。</p>
            <GlassAlert tone="success" title="状态正常">所有服务可用。</GlassAlert>
            <GlassEmpty icon={false} size="sm" title="暂无待处理异常" />
            <GlassProgress label="发布进度" value={65} formatValue={(value) => `${value}%`} />
            <GlassDivider />
            <GlassSpace>
              <GlassBadge content={3} label="3 条待处理消息"><GlassButton variant="filled">示例操作</GlassButton></GlassBadge>
              <GlassTag tone="accent">A11y ready</GlassTag>
            </GlassSpace>
          </GlassCard>
          <GlassCard variant="regular" className="demo-card">
            <GlassInput label="输入示例" placeholder="输入内容" hint="验证标签与可读性。" />
          </GlassCard>
          <GlassCard variant="regular" className="demo-card">
            <GlassSwitch label="玻璃动效" checked={switchOn} onCheckedChange={setSwitchOn} />
            <GlassCheckbox label="同意条款" checked={checked} onCheckedChange={setChecked} />
            <fieldset className="gm-radio-demo">
              <legend>通知频率</legend>
              <GlassRadio name="play-plan" value="daily" label="每日" checked={plan === 'daily'} onCheckedChange={(next) => { if (next) setPlan('daily') }} />
              <GlassRadio name="play-plan" value="never" label="从不" checked={plan === 'never'} onCheckedChange={(next) => { if (next) setPlan('never') }} />
            </fieldset>
            <GlassSlider label="透明度" value={volume} onValueChange={setVolume} formatValue={(value) => `${value}%`} />
            <GlassSelect label="水果" options={options} value={fruit} onChange={setFruit} />
          </GlassCard>
        </div>
      </div>
    </article>
  )
}
