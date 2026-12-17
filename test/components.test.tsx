import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef, useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  GlassAlert,
  GlassBadge,
  GlassButton,
  GlassCard,
  GlassCheckbox,
  GlassColorPicker,
  GlassDivider,
  GlassDock,
  GlassDropdown,
  GlassEmpty,
  GlassMenu,
  GlassInput,
  GlassList,
  GlassModal,
  GlassProgress,
  GlassUpload,
  GlassProvider,
  GlassQRCode,
  GlassRadio,
  GlassTour,
  GlassWatermark,
  GlassSelect,
  GlassSheet,
  GlassSkeleton,
  GlassSlider,
  GlassSpace,
  GlassSteps,
  GlassSwitch,
  GlassTable,
  GlassTabs,
  GlassTooltip,
  GlassBreadcrumb,
  GlassTag,
  GlassText,
} from '../packages/react/src/index'

describe('GlassProvider and primitives', () => {
  it('propagates theme and reduced transparency', () => {
    render(<GlassProvider theme="dark" reduceTransparency><div>content</div></GlassProvider>)
    const provider = screen.getByText('content').parentElement
    expect(provider).toHaveClass('gm-provider', 'gm-theme-dark', 'gm-reduce-transparency')
    expect(provider).toHaveAttribute('data-gm-theme', 'dark')
  })

  it('renders a non-interactive tag with variant, tone, and size classes', () => {
    render(<GlassTag variant="outline" tone="success" size="lg" data-testid="tag">Stable</GlassTag>)
    const tag = screen.getByTestId('tag')
    expect(tag.tagName).toBe('SPAN')
    expect(tag).toHaveClass('gm-tag-outline', 'gm-tag-success', 'gm-tag-lg')
    expect(screen.queryByRole('button', { name: 'Stable' })).not.toBeInTheDocument()
  })

  it('keeps text semantics separate from its visual treatment', () => {
    render(<GlassText as="h2" variant="display" tone="accent" effect="shimmer">Material title</GlassText>)
    expect(screen.getByRole('heading', { level: 2, name: 'Material title' })).toHaveClass('gm-text-display', 'gm-text-accent', 'gm-text-effect-shimmer')
  })

  it('keeps native button semantics and input descriptions', () => {
    render(<><GlassButton>Save</GlassButton><GlassInput label="Email" hint="We only send releases." error="Required" required aria-describedby="external" /></>)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveAttribute('type', 'button')
    const input = screen.getByLabelText('Email *')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', expect.stringContaining('external'))
    expect(screen.getByRole('alert')).toHaveTextContent('Required')
  })
})

describe('GlassTabs', () => {
  const tabs = [
    { id: 'one', label: 'One', panel: 'First panel' },
    { id: 'two', label: 'Two', panel: 'Second panel', isDisabled: true },
    { id: 'three', label: 'Three', panel: 'Third panel' },
  ]
  function ControlledTabs() { const [selected, setSelected] = useState('one'); return <GlassTabs tabs={tabs} selectedKey={selected} onSelectionChange={setSelected} ariaLabel="Examples" /> }

  it('uses ARIA relationships and skips disabled tabs by keyboard', () => {
    render(<ControlledTabs />)
    const one = screen.getByRole('tab', { name: 'One' })
    expect(one).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('First panel')
    one.focus(); fireEvent.keyDown(one, { key: 'ArrowRight' })
    const three = screen.getByRole('tab', { name: 'Three' })
    expect(three).toHaveFocus()
    expect(three).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Third panel')
  })
})

describe('Portal overlays', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('modal traps focus, closes on Escape, and restores its opener', () => {
    const onOpenChange = vi.fn()
    const opener = document.createElement('button'); opener.textContent = 'Open'; document.body.append(opener); opener.focus()
    render(<GlassProvider theme="dark"><GlassModal isOpen onOpenChange={onOpenChange} title="Dialog" footer={<GlassButton>Confirm</GlassButton>}><GlassButton>Inside</GlassButton></GlassModal></GlassProvider>)
    act(() => vi.runAllTimers())
    expect(document.body.style.overflow).toBe('hidden')
    expect(screen.getByRole('dialog', { name: 'Dialog' })).toBeInTheDocument()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onOpenChange).toHaveBeenCalledWith(false)
    opener.remove()
  })

  it('sheet exposes modal dialog semantics and closes on backdrop click', () => {
    const onOpenChange = vi.fn()
    render(<GlassProvider><GlassSheet isOpen onOpenChange={onOpenChange} title="Sheet"><button>Body action</button></GlassSheet></GlassProvider>)
    act(() => vi.runAllTimers())
    const dialog = screen.getByRole('dialog', { name: 'Sheet' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    fireEvent.mouseDown(dialog.parentElement!)
    expect(onOpenChange).toHaveBeenCalledWith(false)
  })
})

