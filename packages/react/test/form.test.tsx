import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  GlassCheckbox,
  GlassCheckboxGroup,
  GlassColorPicker,
  GlassDatePicker,
  GlassInputNumber,
  GlassRadio,
  GlassRadioGroup,
  GlassSelect,
  GlassSlider,
  GlassSwitch,
  GlassTextarea,
  GlassUpload,
} from '../src/index'

describe('Form control components', () => {
  it('GlassSwitch toggles with click and exposes switch role', () => {
    function ControlledSwitch() {
      const [checked, setChecked] = useState(false)
      return <GlassSwitch label="Airplane mode" checked={checked} onCheckedChange={setChecked} />
    }
    render(<ControlledSwitch />)
    const sw = screen.getByRole('switch', { name: 'Airplane mode' })
    expect(sw).not.toBeChecked()
    fireEvent.click(sw)
    expect(sw).toBeChecked()
    fireEvent.click(sw)
    expect(sw).not.toBeChecked()
  })

  it('GlassCheckbox supports checked and indeterminate', () => {
    const onCheckedChange = vi.fn()
    render(<GlassCheckbox label="Select all" indeterminate onCheckedChange={onCheckedChange} />)
    const cb = screen.getByRole('checkbox', { name: 'Select all' })
    expect(cb).toHaveProperty('indeterminate', true)
    fireEvent.click(cb)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(cb).toHaveProperty('indeterminate', true)
  })

  it('keeps disabled native switch & checkbox controls inert', () => {
    const onSwitchChange = vi.fn()
    const onCheckboxChange = vi.fn()
    render(
      <>
        <GlassSwitch label="Disabled switch" disabled onCheckedChange={onSwitchChange} />
        <GlassCheckbox label="Disabled checkbox" disabled onCheckedChange={onCheckboxChange} />
      </>,
    )
    fireEvent.click(screen.getByRole('switch', { name: 'Disabled switch' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Disabled checkbox' }))
    expect(onSwitchChange).not.toHaveBeenCalled()
    expect(onCheckboxChange).not.toHaveBeenCalled()
  })

  it('GlassSelect opens with keyboard, navigates skipping disabled options, supports clearable & active-descendant repair', () => {
    const options = [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry', disabled: true },
    ]
    const onChange = vi.fn()
    render(<GlassSelect label="Fruit" options={options} onChange={onChange} />)

    const trigger = screen.getByRole('combobox', { name: 'Fruit' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(trigger)
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('option', { name: 'Banana' }))
    expect(onChange).toHaveBeenCalledWith('banana')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    const { rerender, container } = render(
      <>
        <GlassSelect label="Letter" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B', disabled: true }, { value: 'c', label: 'C' }]} />
        <GlassSelect label="Clearable" options={[{ value: 'apple', label: 'Apple' }]} defaultValue="apple" clearable onChange={onChange} />
      </>,
    )
    const letterTrigger = screen.getByRole('combobox', { name: 'Letter' })
    letterTrigger.focus()
    fireEvent.keyDown(letterTrigger, { key: 'ArrowDown' })
    expect(screen.getByRole('option', { name: 'A' })).toHaveClass('gm-select-option-highlighted')
    fireEvent.keyDown(screen.getByRole('listbox'), { key: 'ArrowDown' })
    expect(screen.getByRole('option', { name: 'C' })).toHaveClass('gm-select-option-highlighted')
    fireEvent.keyDown(letterTrigger, { key: 'Escape' })
    expect(letterTrigger).toHaveAttribute('aria-expanded', 'false')
    expect(letterTrigger).toHaveFocus()

    const clearTrigger = screen.getByRole('combobox', { name: 'Clearable' })
    const clearBtn = screen.getByRole('button', { name: '清空选择' })
    expect(clearTrigger.contains(clearBtn)).toBe(false)
    expect(container.querySelector('button button')).toBeNull()
    fireEvent.click(clearBtn)
    expect(clearTrigger).toHaveFocus()

    rerender(<GlassSelect label="Dynamic" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />)
    const dynTrigger = screen.getByRole('combobox', { name: 'Dynamic' })
    fireEvent.click(dynTrigger)
    fireEvent.keyDown(dynTrigger, { key: 'ArrowDown' })
    const oldId = dynTrigger.getAttribute('aria-activedescendant')
    rerender(<GlassSelect label="Dynamic" options={[{ value: 'a', label: 'A' }]} />)
    expect(dynTrigger).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'A' }).id)
    expect(document.getElementById(oldId!)).toBeNull()
  })

  it('GlassRadio uses native grouping, controlled callbacks, and passthrough attributes', () => {
    const onCheckedChange = vi.fn()
    const onChange = vi.fn()
    const disabledChange = vi.fn()
    function ControlledRadio() {
      const [checked, setChecked] = useState(false)
      return <GlassRadio label="Controlled" checked={checked} onCheckedChange={(next) => { onCheckedChange(next); setChecked(next) }} onChange={onChange} />
    }
    render(
      <>
        <GlassRadio id="plan-basic" name="plan" value="basic" label="Basic" defaultChecked />
        <GlassRadio id="plan-pro" name="plan" value="pro" label="Pro" />
        <ControlledRadio />
        <GlassRadio label="Disabled radio" disabled onCheckedChange={disabledChange} />
        <GlassRadio label="Detailed" size="lg" className="custom-radio" aria-invalid="true" aria-describedby="radio-help" data-kind="detail" />
      </>,
    )
    const basic = screen.getByRole('radio', { name: 'Basic' })
    const pro = screen.getByRole('radio', { name: 'Pro' })
    expect(basic).toBeChecked()
    fireEvent.click(pro)
    expect(pro).toBeChecked()
    expect(basic).not.toBeChecked()

    fireEvent.click(screen.getByRole('radio', { name: 'Controlled' }))
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('radio', { name: 'Disabled radio' }))
    expect(disabledChange).not.toHaveBeenCalled()

    const detailed = screen.getByRole('radio', { name: 'Detailed' })
    expect(detailed).toHaveAttribute('aria-invalid', 'true')
    expect(detailed).toHaveAttribute('aria-describedby', 'radio-help')
    expect(detailed.closest('label')).toHaveClass('gm-radio-lg', 'custom-radio')
  })

  it('GlassSlider normalizes values, updates uncontrolled/controlled modes, and handles ARIA descriptions', () => {
    const onValueChange = vi.fn()
    const onChange = vi.fn()
    render(
      <>
        <GlassSlider label="Volume" defaultValue={20} min={0} max={80} step={5} onValueChange={onValueChange} onChange={onChange} />
        <GlassSlider label="Progress" value={30} formatValue={(v) => `${v}%`} hint="Choose progress" error="Invalid progress" aria-invalid="false" />
        <GlassSlider label="Clamped high" value={200} max={100} formatValue={(v) => `${v}%`} />
        <GlassSlider label="Non-finite" value={Infinity} min={NaN} max={Infinity} step={NaN} />
      </>,
    )
    const slider = screen.getByRole('slider', { name: 'Volume' })
    fireEvent.change(slider, { target: { value: '40' } })
    expect(onValueChange).toHaveBeenCalledWith(40)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(slider).toHaveValue('40')

    const progress = screen.getByRole('slider', { name: 'Progress' })
    expect(progress).toHaveAttribute('aria-valuetext', '30%')
    expect(progress).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid progress')

    expect(screen.getByRole('slider', { name: 'Clamped high' })).toHaveValue('100')
    expect(screen.getByRole('slider', { name: 'Non-finite' }).getAttribute('style')).not.toMatch(/NaN|Infinity/)
  })

  it('GlassColorPicker allows typing partial hex input and matches presets case-insensitively', () => {
    const onChange = vi.fn()
    render(<GlassColorPicker label="Accent" value="#81e3df" onChange={onChange} presets={['#81E3DF', '#FF0000']} />)
    const native = screen.getByLabelText('Accent') as HTMLInputElement
    expect(native.type).toBe('color')

    const hex = screen.getByLabelText('Accent 十六进制值') as HTMLInputElement
    fireEvent.change(hex, { target: { value: '#12' } })
    expect(hex.value).toBe('#12')
    expect(onChange).not.toHaveBeenCalled()

    fireEvent.change(hex, { target: { value: '#123456' } })
    expect(onChange).toHaveBeenCalledWith('#123456')

    fireEvent.change(hex, { target: { value: 'invalid' } })
    fireEvent.blur(hex)
    expect(hex.value).toBe('#81e3df')

    expect(screen.getByRole('button', { name: '选择 #81E3DF' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('GlassUpload handles file selection, remove, accept & multiple on drop, and disabled state', () => {
    const onChange = vi.fn()
    const onRemove = vi.fn()
    const { rerender } = render(
      <GlassUpload
        accept=".png"
        multiple={false}
        onChange={onChange}
        onRemove={onRemove}
        fileList={[{ uid: '1', name: 'report.pdf', status: 'ready' }]}
      />,
    )
    const zone = screen.getByRole('button', { name: '点击或拖拽文件到此处上传' })
    const txt = new File(['a'], 'notes.txt', { type: 'text/plain' })
    const png1 = new File(['b'], 'a.png', { type: 'image/png' })
    const png2 = new File(['c'], 'b.png', { type: 'image/png' })
    fireEvent.drop(zone, { dataTransfer: { files: [txt, png1, png2] } })
    expect(onChange).toHaveBeenCalledWith([png1])

    fireEvent.click(screen.getByRole('button', { name: '移除 report.pdf' }))
    expect(onRemove).toHaveBeenCalledWith('1')

    rerender(<GlassUpload disabled onChange={onChange} />)
    expect(screen.getByRole('button', { name: '点击或拖拽文件到此处上传' })).toHaveAttribute('aria-disabled', 'true')
  })

  it('GlassTextarea associates label, hint, error, live char count, and forwardRef', () => {
    const ref = createRef<HTMLTextAreaElement>()
    function ControlledTextarea() {
      const [val, setVal] = useState('hi')
      return (
        <GlassTextarea
          ref={ref}
          label="备注"
          hint="最多 100 字"
          error="内容过短"
          maxLength={100}
          showCount
          value={val}
          onChange={(e) => setVal(e.target.value)}
        />
      )
    }
    render(<ControlledTextarea />)
    const textarea = screen.getByLabelText('备注') as HTMLTextAreaElement
    expect(ref.current).toBe(textarea)
    expect(textarea).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('内容过短')
    expect(screen.getByText('2 / 100')).toBeInTheDocument()

    fireEvent.change(textarea, { target: { value: 'hello world' } })
    expect(screen.getByText('11 / 100')).toBeInTheDocument()
  })

  it('GlassInputNumber supports stepping, precision rounding, keyboard shortcuts, and clamping on blur', () => {
    const onValueChange = vi.fn()
    const ref = createRef<HTMLInputElement>()
    render(
      <GlassInputNumber
        ref={ref}
        label="模糊半径"
        defaultValue={1.1}
        min={0}
        max={5}
        step={0.2}
        precision={1}
        onValueChange={onValueChange}
      />,
    )
    const spin = screen.getByRole('spinbutton', { name: '模糊半径' }) as HTMLInputElement
    expect(ref.current).toBe(spin)
    expect(spin).toHaveAttribute('aria-valuemin', '0')
    expect(spin).toHaveAttribute('aria-valuemax', '5')
    expect(spin).toHaveAttribute('aria-valuenow', '1.1')

    fireEvent.click(screen.getByRole('button', { name: '增加 模糊半径' }))
    expect(onValueChange).toHaveBeenLastCalledWith(1.3)
    expect(spin.value).toBe('1.3')

    fireEvent.keyDown(spin, { key: 'End' })
    expect(onValueChange).toHaveBeenLastCalledWith(5)
    expect(screen.getByRole('button', { name: '增加 模糊半径' })).toBeDisabled()

    fireEvent.change(spin, { target: { value: '-99' } })
    fireEvent.blur(spin)
    expect(onValueChange).toHaveBeenLastCalledWith(0)
    expect(spin.value).toBe('0.0')
  })

  it('GlassRadioGroup and GlassCheckboxGroup manage group values with semantic fieldset and legend', () => {
    const onRadio = vi.fn()
    const onCheck = vi.fn()
    render(
      <>
        <GlassRadioGroup
          label="材质等级"
          defaultValue="regular"
          onValueChange={onRadio}
          optionType="card"
          options={[
            { value: 'regular', label: 'Regular' },
            { value: 'thick', label: 'Thick', description: '高可读性' },
          ]}
        />
        <GlassCheckboxGroup
          label="启用特性"
          defaultValue={['a11y']}
          onValueChange={onCheck}
          options={[
            { value: 'a11y', label: '无障碍' },
            { value: 'ssr', label: 'SSR' },
          ]}
        />
      </>,
    )

    fireEvent.click(screen.getByRole('radio', { name: /Thick/ }))
    expect(onRadio).toHaveBeenLastCalledWith('thick')

    fireEvent.click(screen.getByRole('checkbox', { name: 'SSR' }))
    expect(onCheck).toHaveBeenLastCalledWith(['a11y', 'ssr'])
  })

  it('GlassDatePicker opens portal calendar, respects min/max bounds, selects dates, clears, and closes on Escape', () => {
    const onChange = vi.fn()
    render(
      <GlassDatePicker
        label="发布日期"
        defaultValue="2026-12-15"
        min="2026-12-10"
        max="2026-12-20"
        onChange={onChange}
      />,
    )
    const trigger = screen.getByRole('button', { name: /发布日期/ })
    fireEvent.click(trigger)
    expect(screen.getByRole('dialog', { name: '发布日期 日历选择' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '2026-12-09' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '2026-12-21' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: '2026-12-18' }))
    expect(onChange).toHaveBeenLastCalledWith('2026-12-18')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '清除日期' }))
    expect(onChange).toHaveBeenLastCalledWith(null)

    fireEvent.click(trigger)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('GlassSelect supports searchable filtering, grouped options, and multiple tag selection with maxTagCount', () => {
    const onValuesChange = vi.fn()
    render(
      <GlassSelect
        label="技术栈"
        multiple
        searchable
        maxTagCount={1}
        defaultValues={['react']}
        onValuesChange={onValuesChange}
        options={[
          { value: 'react', label: 'React', group: '前端' },
          { value: 'next', label: 'Next.js', group: '前端' },
          { value: 'rust', label: 'Rust', group: '后端' },
        ]}
      />,
    )
    const combo = screen.getByRole('combobox', { name: '技术栈' })
    fireEvent.click(combo)
    const search = screen.getByPlaceholderText('搜索选项…')
    fireEvent.change(search, { target: { value: 'next' } })
    expect(screen.queryByRole('option', { name: 'Rust' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('option', { name: /Next\.js/ }))
    expect(onValuesChange).toHaveBeenLastCalledWith(['react', 'next'])
    expect(screen.getByText('+1')).toBeInTheDocument()
  })

  it('GlassSlider supports clickable marks, GlassUpload validates maxSize/maxCount, and GlassDatePicker supports range & presets', () => {
    const onSlider = vi.fn()
    const onReject = vi.fn()
    const onRange = vi.fn()
    render(
      <>
        <GlassSlider label="音量" defaultValue={20} marks={{ 0: '静音', 50: '一半', 100: '最大' }} onValueChange={onSlider} />
        <GlassUpload
          maxSize={5}
          maxCount={2}
          listType="picture"
          onReject={onReject}
          fileList={[{ uid: 'u1', name: 'ok.png', status: 'done' }]}
        />
        <GlassDatePicker
          label="统计区间"
          range
          onRangeChange={onRange}
          presets={[{ label: '固定周', value: ['2026-12-10', '2026-12-16'] }]}
        />
      </>,
    )
    fireEvent.click(screen.getByRole('button', { name: '一半' }))
    expect(onSlider).toHaveBeenLastCalledWith(50)

    const zone = screen.getByRole('button', { name: '点击或拖拽文件到此处上传' })
    const bigFile = new File(['0123456789'], 'big.png', { type: 'image/png' })
    fireEvent.drop(zone, { dataTransfer: { files: [bigFile] } })
    expect(onReject).toHaveBeenCalledWith([{ file: bigFile, reason: 'size' }])

    fireEvent.click(screen.getByRole('button', { name: /统计区间/ }))
    fireEvent.click(screen.getByRole('button', { name: '固定周' }))
    expect(onRange).toHaveBeenLastCalledWith(['2026-12-10', '2026-12-16'])
  })

  it('GlassSwitch disables interaction and marks aria-busy when loading is true', () => {
    const onChange = vi.fn()
    render(<GlassSwitch label="异步同步" checked loading onCheckedChange={onChange} />)
    const sw = screen.getByRole('switch', { name: '异步同步' })
    expect(sw).toBeDisabled()
    expect(sw).toHaveAttribute('aria-busy', 'true')
    fireEvent.click(sw)
    expect(onChange).not.toHaveBeenCalled()
  })
})
