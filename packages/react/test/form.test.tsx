import { fireEvent, render, screen } from '@testing-library/react'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  GlassCheckbox,
  GlassColorPicker,
  GlassRadio,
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
})
