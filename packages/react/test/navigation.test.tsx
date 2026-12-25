import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { createRef, useState } from 'react'
import { describe, expect, it, vi } from 'vitest'
import {
  GlassBreadcrumb,
  GlassButton,
  GlassDock,
  GlassDropdown,
  GlassFloatButton,
  GlassFloatButtonGroup,
  GlassMenu,
  GlassPagination,
  GlassSegmented,
  GlassSteps,
  GlassTabs,
} from '../src/index'

describe('Navigation components', () => {
  it('GlassTabs uses ARIA relationships and skips disabled tabs by keyboard', () => {
    const tabs = [
      { id: 'one', label: 'One', panel: 'First panel' },
      { id: 'two', label: 'Two', panel: 'Second panel', isDisabled: true },
      { id: 'three', label: 'Three', panel: 'Third panel' },
    ]
    function ControlledTabs() {
      const [selected, setSelected] = useState('one')
      return <GlassTabs tabs={tabs} selectedKey={selected} onSelectionChange={setSelected} ariaLabel="Examples" />
    }
    render(<ControlledTabs />)
    const one = screen.getByRole('tab', { name: 'One' })
    expect(one).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('First panel')
    one.focus()
    fireEvent.keyDown(one, { key: 'ArrowRight' })
    const three = screen.getByRole('tab', { name: 'Three' })
    expect(three).toHaveFocus()
    expect(three).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Third panel')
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

  it('GlassMenu uses roving tabindex, does not steal focus on mount, and invokes Enter once', () => {
    const onSettings = vi.fn()
    const items = [
      { key: 'profile', label: '个人资料' },
      { key: 'settings', label: '设置', onClick: onSettings },
      { key: 'logout', label: '退出登录', danger: true },
    ]
    render(<GlassMenu items={items} ariaLabel="用户菜单" />)

    const menu = screen.getByRole('menu', { name: '用户菜单' })
    const profileItem = screen.getByRole('menuitem', { name: '个人资料' })
    const settingsItem = screen.getByRole('menuitem', { name: '设置' })
    expect(profileItem).not.toHaveFocus()
    expect(profileItem).toHaveAttribute('tabindex', '0')
    expect(settingsItem).toHaveAttribute('tabindex', '-1')

    profileItem.focus()
    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(settingsItem).toHaveFocus()
    expect(settingsItem).toHaveAttribute('tabindex', '0')

    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    expect(screen.getByRole('menuitem', { name: '退出登录' })).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'ArrowUp' })
    fireEvent.keyDown(menu, { key: 'ArrowUp' })
    expect(profileItem).toHaveFocus()

    fireEvent.keyDown(menu, { key: 'ArrowDown' })
    fireEvent.keyDown(settingsItem, { key: 'Enter' })
    expect(onSettings).toHaveBeenCalledTimes(1)
  })

  it('GlassDropdown opens with ARIA attributes, invokes click once on Enter, stays open on internal scroll, and restores focus on Escape', async () => {
    const onView = vi.fn()
    const onDelete = vi.fn()
    const items = [
      { key: 'view', label: '查看', onClick: onView },
      { key: 'edit', label: '编辑', disabled: true },
      { key: 'delete', label: '删除', danger: true, onClick: onDelete },
    ]
    render(<GlassDropdown items={items}><GlassButton>操作</GlassButton></GlassDropdown>)

    const trigger = screen.getByRole('button', { name: '操作' })
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(trigger)
    const menu = screen.getByRole('menu')
    expect(menu).toHaveAttribute('aria-orientation', 'vertical')
    expect(screen.getByRole('menuitem', { name: '删除' })).toHaveClass('gm-dropdown-item-danger')
    expect(screen.getByRole('menuitem', { name: '编辑' })).toBeDisabled()

    fireEvent.scroll(menu)
    expect(screen.getByRole('menu')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('menuitem', { name: '查看' }))
    expect(onView).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()

    trigger.focus()
    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    const reopenMenu = screen.getByRole('menu')
    fireEvent.keyDown(reopenMenu, { key: 'ArrowDown' })
    const deleteItem = screen.getByRole('menuitem', { name: '删除' })
    expect(deleteItem).toHaveFocus()
    fireEvent.keyDown(deleteItem, { key: 'Enter' })
    expect(onDelete).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(trigger).toHaveFocus())

    fireEvent.keyDown(trigger, { key: 'ArrowDown' })
    fireEvent.keyDown(screen.getByRole('menu'), { key: 'Escape' })
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    await waitFor(() => expect(trigger).toHaveFocus())
  })

  it('GlassSteps uses semantic ol/li, renders current & all-finished states, and supports interactive onChange', () => {
    const onStep = vi.fn()
    const { rerender } = render(
      <GlassSteps
        items={[
          { key: 'one', title: '第一步', description: '开始' },
          { key: 'two', title: '第二步', description: '进行中' },
          { key: 'three', title: '第三步', description: '等待' },
        ]}
        current={1}
      />,
    )
    const steps = screen.getByLabelText('步骤条')
    expect(steps.tagName).toBe('OL')
    expect(steps).toHaveClass('gm-steps-horizontal', 'gm-steps-md')
    expect(screen.getByText('第一步').closest('.gm-step')).toHaveClass('gm-step-finish')
    expect(screen.getByText('第二步').closest('.gm-step')).toHaveClass('gm-step-process')
    expect(screen.getByText('第二步').closest('.gm-step')).toHaveAttribute('aria-current', 'step')
    expect(screen.getByText('第三步').closest('.gm-step')).toHaveClass('gm-step-wait')

    rerender(
      <GlassSteps
        current={2}
        onChange={onStep}
        items={[
          { key: 'a', title: 'Step A' },
          { key: 'b', title: 'Step B' },
        ]}
      />,
    )
    expect(screen.getByText('Step A').closest('li')).toHaveClass('gm-step-finish')
    expect(screen.getByText('Step B').closest('li')).toHaveClass('gm-step-finish')
    fireEvent.click(screen.getByRole('button', { name: /Step A/ }))
    expect(onStep).toHaveBeenCalledWith(0)
  })

  it('GlassBreadcrumb preserves native href navigation and renders inert current span', () => {
    const onHome = vi.fn()
    const items = [
      { key: 'home', title: '首页', href: '#/', onClick: onHome },
      { key: 'components', title: '组件', href: '#/components' },
      { key: 'breadcrumb', title: 'GlassBreadcrumb' },
    ]
    render(<GlassBreadcrumb items={items} separator=">" />)

    const nav = screen.getByLabelText('Breadcrumb')
    expect(nav).toContainHTML('<ol')

    const compLink = screen.getByRole('link', { name: '组件' })
    const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true })
    compLink.dispatchEvent(clickEvent)
    expect(clickEvent.defaultPrevented).toBe(false)

    const current = screen.getByText('GlassBreadcrumb')
    expect(current.tagName).toBe('SPAN')
    expect(current).toHaveAttribute('aria-current', 'page')

    fireEvent.click(screen.getByRole('link', { name: '首页' }))
    expect(onHome).toHaveBeenCalledTimes(1)
  })

  it('GlassSegmented supports roving tabindex, keyboard navigation skipping disabled options, and forwardRef', () => {
    const onChange = vi.fn()
    const ref = createRef<HTMLDivElement>()
    render(
      <GlassSegmented
        ref={ref}
        defaultValue="list"
        onChange={onChange}
        ariaLabel="视图模式"
        options={[
          { value: 'list', label: '列表' },
          { value: 'disabled', label: '禁用项', disabled: true },
          { value: 'grid', label: '网格' },
          { value: 'kanban', label: '看板' },
        ]}
      />,
    )

    const group = screen.getByRole('radiogroup', { name: '视图模式' })
    expect(ref.current).toBe(group)

    const listBtn = screen.getByRole('radio', { name: '列表' })
    const gridBtn = screen.getByRole('radio', { name: '网格' })
    const kanbanBtn = screen.getByRole('radio', { name: '看板' })
    expect(listBtn).toHaveAttribute('aria-checked', 'true')
    expect(listBtn).toHaveAttribute('tabindex', '0')

    listBtn.focus()
    fireEvent.keyDown(listBtn, { key: 'ArrowRight' })
    expect(gridBtn).toHaveFocus()
    expect(onChange).toHaveBeenLastCalledWith('grid')

    fireEvent.keyDown(gridBtn, { key: 'End' })
    expect(kanbanBtn).toHaveFocus()
    expect(onChange).toHaveBeenLastCalledWith('kanban')

    fireEvent.keyDown(kanbanBtn, { key: 'Home' })
    expect(listBtn).toHaveFocus()
    expect(onChange).toHaveBeenLastCalledWith('list')
  })

  it('GlassPagination supports page changes, ellipsis, size changer, quick jumper, and simple mode', () => {
    const onChange = vi.fn()
    const { rerender } = render(
      <GlassPagination
        total={200}
        defaultCurrent={1}
        defaultPageSize={10}
        onChange={onChange}
        showTotal
        showSizeChanger
        showQuickJumper
      />,
    )
    expect(screen.getByText('共 200 条')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '第 1 页' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('button', { name: '上一页' })).toBeDisabled()

    fireEvent.click(screen.getByRole('button', { name: '下一页' }))
    expect(onChange).toHaveBeenLastCalledWith(2, 10)

    const jumper = screen.getByLabelText('跳转页码')
    fireEvent.change(jumper, { target: { value: '12' } })
    fireEvent.keyDown(jumper, { key: 'Enter' })
    expect(onChange).toHaveBeenLastCalledWith(12, 10)

    fireEvent.change(screen.getByLabelText('每页条数'), { target: { value: '50' } })
    expect(onChange).toHaveBeenLastCalledWith(4, 50)

    rerender(<GlassPagination total={30} current={2} pageSize={10} simple />)
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('GlassFloatButton and GlassFloatButtonGroup expose accessible labels and toggle collapsible items', () => {
    const onTop = vi.fn()
    render(
      <GlassFloatButtonGroup trigger="click" label="快捷工具">
        <GlassFloatButton icon="↑" label="返回顶部" badge={2} onClick={onTop} />
      </GlassFloatButtonGroup>,
    )
    expect(screen.queryByRole('button', { name: '返回顶部' })).not.toBeInTheDocument()
    const toggle = screen.getByRole('button', { name: '展开快捷工具' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')

    fireEvent.click(toggle)
    expect(screen.getByRole('button', { name: '收起快捷工具' })).toHaveAttribute('aria-expanded', 'true')
    fireEvent.click(screen.getByRole('button', { name: '返回顶部' }))
    expect(onTop).toHaveBeenCalledTimes(1)
  })

  it('GlassTabs supports line/card variants, vertical orientation with ArrowDown, badges, and extra slot', () => {
    render(
      <GlassTabs
        variant="line"
        orientation="vertical"
        extra={<button type="button">Add</button>}
        tabs={[
          { id: 'a', label: 'Tab A', badge: 3, panel: 'Panel A' },
          { id: 'b', label: 'Tab B', panel: 'Panel B' },
        ]}
      />,
    )
    expect(screen.getByRole('tablist')).toHaveAttribute('aria-orientation', 'vertical')
    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument()
    const tabA = screen.getByRole('tab', { name: /Tab A/ })
    tabA.focus()
    fireEvent.keyDown(tabA, { key: 'ArrowDown' })
    expect(screen.getByText('Panel B')).toBeInTheDocument()
  })

  it('GlassDropdown supports grouped items, dividers, shortcuts, and GlassSteps supports dot variant & percent', () => {
    render(
      <>
        <GlassDropdown
          items={[
            { key: 'c', group: '编辑', label: '复制', shortcut: '⌘C' },
            { key: 'd', divider: true, label: '删除', danger: true },
          ]}
        >
          <GlassButton>更多操作</GlassButton>
        </GlassDropdown>
        <GlassSteps
          variant="dot"
          current={1}
          percent={68}
          items={[
            { key: 's1', title: '准备', subTitle: '00:10' },
            { key: 's2', title: '构建' },
          ]}
        />
      </>,
    )
    fireEvent.click(screen.getByRole('button', { name: '更多操作' }))
    expect(screen.getByText('编辑')).toBeInTheDocument()
    expect(screen.getByText('⌘C')).toBeInTheDocument()
    expect(screen.getByRole('separator')).toBeInTheDocument()
    expect(screen.getByText('00:10')).toBeInTheDocument()
    expect(screen.getByText('68%')).toBeInTheDocument()
  })

  it('GlassMenu supports collapsible submenus & groups, and GlassBreadcrumb collapses deep paths with maxItems', () => {
    const onSelect = vi.fn()
    render(
      <>
        <GlassMenu
          onSelect={onSelect}
          items={[
            {
              key: 'design',
              group: '工作区',
              label: '设计系统',
              children: [{ key: 'tokens', label: '语义 Token' }],
            },
          ]}
        />
        <GlassBreadcrumb
          maxItems={3}
          items={[
            { key: '1', title: '首页' },
            { key: '2', title: '中间层 A' },
            { key: '3', title: '中间层 B' },
            { key: '4', title: '当前页' },
          ]}
        />
      </>,
    )
    expect(screen.queryByRole('menuitem', { name: '语义 Token' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('menuitem', { name: '设计系统' }))
    fireEvent.click(screen.getByRole('menuitem', { name: '语义 Token' }))
    expect(onSelect).toHaveBeenCalledWith('tokens')

    expect(screen.queryByText('中间层 A')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '展开全部路径' }))
    expect(screen.getByText('中间层 A')).toBeInTheDocument()
  })
})