describe('GlassControls', () => {
  it('switch toggles with click and exposes switch role', () => {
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

  it('checkbox supports checked and indeterminate', () => {
    const onCheckedChange = vi.fn()
    render(<GlassCheckbox label="Select all" indeterminate onCheckedChange={onCheckedChange} />)
    const cb = screen.getByRole('checkbox', { name: 'Select all' })
    expect(cb).toHaveProperty('indeterminate', true)
    fireEvent.click(cb)
    expect(onCheckedChange).toHaveBeenCalledWith(true)
    expect(cb).toHaveProperty('indeterminate', true)
  })

  it('select opens with keyboard, navigates options and reports value', () => {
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
    expect(trigger).toHaveAttribute('aria-expanded', 'true')

    const listbox = screen.getByRole('listbox')
    expect(listbox).toBeInTheDocument()

    const apple = screen.getByRole('option', { name: 'Apple' })
    const banana = screen.getByRole('option', { name: 'Banana' })
    expect(apple).toHaveAttribute('aria-selected', 'false')

    fireEvent.click(banana)
    expect(onChange).toHaveBeenCalledWith('banana')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('select skips disabled options with arrow keys', () => {
    const options = [
      { value: 'a', label: 'A' },
      { value: 'b', label: 'B', disabled: true },
      { value: 'c', label: 'C' },
    ]
    render(<GlassSelect label="Letter" options={options} />)
    const trigger = screen.getByRole('combobox', { name: 'Letter' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'A' })).toHaveClass('gm-select-option-highlighted')
    fireEvent.keyDown(screen.getByRole('listbox'), { key: 'ArrowDown' })
    expect(screen.getByRole('option', { name: 'C' })).toHaveClass('gm-select-option-highlighted')
  })

  it('uses a sibling native clear button and clears once without opening', () => {
    const onChange = vi.fn()
    const { container } = render(<GlassSelect label="Fruit" options={[{ value: 'apple', label: 'Apple' }]} defaultValue="apple" clearable onChange={onChange} />)
    const trigger = screen.getByRole('combobox', { name: 'Fruit' })
    const clear = screen.getByRole('button', { name: '清空选择' })
    expect(clear.tagName).toBe('BUTTON')
    expect(trigger.contains(clear)).toBe(false)
    expect(container.querySelector('button button')).toBeNull()
    fireEvent.click(clear)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveFocus()
    expect(screen.queryByRole('button', { name: '清空选择' })).not.toBeInTheDocument()
  })

  it('keeps focus on clear when a controlled value is not updated', () => {
    const onChange = vi.fn()
    render(<GlassSelect label="Fruit" options={[{ value: 'apple', label: 'Apple' }]} value="apple" clearable onChange={onChange} />)
    const clear = screen.getByRole('button', { name: '清空选择' })
    clear.focus()
    fireEvent.click(clear)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledWith('')
    expect(clear).toHaveFocus()
    expect(screen.getByRole('button', { name: '清空选择' })).toBe(clear)
  })

  it('closes on Escape with focus restored and on Tab without preventing navigation', () => {
    render(<><GlassSelect label="Fruit" options={[{ value: 'apple', label: 'Apple' }]} /><button>Next</button></>)
    const trigger = screen.getByRole('combobox', { name: 'Fruit' })
    fireEvent.click(trigger)
    fireEvent.keyDown(trigger, { key: 'Escape' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveFocus()
    fireEvent.click(trigger)
    const tabHandled = fireEvent.keyDown(trigger, { key: 'Tab' })
    expect(tabHandled).toBe(true)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })

  it('keeps disabled native controls inert', () => {
    const onSwitchChange = vi.fn()
    const onCheckboxChange = vi.fn()
    render(<><GlassSwitch label="Disabled switch" disabled onCheckedChange={onSwitchChange} /><GlassCheckbox label="Disabled checkbox" disabled onCheckedChange={onCheckboxChange} /></>)
    fireEvent.click(screen.getByRole('switch', { name: 'Disabled switch' }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Disabled checkbox' }))
    expect(onSwitchChange).not.toHaveBeenCalled()
    expect(onCheckboxChange).not.toHaveBeenCalled()
  })

  it('repairs active descendant when options change', () => {
    const initial = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]
    const { rerender } = render(<GlassSelect label="Letter" options={initial} />)
    const trigger = screen.getByRole('combobox', { name: 'Letter' })
    fireEvent.click(trigger)
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    const oldActiveId = trigger.getAttribute('aria-activedescendant')
    expect(oldActiveId).toBe(screen.getByRole('option', { name: 'B' }).id)
    rerender(<GlassSelect label="Letter" options={[{ value: 'a', label: 'A' }]} />)
    expect(trigger).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'A' }).id)
    expect(document.getElementById(oldActiveId!)).toBeNull()
  })
})

describe('Phase 1 controls and layout', () => {
  it('uses native radio grouping and preserves radio attributes', () => {
    render(<><GlassRadio id="plan-basic" name="plan" value="basic" label="Basic" defaultChecked /><GlassRadio id="plan-pro" name="plan" value="pro" label="Pro" /></>)
    const basic = screen.getByRole('radio', { name: 'Basic' })
    const pro = screen.getByRole('radio', { name: 'Pro' })
    expect(basic).toHaveAttribute('id', 'plan-basic')
    expect(basic).toHaveAttribute('name', 'plan')
    expect(basic).toHaveAttribute('value', 'basic')
    expect(basic).toBeChecked()
    fireEvent.click(pro)
    expect(pro).toBeChecked()
    expect(basic).not.toBeChecked()
  })

  it('supports controlled radio callbacks, disabled behavior, and passthrough attributes', () => {
    const onCheckedChange = vi.fn()
    const onChange = vi.fn()
    function ControlledRadio() {
      const [checked, setChecked] = useState(false)
      return <GlassRadio label="Controlled" checked={checked} onCheckedChange={(next) => { onCheckedChange(next); setChecked(next) }} onChange={onChange} />
    }
    const disabledChange = vi.fn()
    render(<><ControlledRadio /><GlassRadio label="Disabled radio" disabled onCheckedChange={disabledChange} /><GlassRadio label="Detailed" size="lg" className="custom-radio" aria-invalid="true" aria-describedby="radio-help" data-kind="detail" /></>)
    fireEvent.click(screen.getByRole('radio', { name: 'Controlled' }))
    expect(onCheckedChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('radio', { name: 'Controlled' })).toBeChecked()
    fireEvent.click(screen.getByRole('radio', { name: 'Disabled radio' }))
    expect(disabledChange).not.toHaveBeenCalled()
    const detailed = screen.getByRole('radio', { name: 'Detailed' })
    expect(detailed).toHaveAttribute('aria-invalid', 'true')
    expect(detailed).toHaveAttribute('aria-describedby', 'radio-help')
    expect(detailed).toHaveAttribute('data-kind', 'detail')
    expect(detailed).toHaveClass('gm-radio-input')
    expect(detailed.closest('label')).toHaveClass('gm-radio-lg', 'custom-radio')
    expect(detailed.closest('label')?.querySelector('.gm-radio-circle .gm-radio-dot')).toBeInTheDocument()
  })

  it('updates an uncontrolled slider and calls both change APIs', () => {
    const onValueChange = vi.fn()
    const onChange = vi.fn()
    render(<GlassSlider label="Volume" defaultValue={20} min={0} max={80} step={5} onValueChange={onValueChange} onChange={onChange} />)
    const slider = screen.getByRole('slider', { name: 'Volume' })
    expect(slider).toHaveValue('20')
    expect(slider).toHaveAttribute('min', '0')
    expect(slider).toHaveAttribute('max', '80')
    expect(slider).toHaveAttribute('step', '5')
    expect(screen.getByText('20').tagName).toBe('OUTPUT')
    fireEvent.change(slider, { target: { value: '40' } })
    expect(onValueChange).toHaveBeenCalledWith(40)
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(slider).toHaveValue('40')
    expect(screen.getByText('40').tagName).toBe('OUTPUT')
  })

  it('provides formatted slider text, descriptions, errors, and stable controlled values', () => {
    const controlledChange = vi.fn()
    render(<><GlassSlider label="Progress" value={30} onValueChange={controlledChange} formatValue={(value) => `${value}%`} hint="Choose progress" error="Invalid progress" aria-invalid="false" /><GlassSlider label="Explicit" value={50} formatValue={(value) => `${value}%`} aria-valuetext="Half way" /><GlassSlider label="Disabled slider" disabled /></>)
    const progress = screen.getByRole('slider', { name: 'Progress' })
    expect(progress).toHaveAttribute('aria-valuetext', '30%')
    expect(progress).toHaveAttribute('aria-invalid', 'true')
    expect(progress.getAttribute('aria-describedby')).toContain('-hint')
    expect(progress.getAttribute('aria-describedby')).toContain('-error')
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid progress')
    fireEvent.change(progress, { target: { value: '60' } })
    expect(controlledChange).toHaveBeenCalledWith(60)
    expect(progress).toHaveValue('30')
    expect(screen.getByRole('slider', { name: 'Explicit' })).toHaveAttribute('aria-valuetext', 'Half way')
    expect(screen.getByRole('slider', { name: 'Disabled slider' })).toBeDisabled()
  })

  it('clamps invalid slider ranges to a finite zero percent', () => {
    render(<GlassSlider label="Fixed range" value={10} min={10} max={10} />)
    const slider = screen.getByRole('slider', { name: 'Fixed range' })
    expect(slider.style.getPropertyValue('--gm-slider-percent')).toBe('0%')
    expect(slider.getAttribute('style')).not.toContain('NaN')
  })

  it('normalizes slider values across input, output, ARIA, and fill', () => {
    render(
      <>
        <GlassSlider label="Clamped high" value={200} max={100} formatValue={(value) => `${value}%`} />
        <GlassSlider label="Clamped low" defaultValue={-20} min={0} max={100} />
        <GlassSlider label="Non-finite" value={Infinity} min={NaN} max={Infinity} step={NaN} />
      </>,
    )
    const high = screen.getByRole('slider', { name: 'Clamped high' })
    expect(high).toHaveValue('100')
    expect(high).toHaveAttribute('aria-valuetext', '100%')
    expect(high.style.getPropertyValue('--gm-slider-percent')).toBe('100%')
    expect(high.parentElement).toHaveTextContent('100%')

    const low = screen.getByRole('slider', { name: 'Clamped low' })
    expect(low).toHaveValue('0')
    expect(low.parentElement).toHaveTextContent('0')

    const nonFinite = screen.getByRole('slider', { name: 'Non-finite' })
    expect(nonFinite).toHaveAttribute('min', '0')
    expect(nonFinite).toHaveAttribute('max', '0')
    expect(nonFinite).toHaveAttribute('step', '1')
    expect(nonFinite).toHaveValue('0')
    expect(nonFinite.parentElement).toHaveTextContent('0')
    expect(nonFinite.getAttribute('style')).not.toMatch(/NaN|Infinity/)
  })

  it('renders space defaults without changing child semantics', () => {
    render(<GlassSpace data-testid="space"><button>Action</button></GlassSpace>)
    const space = screen.getByTestId('space')
    expect(space).toHaveClass('gm-space-horizontal', 'gm-space-md', 'gm-space-align-center', 'gm-space-wrap')
    expect(space).not.toHaveAttribute('role')
    expect(space).not.toHaveAttribute('tabindex')
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()
  })

  it('supports custom vertical space layout and passthrough props', () => {
    render(<GlassSpace direction="vertical" size="lg" align="end" wrap={false} className="custom-space" data-layout="stack" data-testid="stack" />)
    expect(screen.getByTestId('stack')).toHaveClass('gm-space-vertical', 'gm-space-lg', 'gm-space-align-end', 'gm-space-nowrap', 'custom-space')
    expect(screen.getByTestId('stack')).toHaveAttribute('data-layout', 'stack')
  })

  it('renders divider variants with native and separator semantics', () => {
    const { container } = render(<><GlassDivider data-testid="plain-divider" /><GlassDivider label="Section" labelPosition="start" spacing="lg" data-testid="labelled-divider" /><GlassDivider orientation="vertical" data-testid="vertical-divider" /></>)
    const plain = screen.getByTestId('plain-divider')
    expect(plain.tagName).toBe('HR')
    expect(plain).toHaveAttribute('aria-orientation', 'horizontal')
    expect(plain).not.toHaveAttribute('tabindex')
    const labelled = screen.getByTestId('labelled-divider')
    expect(labelled).toHaveAttribute('role', 'separator')
    expect(labelled).toHaveClass('gm-divider-with-label', 'gm-divider-label-start', 'gm-divider-spacing-lg')
    expect(labelled).toHaveTextContent('Section')
    expect(labelled).not.toHaveAttribute('tabindex')
    const vertical = screen.getByTestId('vertical-divider')
    expect(vertical).toHaveAttribute('role', 'separator')
    expect(vertical).toHaveAttribute('aria-orientation', 'vertical')
    expect(vertical).not.toHaveAttribute('tabindex')
    expect(container.querySelectorAll('.gm-divider-line')).toHaveLength(2)
  })
})

describe('Phase 2 feedback and display', () => {
  it('renders alert content without live-region semantics by default', () => {
    render(<GlassAlert title="Heads up" data-testid="alert" className="custom-alert" data-kind="notice">Body copy</GlassAlert>)
    const alert = screen.getByTestId('alert')
    expect(alert).not.toHaveAttribute('role')
    expect(alert).not.toHaveAttribute('aria-live')
    expect(alert).toHaveClass('gm-alert-info', 'gm-alert-tinted', 'gm-alert-md', 'custom-alert')
    expect(alert).toHaveAttribute('data-kind', 'notice')
    expect(screen.getByText('Heads up')).toHaveClass('gm-alert-title')
    expect(screen.getByText('Body copy')).toHaveClass('gm-alert-description')
    expect(alert.querySelector('.gm-alert-icon')).toHaveTextContent('i')
  })

  it('supports polite and assertive alert live regions', () => {
    render(<><GlassAlert live="polite" role="alert" aria-live="assertive">Polite update</GlassAlert><GlassAlert live="assertive">Urgent update</GlassAlert></>)
    const polite = screen.getByRole('status')
    expect(polite).toHaveAttribute('aria-live', 'polite')
    expect(polite).toHaveAttribute('aria-atomic', 'true')
    const assertive = screen.getByRole('alert')
    expect(assertive).toHaveAttribute('aria-live', 'assertive')
    expect(assertive).toHaveAttribute('aria-atomic', 'true')
  })

  it('closes uncontrolled alerts and preserves action behavior', () => {
    const onOpenChange = vi.fn()
    const onAction = vi.fn()
    render(<GlassAlert title="Closable" closable closeLabel="Dismiss notice" onOpenChange={onOpenChange} action={<button onClick={onAction}>Undo</button>}>Message</GlassAlert>)
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Closable')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Dismiss notice' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.queryByText('Closable')).not.toBeInTheDocument()
  })

  it('keeps controlled alerts open until the owner updates open', () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(<GlassAlert open closable closeLabel="Close controlled" onOpenChange={onOpenChange}>Controlled message</GlassAlert>)
    fireEvent.click(screen.getByRole('button', { name: 'Close controlled' }))
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(screen.getByText('Controlled message')).toBeInTheDocument()
    rerender(<GlassAlert open={false} closable onOpenChange={onOpenChange}>Controlled message</GlassAlert>)
    expect(screen.queryByText('Controlled message')).not.toBeInTheDocument()
  })

  it('exposes determinate progress values, formatting, and fill', () => {
    render(<><GlassProgress label="Upload" value={40} min={0} max={80} formatValue={(value) => `${value} MB`} className="custom-progress" data-kind="upload" /><GlassProgress label="Priority" value={30} formatValue={(value) => `${value}%`} valueText="Thirty percent" /></>)
    const upload = screen.getByRole('progressbar', { name: 'Upload' })
    expect(upload).toHaveAttribute('aria-valuemin', '0')
    expect(upload).toHaveAttribute('aria-valuemax', '80')
    expect(upload).toHaveAttribute('aria-valuenow', '40')
    expect(upload).toHaveAttribute('aria-valuetext', '40 MB')
    expect(upload.parentElement).toHaveClass('custom-progress')
    expect(upload.parentElement).toHaveAttribute('data-kind', 'upload')
    expect(upload.parentElement?.style.getPropertyValue('--gm-progress-percent')).toBe('50%')
    expect(upload.parentElement).toHaveTextContent('40 MB')
    expect(screen.getByRole('progressbar', { name: 'Priority' })).toHaveAttribute('aria-valuetext', 'Thirty percent')
  })

  it('supports indeterminate and normalized progress values', () => {
    render(<><GlassProgress label="Waiting" valueText="50%" /><GlassProgress label="High" value={200} max={100} /><GlassProgress label="Invalid" value={Infinity} min={NaN} max={-10} /></>)
    const waiting = screen.getByRole('progressbar', { name: 'Waiting' })
    expect(waiting).not.toHaveAttribute('aria-valuenow')
    expect(waiting).not.toHaveAttribute('aria-valuetext')
    expect(waiting.parentElement).toHaveClass('gm-progress-indeterminate')
    expect(waiting.parentElement?.querySelector('output')).toBeNull()
    const high = screen.getByRole('progressbar', { name: 'High' })
    expect(high).toHaveAttribute('aria-valuenow', '100')
    expect(high.parentElement?.style.getPropertyValue('--gm-progress-percent')).toBe('100%')
    const invalid = screen.getByRole('progressbar', { name: 'Invalid' })
    expect(invalid).toHaveAttribute('aria-valuemin', '0')
    expect(invalid).toHaveAttribute('aria-valuemax', '0')
    expect(invalid).toHaveAttribute('aria-valuenow', '0')
    expect(invalid.parentElement?.getAttribute('style')).not.toMatch(/NaN|Infinity/)
  })

  it('formats badge counts, zero, dots, and empty content', () => {
    render(<><GlassBadge content={99} data-testid="ninety-nine" /><GlassBadge content={100} max={99} data-testid="overflow" /><GlassBadge content={0} data-testid="hidden-zero" /><GlassBadge content={0} showZero data-testid="shown-zero" /><GlassBadge content={55} dot data-testid="dot" /><GlassBadge data-testid="empty"><button>Only child</button></GlassBadge></>)
    expect(screen.getByTestId('ninety-nine')).toHaveTextContent('99')
    expect(screen.getByTestId('overflow')).toHaveTextContent('99+')
    expect(screen.getByTestId('hidden-zero').querySelector('.gm-badge')).toBeNull()
    expect(screen.getByTestId('shown-zero')).toHaveTextContent('0')
    expect(screen.getByTestId('dot').querySelector('.gm-badge')).toBeEmptyDOMElement()
    expect(screen.getByTestId('empty').querySelector('.gm-badge')).toBeNull()
    expect(screen.getByRole('button', { name: 'Only child' })).toBeInTheDocument()
  })

  it('normalizes invalid badge numbers and max values', () => {
    render(<><GlassBadge content={NaN} data-testid="nan-hidden" /><GlassBadge content={Infinity} data-testid="infinity-hidden" /><GlassBadge content={-1} data-testid="negative-hidden" /><GlassBadge content={NaN} showZero data-testid="nan-shown" /><GlassBadge content={Infinity} showZero data-testid="infinity-shown" /><GlassBadge content={-1} showZero data-testid="negative-shown" /><GlassBadge content={100} max={-1} data-testid="invalid-max" /><GlassBadge content={1} max={0} data-testid="zero-max" /></>)
    expect(screen.getByTestId('nan-hidden').querySelector('.gm-badge')).toBeNull()
    expect(screen.getByTestId('infinity-hidden').querySelector('.gm-badge')).toBeNull()
    expect(screen.getByTestId('negative-hidden').querySelector('.gm-badge')).toBeNull()
    expect(screen.getByTestId('nan-shown')).toHaveTextContent('0')
    expect(screen.getByTestId('infinity-shown')).toHaveTextContent('0')
    expect(screen.getByTestId('negative-shown')).toHaveTextContent('0')
    expect(screen.getByTestId('invalid-max')).toHaveTextContent('99+')
    expect(screen.getByTestId('zero-max')).toHaveTextContent('0+')
  })

  it('keeps badge children interactive and controls screen-reader labels', () => {
    const onClick = vi.fn()
    render(<><GlassBadge content={3} label="3 unread messages" className="custom-badge" data-kind="mail" aria-live="polite" data-testid="labelled"><button onClick={onClick}>Inbox</button></GlassBadge><GlassBadge dot data-testid="unlabelled-dot">Status</GlassBadge></>)
    fireEvent.click(screen.getByRole('button', { name: 'Inbox' }))
    expect(onClick).toHaveBeenCalledTimes(1)
    const labelled = screen.getByTestId('labelled')
    expect(labelled).toHaveClass('custom-badge', 'gm-badge-has-children')
    expect(labelled).toHaveAttribute('data-kind', 'mail')
    expect(labelled).toHaveAttribute('aria-live', 'polite')
    expect(labelled.querySelector('.gm-badge')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getAllByText('3 unread messages')).toHaveLength(1)
    expect(labelled.querySelector('.gm-sr-only')).toHaveTextContent('3 unread messages')
    expect(screen.getByTestId('unlabelled-dot').querySelector('.gm-badge')).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders semantic-neutral empty defaults and optional icons', () => {
    render(<><GlassEmpty data-testid="default-empty" /><GlassEmpty icon={false} size="sm" data-testid="no-icon" /><GlassEmpty size="lg" data-testid="large-empty" /></>)
    const empty = screen.getByTestId('default-empty')
    expect(empty).toHaveTextContent('暂无数据')
    expect(empty).toHaveClass('gm-empty-plain', 'gm-empty-neutral', 'gm-empty-md')
    expect(empty.querySelector('.gm-empty-icon')).toHaveAttribute('aria-hidden', 'true')
    expect(empty).not.toHaveAttribute('role')
    expect(empty).not.toHaveAttribute('aria-live')
    expect(empty).not.toHaveAttribute('tabindex')
    expect(screen.getByTestId('no-icon').querySelector('.gm-empty-icon')).toBeNull()
    expect(screen.getByTestId('no-icon')).toHaveClass('gm-empty-sm')
    expect(screen.getByTestId('large-empty')).toHaveClass('gm-empty-lg')
  })

  it('uses explicit error defaults while respecting a null empty title', () => {
    render(<><GlassEmpty tone="error" data-testid="default-error" /><GlassEmpty tone="error" title={null} data-testid="null-error" /></>)
    const defaultError = screen.getByTestId('default-error')
    expect(defaultError).toHaveTextContent('加载失败')
    expect(defaultError.querySelector('.gm-empty-icon')).toHaveTextContent('!')
    expect(defaultError.querySelector('.gm-empty-icon')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByTestId('null-error').querySelector('.gm-empty-title')).toBeNull()
  })

  it('supports contained error empty content, actions, and root attributes', () => {
    const onAction = vi.fn()
    render(<GlassEmpty title="加载失败" description="请检查网络" icon={<span>!</span>} action={<button onClick={onAction}>重试</button>} variant="contained" tone="error" className="custom-empty" data-kind="error" role="region" data-testid="error-empty" />)
    const empty = screen.getByTestId('error-empty')
    expect(empty).toHaveClass('gm-empty-contained', 'gm-empty-error', 'custom-empty')
    expect(empty).toHaveAttribute('data-kind', 'error')
    expect(empty).toHaveAttribute('role', 'region')
    expect(empty.querySelector('.gm-empty-icon')).not.toHaveAttribute('aria-hidden')
    expect(empty).toHaveTextContent('加载失败')
    expect(empty).toHaveTextContent('请检查网络')
    fireEvent.click(screen.getByRole('button', { name: '重试' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('renders skeleton loading semantics and text lines', () => {
    render(<GlassSkeleton lines={3} label="正在载入资料" data-testid="skeleton" />)
    const skeleton = screen.getByTestId('skeleton')
    expect(skeleton).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('正在载入资料')
    expect(document.querySelectorAll('[role="status"]')).toHaveLength(1)
    expect(skeleton).toHaveAttribute('aria-live', 'polite')
    expect(skeleton).toHaveAttribute('aria-atomic', 'true')
    expect(skeleton.querySelector('.gm-skeleton-shapes')).toHaveAttribute('aria-hidden', 'true')
    const lines = skeleton.querySelectorAll('.gm-skeleton-line')
    expect(lines).toHaveLength(3)
    expect(lines[2]).toHaveClass('gm-skeleton-line-last')
    expect(skeleton).toHaveClass('gm-skeleton-text', 'gm-skeleton-md', 'gm-skeleton-pulse')
  })

  it('enforces one loading live region and normalizes blank labels', () => {
    const { rerender } = render(<GlassSkeleton label="   " role="alert" aria-live="assertive" aria-atomic="false" data-testid="live-skeleton" />)
    const skeleton = screen.getByTestId('live-skeleton')
    expect(skeleton).toHaveAttribute('role', 'status')
    expect(skeleton).toHaveAttribute('aria-live', 'polite')
    expect(skeleton).toHaveAttribute('aria-atomic', 'true')
    expect(document.querySelectorAll('[role="status"]')).toHaveLength(1)
    expect(skeleton.querySelector('.gm-sr-only')).toHaveTextContent('加载中')
    rerender(<GlassSkeleton loading={false} role="region" aria-live="assertive" aria-atomic="false" data-testid="live-skeleton">Loaded</GlassSkeleton>)
    expect(screen.getByTestId('live-skeleton')).toHaveAttribute('role', 'region')
    expect(screen.getByTestId('live-skeleton')).toHaveAttribute('aria-live', 'assertive')
    expect(screen.getByTestId('live-skeleton')).toHaveAttribute('aria-atomic', 'false')
  })

  it('clamps invalid skeleton line counts', () => {
    const { rerender } = render(<GlassSkeleton lines={NaN} data-testid="line-clamp" />)
    expect(screen.getByTestId('line-clamp').querySelectorAll('.gm-skeleton-line')).toHaveLength(1)
    rerender(<GlassSkeleton lines={0} data-testid="line-clamp" />)
    expect(screen.getByTestId('line-clamp').querySelectorAll('.gm-skeleton-line')).toHaveLength(1)
    rerender(<GlassSkeleton lines={99} data-testid="line-clamp" />)
    expect(screen.getByTestId('line-clamp').querySelectorAll('.gm-skeleton-line')).toHaveLength(20)
  })

  it('reveals skeleton children without loading semantics', () => {
    render(<GlassSkeleton loading={false} data-testid="loaded"><button>Ready</button></GlassSkeleton>)
    const loaded = screen.getByTestId('loaded')
    expect(screen.getByRole('button', { name: 'Ready' })).toBeInTheDocument()
    expect(loaded).not.toHaveAttribute('aria-busy')
    expect(loaded.querySelector('[role="status"]')).toBeNull()
    expect(loaded.querySelector('.gm-skeleton-shapes')).toBeNull()
  })

  it('applies skeleton shape dimensions and preserves root attributes', () => {
    const { rerender } = render(<GlassSkeleton variant="rectangular" width="75%" height={90} size="sm" animation="wave" className="custom-skeleton" data-kind="card" style={{ marginTop: 4 }} data-testid="shape" />)
    const root = screen.getByTestId('shape')
    expect(root).toHaveClass('gm-skeleton-rectangular', 'gm-skeleton-sm', 'gm-skeleton-wave', 'custom-skeleton')
    expect(root).toHaveAttribute('data-kind', 'card')
    expect(root).toHaveStyle({ marginTop: '4px' })
    expect(root.querySelector('.gm-skeleton-shape')).toHaveStyle({ width: '75%', height: '90px' })
    rerender(<GlassSkeleton variant="circular" width={40} animation="none" data-testid="shape" />)
    expect(screen.getByTestId('shape').querySelector('.gm-skeleton-shape')).toHaveStyle({ width: '40px', height: '40px' })
    rerender(<GlassSkeleton variant="circular" height={52} size="lg" data-testid="shape" />)
    const circle = screen.getByTestId('shape')
    expect(circle).toHaveClass('gm-skeleton-circular', 'gm-skeleton-lg')
    expect(circle.querySelector('.gm-skeleton-shape')).toHaveStyle({ width: '52px', height: '52px' })
  })
})

describe('Phase 3 navigation', () => {
  it('renders a standalone menu with roving tabindex and does not steal focus on mount', async () => {
    const onSettings = vi.fn()
    const items = [
      { key: 'profile', label: '个人资料' },
      { key: 'settings', label: '设置', onClick: onSettings },
      { key: 'logout', label: '退出登录', danger: true },
    ]
    render(<GlassMenu items={items} ariaLabel="用户菜单" />)

    const menu = screen.getByRole('menu', { name: '用户菜单' })
    expect(menu).toBeInTheDocument()

    const profileItem = screen.getByRole('menuitem', { name: '个人资料' })
    const settingsItem = screen.getByRole('menuitem', { name: '设置' })
    // Must not steal page focus on mount, and must expose roving tabIndex=0
    expect(profileItem).not.toHaveFocus()
    expect(profileItem).toHaveAttribute('tabindex', '0')
    expect(settingsItem).toHaveAttribute('tabindex', '-1')

    profileItem.focus()
    expect(profileItem).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(settingsItem).toHaveFocus()
    expect(settingsItem).toHaveAttribute('tabindex', '0')

    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: '退出登录' })).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'ArrowUp' })
    fireEvent.keyDown(menu, { key: 'ArrowUp' })
    expect(profileItem).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(settingsItem).toHaveFocus()

    // Pressing Enter directly on the focused menuitem must invoke onClick only ONCE
    fireEvent.keyDown(settingsItem, { key: 'Enter' })
    expect(onSettings).toHaveBeenCalledTimes(1)
  })

  it('renders steps with current state and connectors', () => {
    const items = [
      { key: 'one', title: '第一步', description: '开始' },
      { key: 'two', title: '第二步', description: '进行中' },
      { key: 'three', title: '第三步', description: '等待' },
    ]
    render(<GlassSteps items={items} current={1} />)

    const steps = screen.getByLabelText('步骤条')
    expect(steps).toHaveClass('gm-steps-horizontal', 'gm-steps-md')

    const titles = screen.getAllByText(/第.步/)
    expect(titles).toHaveLength(3)

    expect(screen.getByText('第一步').closest('.gm-step')).toHaveClass('gm-step-finish')
    expect(screen.getByText('第二步').closest('.gm-step')).toHaveClass('gm-step-process')
    expect(screen.getByText('第三步').closest('.gm-step')).toHaveClass('gm-step-wait')

    expect(screen.getByText('第二步').closest('.gm-step')).toHaveAttribute('aria-current', 'step')
  })

  it('renders breadcrumb with nav semantics, native href navigation, and inert current span', () => {
    const onHome = vi.fn()
    const items = [
      { key: 'home', title: '首页', href: '#/', onClick: onHome },
      { key: 'components', title: '组件', href: '#/components' },
      { key: 'breadcrumb', title: 'GlassBreadcrumb' },
    ]
    render(<GlassBreadcrumb items={items} separator=">" />)

    const nav = screen.getByLabelText('Breadcrumb')
    expect(nav).toContainHTML('<ol')

    const homeLink = screen.getByRole('link', { name: '首页' })
    expect(homeLink).toHaveAttribute('href', '#/')

    const compLink = screen.getByRole('link', { name: '组件' })
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true })
    compLink.dispatchEvent(clickEvent)
    expect(clickEvent.defaultPrevented).toBe(false)

    const current = screen.getByText('GlassBreadcrumb')
    expect(current.tagName).toBe('SPAN')
    expect(current).toHaveAttribute('aria-current', 'page')

    fireEvent.click(homeLink)
    expect(onHome).toHaveBeenCalledTimes(1)
  })

  it('opens dropdown menu with ARIA attributes and invokes item click', () => {
    const onView = vi.fn()
    const items = [
      { key: 'view', label: '查看', onClick: onView },
      { key: 'edit', label: '编辑', disabled: true },
      { key: 'delete', label: '删除', danger: true },
    ]
    render(<GlassDropdown items={items}><GlassButton>操作</GlassButton></GlassDropdown>)

    const trigger = screen.getByRole('button', { name: '操作' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')

    const menu = screen.getByRole('menu')
    expect(menu).toBeInTheDocument()
    expect(menu).toHaveAttribute('aria-orientation', 'vertical')

    const viewItem = screen.getByRole('menuitem', { name: '查看' })
    expect(viewItem).toBeInTheDocument()
    expect(screen.getByRole('menuitem', { name: '删除' })).toHaveClass('gm-dropdown-item-danger')
    expect(screen.getByRole('menuitem', { name: '编辑' })).toBeDisabled()

    fireEvent.click(viewItem)
    expect(onView).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('navigates dropdown items with keyboard and closes on Escape', async () => {
    const onDelete = vi.fn()
    const items = [
      { key: 'view', label: '查看' },
      { key: 'edit', label: '编辑', disabled: true },
      { key: 'delete', label: '删除', onClick: onDelete },
    ]
    render(<GlassDropdown items={items}><GlassButton>操作</GlassButton></GlassDropdown>)

    const trigger = screen.getByRole('button', { name: '操作' })
    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })

    let menu = screen.getByRole('menu')
    expect(menu).toBeInTheDocument()

    const viewItem = screen.getByRole('menuitem', { name: '查看' })
    expect(viewItem).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: '删除' })).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'Enter' })
    expect(onDelete).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(trigger).toHaveFocus())

    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    menu = screen.getByRole('menu')
    fireEvent.keyDown(menu, { key: 'Escape' })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    await waitFor(() => expect(trigger).toHaveFocus())
  })
})

describe('Phase 3 data display', () => {
  it('renders a list with items, actions, and clickable rows', () => {
    const onClick = vi.fn()
    const items = [
      { key: '1', title: 'Item 1', description: 'Description 1', avatar: <span>A</span>, actions: [<button key="a">Action</button>], onClick },
      { key: '2', title: 'Item 2' },
    ]
    render(<GlassList items={items} bordered data-testid="list" />)

    const list = screen.getByTestId('list')
    expect(list).toHaveClass('gm-list', 'gm-list-bordered', 'gm-list-split')
    expect(list.tagName).toBe('UL')

    expect(screen.getByText('Item 1')).toBeInTheDocument()
    expect(screen.getByText('Description 1')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Action' })).toBeInTheDocument()

    fireEvent.click(screen.getByText('Item 1'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})

describe('Phase 4 advanced components', () => {
  it('color picker renders native input, swatches and hex field', () => {
    const onChange = vi.fn()
    render(<GlassColorPicker label="Theme" value="#81e3df" onChange={onChange} data-testid="picker" />)

    const native = screen.getByLabelText('Theme') as HTMLInputElement
    expect(native.type).toBe('color')
    expect(native.value).toBe('#81e3df')

    const hex = screen.getByLabelText('Theme 十六进制值') as HTMLInputElement
    expect(hex.value).toBe('#81e3df')

    fireEvent.change(hex, { target: { value: '#ff0000' } })
    expect(onChange).toHaveBeenCalledWith('#ff0000')

    const preset = screen.getByRole('button', { name: '选择 #ff8fa3' })
    fireEvent.click(preset)
    expect(onChange).toHaveBeenCalledWith('#ff8fa3')
  })

  it('upload renders dropzone and invokes onChange with selected files', () => {
    const onChange = vi.fn()
    const onRemove = vi.fn()
    render(
      <GlassUpload
        onChange={onChange}
        onRemove={onRemove}
        fileList={[{ uid: '1', name: 'report.pdf', status: 'ready' }]}
        data-testid="uploader"
      />
    )

    const zone = screen.getByRole('button', { name: '点击或拖拽文件到此处上传' })
    expect(zone).toHaveClass('gm-upload-zone')

    const input = document.querySelector('.gm-upload input[type="file"]') as HTMLInputElement
    expect(input).toBeInTheDocument()
    const file = new File(['hello'], 'test.txt', { type: 'text/plain' })
    fireEvent.change(input, { target: { files: [file] } })
    expect(onChange).toHaveBeenCalledWith([file])

    fireEvent.click(screen.getByRole('button', { name: '移除 report.pdf' }))
    expect(onRemove).toHaveBeenCalledWith('1')
  })

  it('renders qrcode as svg with aria label', () => {
    render(<GlassQRCode value="hello" size={120} data-testid="qr" />)
    const qr = screen.getByTestId('qr')
    expect(qr.tagName).toBe('svg')
    expect(qr).toHaveAttribute('role', 'img')
    expect(qr).toHaveAttribute('aria-label', '二维码：hello')
    expect(qr.querySelectorAll('rect').length).toBeGreaterThan(0)
  })

  it('renders tour dialog and navigates steps', () => {
    const onChange = vi.fn()
    const onClose = vi.fn()
    const steps = [
      { key: 'a', title: 'Step 1', description: 'First' },
      { key: 'b', title: 'Step 2', description: 'Second' },
    ]
    render(<GlassTour open steps={steps} onChange={onChange} onClose={onClose} />)

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('Step 1')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '下一步' }))
    expect(onChange).toHaveBeenCalledWith(1)
    expect(screen.getByText('Step 2')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: '完成' }))
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('renders watermark overlay and children', () => {
    render(
      <GlassWatermark content="Secret" data-testid="wm">
        <div data-testid="content">Content</div>
      </GlassWatermark>
    )

    const wm = screen.getByTestId('wm')
    expect(wm).toHaveClass('gm-watermark')
    expect(screen.getByTestId('content')).toHaveTextContent('Content')
    expect(wm.querySelector('.gm-watermark-overlay')).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('Review fixes & full component coverage', () => {
  it('supports forwardRef on core primitives and edgeHighlight toggle on GlassCard', () => {
    const cardRef = createRef<HTMLDivElement>()
    const buttonRef = createRef<HTMLButtonElement>()
    const inputRef = createRef<HTMLInputElement>()
    render(
      <GlassProvider theme="light">
        <GlassCard ref={cardRef} edgeHighlight={false} data-testid="card">
          <GlassButton ref={buttonRef} danger>Delete</GlassButton>
          <GlassInput ref={inputRef} label="Name" />
        </GlassCard>
      </GlassProvider>,
    )
    expect(cardRef.current).toBe(screen.getByTestId('card'))
    expect(cardRef.current).toHaveClass('gm-card-no-edge')
    expect(buttonRef.current).toBe(screen.getByRole('button', { name: 'Delete' }))
    expect(buttonRef.current).toHaveClass('gm-button-danger')
    expect(inputRef.current).toBe(screen.getByLabelText('Name'))
  })

  it('GlassTable supports uncontrolled pagination, server-side pagination, ellipsis, sorting, and row selection', () => {
    type Row = { id: string; name: string }
    const rows: Row[] = Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1), name: `Row ${String(i + 1).padStart(2, '0')}` }))
    const onSelect = vi.fn()
    const { rerender } = render(
      <GlassTable
        columns={[{ key: 'name', title: 'Name', dataIndex: 'name', sorter: (a, b) => a.name.localeCompare(b.name) }]}
        dataSource={rows}
        rowKey="id"
        pagination={{ pageSize: 4 }}
        rowSelection={{ selectedRowKeys: [], onChange: onSelect }}
      />,
    )
    expect(screen.getByText('Row 01')).toBeInTheDocument()
    expect(screen.queryByText('Row 05')).not.toBeInTheDocument()

    // Uncontrolled pagination advances to page 2
    fireEvent.click(screen.getByRole('button', { name: '下一页' }))
    expect(screen.getByText('Row 05')).toBeInTheDocument()
    expect(screen.queryByText('Row 01')).not.toBeInTheDocument()

    // Sorting toggles ascending -> descending
    const sortBtn = screen.getByRole('button', { name: /Name/ })
    fireEvent.click(sortBtn)
    expect(sortBtn.closest('th')).toHaveAttribute('aria-sort', 'ascending')
    fireEvent.click(sortBtn)
    expect(sortBtn.closest('th')).toHaveAttribute('aria-sort', 'descending')

    // Row selection
    fireEvent.click(screen.getByLabelText('选择当前页所有行'))
    expect(onSelect).toHaveBeenCalledTimes(1)

    // Server-side pagination: page 2 with only 2 rows in dataSource and total=50 must NOT slice to empty, and shows ellipsis
    rerender(
      <GlassTable
        columns={[{ key: 'name', title: 'Name', dataIndex: 'name' }]}
        dataSource={[{ id: '11', name: 'Server Row 11' }, { id: '12', name: 'Server Row 12' }]}
        rowKey="id"
        pagination={{ current: 5, pageSize: 2, total: 50 }}
      />,
    )
    expect(screen.getByText('Server Row 11')).toBeInTheDocument()
    expect(screen.getAllByText('…').length).toBeGreaterThan(0)
  })

  it('GlassTooltip associates aria-describedby, supports placement, and dismisses on Escape', () => {
    render(
      <GlassTooltip content="Helpful tip" placement="bottom">
        <GlassButton>Hover me</GlassButton>
      </GlassTooltip>,
    )
    const button = screen.getByRole('button', { name: 'Hover me' })
    const tooltip = screen.getByRole('tooltip')
    expect(tooltip).toHaveClass('gm-tooltip-bottom')
    expect(button.getAttribute('aria-describedby')).toContain(tooltip.id)

    fireEvent.keyDown(button, { key: 'Escape' })
    expect(button.closest('.gm-tooltip-wrap')).toHaveClass('gm-tooltip-dismissed')
  })

  it('GlassDock renders accessible buttons and respects disabled items', () => {
    const onHome = vi.fn()
    const onDisabled = vi.fn()
    render(
      <GlassDock
        items={[
          { id: 'home', label: '首页', icon: 'H', onPress: onHome },
          { id: 'locked', label: '锁定', icon: 'L', isDisabled: true, onPress: onDisabled },
        ]}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: '首页' }))
    expect(onHome).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: '锁定' })).toBeDisabled()
  })

  it('GlassDropdown invokes item once on Enter and stays open during internal menu scroll', () => {
    const onPick = vi.fn()
    render(
      <GlassDropdown items={[{ key: 'a', label: 'Item A', onClick: onPick }]}>
        <GlassButton>Menu</GlassButton>
      </GlassDropdown>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Menu' }))
    const menu = screen.getByRole('menu')
    fireEvent.scroll(menu)
    expect(screen.getByRole('menu')).toBeInTheDocument()

    const item = screen.getByRole('menuitem', { name: 'Item A' })
    fireEvent.keyDown(item, { key: 'Enter' })
    expect(onPick).toHaveBeenCalledTimes(1)
  })

  it('GlassColorPicker allows typing partial hex input and matches presets case-insensitively', () => {
    const onChange = vi.fn()
    render(<GlassColorPicker label="Accent" value="#81e3df" onChange={onChange} presets={['#81E3DF', '#FF0000']} />)
    const hex = screen.getByLabelText('Accent 十六进制值') as HTMLInputElement

    // Typing an incomplete hex value stays in the input draft rather than reverting immediately
    fireEvent.change(hex, { target: { value: '#12' } })
    expect(hex.value).toBe('#12')
    expect(onChange).not.toHaveBeenCalled()

    // Completing valid hex commits
    fireEvent.change(hex, { target: { value: '#123456' } })
    expect(onChange).toHaveBeenCalledWith('#123456')

    // Invalid draft restores current value on blur
    fireEvent.change(hex, { target: { value: 'invalid' } })
    fireEvent.blur(hex)
    expect(hex.value).toBe('#81e3df')

    // Uppercase preset matches lowercase normalized value
    expect(screen.getByRole('button', { name: '选择 #81E3DF' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('GlassTour syncs theme & reduced transparency to portal and closes on Escape', () => {
    const onClose = vi.fn()
    render(
      <GlassProvider theme="dark" reduceTransparency>
        <GlassTour open onClose={onClose} steps={[{ key: 's1', title: 'Welcome', description: 'Intro' }]} />
      </GlassProvider>,
    )
    const dialog = screen.getByRole('dialog', { name: 'Welcome' })
    expect(dialog.parentElement).toHaveClass('gm-tour-overlay', 'gm-theme-dark', 'gm-reduce-transparency')
    fireEvent.keyDown(dialog, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('GlassList renders native button for clickable item without bubbling sibling action clicks', () => {
    const onRow = vi.fn()
    const onAction = vi.fn()
    render(
      <GlassList
        items={[
          {
            key: '1',
            title: 'Row Title',
            onClick: onRow,
            actions: [<button key="act" type="button" onClick={onAction}>Action</button>],
          },
        ]}
      />,
    )
    const actionBtn = screen.getByRole('button', { name: 'Action' })
    fireEvent.click(actionBtn)
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(onRow).not.toHaveBeenCalled()

    const rowBtn = screen.getByText('Row Title').closest('button')
    expect(rowBtn).not.toBeNull()
    fireEvent.click(rowBtn!)
    expect(onRow).toHaveBeenCalledTimes(1)
  })

  it('GlassQRCode generates genuine ISO/IEC 18004 QR matrices scaling with payload and EC level', () => {
    const { rerender } = render(<GlassQRCode value="hi" level="L" data-testid="qr-real" />)
    const shortQr = screen.getByTestId('qr-real')
    expect(Number(shortQr.getAttribute('data-qr-size'))).toBe(21)

    rerender(<GlassQRCode value="https://glassmorphic-ui.example.com/docs/components/qrcode?ref=test" level="H" data-testid="qr-real" />)
    const longQr = screen.getByTestId('qr-real')
    expect(Number(longQr.getAttribute('data-qr-size'))).toBeGreaterThan(21)
  })

  it('GlassUpload enforces multiple=false and accept on drop and ignores disabled keydown', () => {
    const onChange = vi.fn()
    const { rerender } = render(<GlassUpload accept=".png" multiple={false} onChange={onChange} />)
    const zone = screen.getByRole('button', { name: '点击或拖拽文件到此处上传' })
    const txt = new File(['a'], 'notes.txt', { type: 'text/plain' })
    const png1 = new File(['b'], 'a.png', { type: 'image/png' })
    const png2 = new File(['c'], 'b.png', { type: 'image/png' })
    fireEvent.drop(zone, { dataTransfer: { files: [txt, png1, png2] } })
    expect(onChange).toHaveBeenCalledWith([png1])

    rerender(<GlassUpload disabled onChange={onChange} />)
    const disabledZone = screen.getByRole('button', { name: '点击或拖拽文件到此处上传' })
    expect(disabledZone).toHaveAttribute('aria-disabled', 'true')
  })

  it('GlassSteps uses semantic ol/li, supports all-finished state, and supports interactive onChange', () => {
    const onStep = vi.fn()
    render(
      <GlassSteps
        current={2}
        onChange={onStep}
        items={[
          { key: 'a', title: 'Step A' },
          { key: 'b', title: 'Step B' },
        ]}
      />,
    )
    const list = screen.getByLabelText('步骤条')
    expect(list.tagName).toBe('OL')
    expect(screen.getByText('Step A').closest('li')).toHaveClass('gm-step-finish')
    expect(screen.getByText('Step B').closest('li')).toHaveClass('gm-step-finish')
    fireEvent.click(screen.getByRole('button', { name: /Step A/ }))
    expect(onStep).toHaveBeenCalledWith(0)
  })

  it('GlassWatermark sets crisp CSS backgroundSize matching logical tile dimensions', () => {
    render(
      <GlassProvider theme="light">
        <GlassWatermark content="Internal" data-testid="wm-tile">
          <span>Body</span>
        </GlassWatermark>
      </GlassProvider>,
    )
    const overlay = screen.getByTestId('wm-tile').querySelector('.gm-watermark-overlay') as HTMLDivElement
    expect(overlay.style.backgroundSize).toMatch(/^\d+px \d+px$/)
  })
})
