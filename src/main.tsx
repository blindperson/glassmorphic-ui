import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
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
  GlassProvider,
  GlassRadio,
  GlassSelect,
  GlassSheet,
  GlassSlider,
  GlassSpace,
  GlassSwitch,
  GlassTag,
  GlassText,
  GlassToastProvider,
  type GlassTheme,
} from '@glassmorphic-ui/react'
import { Code, STAGE_BACKDROPS, join, type StageBackdrop } from './demos/shared'
import {
  ButtonDemos,
  CardDemos,
  ProviderDemos,
  TagDemos,
  TextDemos,
  UseGlassDemos,
} from './demos/foundation-demos'
import { DividerDemos, SpaceDemos } from './demos/layout-demos'
import {
  BreadcrumbDemos,
  DockDemos,
  DropdownDemos,
  MenuDemos,
  StepsDemos,
  TabsDemos,
} from './demos/navigation-demos'
import {
  CheckboxDemos,
  ColorPickerDemos,
  InputDemos,
  RadioDemos,
  SelectDemos,
  SliderDemos,
  SwitchDemos,
  UploadDemos,
} from './demos/form-demos'
import {
  BadgeDemos,
  EmptyDemos,
  ListDemos,
  QRCodeDemos,
  SkeletonDemos,
  TableDemos,
  WatermarkDemos,
} from './demos/data-display-demos'
import { AlertDemos, ProgressDemos, ToastDemos } from './demos/feedback-demos'
import { ModalDemos, SheetDemos, TooltipDemos, TourDemos } from './demos/overlay-demos'
import './styles.css'

type Category = '基础' | '布局' | '导航' | '表单' | '数据展示' | '反馈' | '浮层'
type ComponentId = 'provider' | 'use-glass' | 'text' | 'tag' | 'card' | 'button' | 'space' | 'divider' | 'dock' | 'tabs' | 'dropdown' | 'menu' | 'steps' | 'breadcrumb' | 'list' | 'color-picker' | 'upload' | 'qrcode' | 'tour' | 'watermark' | 'input' | 'switch' | 'checkbox' | 'radio' | 'slider' | 'select' | 'badge' | 'empty' | 'skeleton' | 'alert' | 'progress' | 'toast' | 'table' | 'tooltip' | 'modal' | 'sheet'
type PageId = 'home' | 'getting-started' | 'foundations' | 'components' | 'accessibility' | 'playground'
type Route = PageId | `components/${ComponentId}`

const BACKDROP_STORAGE_KEY = 'gm-docs-stage-backdrop'

function readStoredBackdrop(): StageBackdrop | null {
  try {
    const raw = window.localStorage.getItem(BACKDROP_STORAGE_KEY)
    if (raw === 'checker' || raw === 'plain' || raw === 'vibrant') return raw
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return null
}

function writeStoredBackdrop(value: StageBackdrop) {
  try {
    window.localStorage.setItem(BACKDROP_STORAGE_KEY, value)
  } catch {
    // Ignore storage write errors
  }
}

type Prop = { name: string; type: string; defaultValue?: string; description: string }
type ComponentDoc = { id: ComponentId; title: string; category: Category; description: string; importName: string; props: Prop[]; a11y: string[]; notes?: string[] }

const CATEGORIES: Category[] = ['基础', '布局', '导航', '表单', '数据展示', '反馈', '浮层']

const componentDocs: ComponentDoc[] = [
  { id: 'use-glass', title: 'useGlass', category: '基础', description: '读取最近 GlassProvider 的主题与降低透明度状态。', importName: 'useGlass', props: [], a11y: ['此 Hook 不输出 DOM 或 ARIA；只读取 Provider 状态。', '未置于 Provider 内时返回默认 light / false 状态。'], notes: ['返回值：{ theme: GlassTheme; reduceTransparency: boolean }。'] },
  { id: 'provider', title: 'GlassProvider', category: '基础', description: '为子树提供主题与降低透明度状态，并建立组件 Token 作用域。', importName: 'GlassProvider, useGlass', props: [{ name: 'theme', type: "'light' | 'dark'", defaultValue: "'light'", description: '应用于 Provider 子树与 Portal 浮层的主题。' }, { name: 'reduceTransparency', type: 'boolean', defaultValue: 'false', description: '以实色表面替代透明和 backdrop-filter。' }, { name: 'children', type: 'ReactNode', description: '需要使用组件 Token 的内容。' }], a11y: ['降低透明度会关闭组件表面的 backdrop-filter。', '主题状态会同步到 Modal / Sheet / Select / Dropdown / Tour / Toast 的 Portal 根节点。'] },
  { id: 'text', title: 'GlassText', category: '基础', description: '带语义标签、排版层级、色调和玻璃特色效果的文字组件。', importName: 'GlassText', props: [{ name: 'as', type: 'ElementType', defaultValue: "'span'", description: '实际渲染的语义元素，如 h1、p、span。' }, { name: 'variant', type: "'display' | 'title' | 'heading' | 'body' | 'label' | 'caption'", defaultValue: "'body'", description: '排版层级。' }, { name: 'tone', type: "'default' | 'muted' | 'accent' | 'success' | 'danger'", defaultValue: "'default'", description: '语义色调，亮暗主题均具备高对比度 Token。' }, { name: 'effect', type: "'none' | 'gradient' | 'glow' | 'shimmer'", defaultValue: "'none'", description: '特色文字效果。' }], a11y: ['as 决定语义，视觉 variant 不会自动改变标题层级。', 'shimmer 在 prefers-reduced-motion 下停止动画。', '降低透明度模式下 gradient / shimmer 回退为普通高对比文字，glow 被移除。'] },
  { id: 'tag', title: 'GlassTag', category: '基础', description: '用于状态、分类和短元数据的玻璃胶囊标签。', importName: 'GlassTag', props: [{ name: 'variant', type: "'tinted' | 'outline' | 'solid'", defaultValue: "'tinted'", description: '标签表面的视觉强度。' }, { name: 'tone', type: "'neutral' | 'accent' | 'success' | 'warning' | 'danger'", defaultValue: "'neutral'", description: '标签的语义色调。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '标签高度和字号。' }, { name: 'closable', type: 'boolean', defaultValue: 'false', description: '显示关闭按钮。' }, { name: 'onClose', type: '() => void', description: '点击关闭按钮时触发。' }, { name: 'closeLabel', type: 'string', defaultValue: "'移除标签'", description: '关闭按钮的可访问名称。' }], a11y: ['GlassTag 默认为展示型 span；closable 时提供带扩展点击区域与 aria-label 的关闭按钮。', '颜色不是唯一信息来源，标签文字需要表达完整状态。', '亮暗主题均通过语义 Token 保持可读性，降低透明度时回退为实色表面。'] },
  { id: 'card', title: 'GlassCard', category: '基础', description: '用于承载内容的五档玻璃材质表面。', importName: 'GlassCard', props: [{ name: 'variant', type: "'thin' | 'regular' | 'thick' | 'bar' | 'solid'", defaultValue: "'regular'", description: '选择材质与可读性等级。' }, { name: 'interactive', type: 'boolean', defaultValue: 'false', description: '提供悬停视觉反馈，不赋予按钮或链接语义。' }, { name: 'edgeHighlight', type: 'boolean', defaultValue: 'true', description: '控制玻璃边缘高光显示。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '内边距尺寸。' }, { name: 'radius', type: "'sm' | 'md' | 'lg' | 'xl'", defaultValue: "'lg'", description: '圆角尺寸。' }], a11y: ['interactive 只改变视觉状态；可执行操作仍需放入原生 button 或 link。', '复杂背景上的阅读内容优先使用 thick 或 solid。'] },
  { id: 'button', title: 'GlassButton', category: '基础', description: '保留原生 button 语义与 ref 转发的玻璃按钮。', importName: 'GlassButton', props: [{ name: 'variant', type: "'tinted' | 'filled' | 'ghost'", defaultValue: "'tinted'", description: '选择视觉优先级。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '选择按钮尺寸。' }, { name: 'danger', type: 'boolean', defaultValue: 'false', description: '危险操作样式。' }, { name: 'icon', type: 'ReactNode', description: '按钮前置图标插槽。' }, { name: 'loading', type: 'boolean', defaultValue: 'false', description: '显示加载 spinner 并禁用按钮。' }, { name: 'type', type: "'button' | 'submit' | 'reset'", defaultValue: "'button'", description: '原生按钮 type，避免表单中意外提交。' }], a11y: ['使用原生 button 并支持 forwardRef，支持键盘 Enter / Space 与 disabled。', 'loading 时设置 aria-busy 并禁用按钮；减少动效下停止 spinner 旋转。', '仅图标按钮必须提供 aria-label。'] },
  { id: 'space', title: 'GlassSpace', category: '布局', description: '以一致间距排列内容的轻量 Flex 布局组件。', importName: 'GlassSpace', props: [{ name: 'direction', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: '主轴排列方向。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '子项间距。' }, { name: 'align', type: "'start' | 'center' | 'end' | 'baseline' | 'stretch'", description: '交叉轴对齐；水平默认 center，垂直默认 stretch。' }, { name: 'wrap', type: 'boolean', defaultValue: 'true', description: '水平排列时默认允许换行。' }], a11y: ['不添加额外 role 或 tabindex，子元素保留自身语义和键盘行为。', '默认 wrap 可避免窄屏溢出；垂直排列时使用 nowrap。'] },
  { id: 'divider', title: 'GlassDivider', category: '布局', description: '用于分隔内容层级的水平或垂直语义分隔线。', importName: 'GlassDivider', props: [{ name: 'orientation', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: '分隔线方向。' }, { name: 'spacing', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '分隔线外间距。' }, { name: 'label', type: 'ReactNode', description: '仅水平分隔线支持的标签。' }, { name: 'labelPosition', type: "'start' | 'center' | 'end'", defaultValue: "'center'", description: '水平标签位置。' }], a11y: ['无标签水平分隔线使用原生 hr；带标签和垂直分隔线使用 role="separator"。', '垂直模式显式提供 aria-orientation="vertical"，且类型层禁止 label。'] },
  { id: 'dock', title: 'GlassDock', category: '导航', description: '无动画库依赖的快捷操作栏，鼠标邻近时连续放大。', importName: 'GlassDock', props: [{ name: 'items', type: 'GlassDockItem[]', description: '带 id、label、icon、onPress 与可选 isDisabled 的项目。' }, { name: 'ariaLabel', type: 'string', defaultValue: "'应用快捷栏'", description: 'nav 的可访问名称。' }, { name: 'maxScale', type: 'number', defaultValue: '1.35', description: '鼠标邻近时的最大视觉缩放。' }], a11y: ['每一项是带可访问名称的原生 button，尺寸 44×44px。', 'Tab 可逐项访问；触控不依赖 hover；减少动效时不缩放。'] },
  { id: 'tabs', title: 'GlassTabs', category: '导航', description: '支持受控与非受控的 tabs 模式，包含 roving tabindex 与键盘导航。', importName: 'GlassTabs', props: [{ name: 'tabs', type: 'GlassTab[]', description: '带 id、label、panel 与可选 isDisabled 的标签集合。' }, { name: 'selectedKey', type: 'string', description: '受控当前选中标签 id。' }, { name: 'defaultSelectedKey', type: 'string', description: '非受控默认选中标签 id。' }, { name: 'onSelectionChange', type: '(id: string) => void', description: '选中项变化时触发。' }], a11y: ['使用 tablist / tab / tabpanel 与 aria-controls 关联。', '支持 ArrowLeft / ArrowRight、Home、End，并跳过禁用项。'] },
  { id: 'dropdown', title: 'GlassDropdown', category: '导航', description: '点击触发的下拉菜单，支持边界自适应翻转、键盘导航与 Portal 挂载。', importName: 'GlassDropdown', props: [{ name: 'items', type: 'GlassDropdownItem[]', description: '菜单项集合，每项含 key、label、可选 icon / disabled / danger / onClick。' }, { name: 'children', type: 'ReactElement', description: '单一触发元素，通常为 GlassButton。' }, { name: 'open', type: 'boolean', description: '受控展开状态。' }, { name: 'defaultOpen', type: 'boolean', defaultValue: 'false', description: '非受控初始展开状态。' }, { name: 'placement', type: "'bottom-start' | 'bottom-end' | 'top-start' | 'top-end'", defaultValue: "'bottom-start'", description: '菜单首选展开方位，视口空间不足时自动翻转。' }, { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用触发器。' }, { name: 'onOpenChange', type: '(open: boolean) => void', description: '展开状态变化回调。' }], a11y: ['触发器使用 aria-haspopup="menu"、aria-expanded 与 aria-controls。', '支持 ArrowDown / ArrowUp / Enter / Space / Escape / Home / End，且不会重复触发回调。', '菜单内部滚动不会误关闭，关闭后焦点回到触发器。'] },
  { id: 'menu', title: 'GlassMenu', category: '导航', description: '可独立使用的垂直菜单，采用 roving tabindex 键盘导航与选中态。', importName: 'GlassMenu', props: [{ name: 'items', type: 'GlassMenuItem[]', description: '菜单项集合，每项含 key、label、可选 icon / disabled / danger / onClick。' }, { name: 'selectedKey', type: 'string', description: '当前选中项 key，附加 aria-current="page"。' }, { name: 'onSelect', type: '(key: string) => void', description: '选中菜单项回调。' }, { name: 'ariaLabel', type: 'string', defaultValue: "'菜单'", description: '菜单可访问名称。' }], a11y: ['挂载时不抢占页面焦点，使用 roving tabindex 支持正常 Tab 进出。', '支持 ArrowDown / ArrowUp / Enter / Space / Home / End，禁用项自动跳过。'] },
  { id: 'steps', title: 'GlassSteps', category: '导航', description: '语义化任务流程步骤条，支持水平/垂直、全完成状态与点击切换。', importName: 'GlassSteps', props: [{ name: 'items', type: 'GlassStep[]', description: '步骤集合，每项含 key、title、可选 description / status / disabled。' }, { name: 'current', type: 'number', defaultValue: '0', description: '当前激活步骤索引；等于 items.length 时表示全部完成。' }, { name: 'direction', type: "'horizontal' | 'vertical'", defaultValue: "'horizontal'", description: '排列方向，窄屏下水平模式自动堆叠。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '步骤条尺寸。' }, { name: 'onChange', type: '(index: number) => void', description: '提供后步骤变为可点击的原生 button。' }], a11y: ['使用语义化 ol / li 与 aria-current="step" 标识当前步骤。', '窄屏自动切换为垂直布局，避免横向挤压。'] },
  { id: 'breadcrumb', title: 'GlassBreadcrumb', category: '导航', description: '展示当前页面路径的面包屑导航。', importName: 'GlassBreadcrumb', props: [{ name: 'items', type: 'GlassBreadcrumbItem[]', description: '路径项集合，每项含 key、title、可选 href / onClick。' }, { name: 'separator', type: 'ReactNode', defaultValue: "'/'", description: '分隔符。' }, { name: 'ariaLabel', type: 'string', defaultValue: "'Breadcrumb'", description: 'nav 的可访问名称。' }], a11y: ['使用 nav + ol + li 语义，保留原生 a 链接默认跳转行为。', '纯展示当前项使用 span + aria-current="page"，不渲染多余的 disabled 按钮。'] },
  { id: 'list', title: 'GlassList', category: '数据展示', description: '展示结构化数据项的列表，支持头像、独立操作区与整行点击。', importName: 'GlassList', props: [{ name: 'items', type: 'GlassListItem[]', description: '列表项集合，每项含 key、title、可选 description / avatar / actions / onClick。' }, { name: 'bordered', type: 'boolean', defaultValue: 'false', description: '显示边框容器。' }, { name: 'split', type: 'boolean', defaultValue: 'true', description: '显示项分隔线。' }], a11y: ['使用 ul / li 语义。', '可点击主体使用原生 button，actions 作为兄弟节点独立渲染，无嵌套交互元素，点击操作按钮不会冒泡触发整行点击。'] },
  { id: 'color-picker', title: 'GlassColorPicker', category: '表单', description: '颜色选择器，提供原生取色、预设色板与可自由编辑的十六进制输入。', importName: 'GlassColorPicker', props: [{ name: 'value', type: 'string', description: '受控颜色值，格式为 #rrggbb。' }, { name: 'defaultValue', type: 'string', defaultValue: "'#81e3df'", description: '非受控初始颜色值。' }, { name: 'onChange', type: '(color: string) => void', description: '颜色变化回调。' }, { name: 'presets', type: 'string[]', description: '预设颜色数组（大小写不敏感匹配）。' }, { name: 'label', type: 'string', description: '标签。' }, { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态。' }], a11y: ['原生 input[type="color"] 与色块联动焦点态，十六进制输入框支持自由键入并在失焦时回正。', '预设按钮使用 aria-label、aria-pressed 与扩展点击区。'] },
  { id: 'upload', title: 'GlassUpload', category: '表单', description: '文件上传拖拽区与文件列表，拖拽时自动校验 accept 与 multiple。', importName: 'GlassUpload', props: [{ name: 'fileList', type: 'GlassUploadFile[]', description: '已选文件状态列表。' }, { name: 'onChange', type: '(files: File[]) => void', description: '文件选择回调。' }, { name: 'onRemove', type: '(uid: string) => void', description: '移除文件回调。' }, { name: 'accept', type: 'string', description: '接受文件类型（点击与拖拽均生效）。' }, { name: 'multiple', type: 'boolean', defaultValue: 'false', description: '是否多选。' }, { name: 'dragText', type: 'ReactNode', defaultValue: "'点击或拖拽文件到此处上传'", description: '拖拽区文案。' }, { name: 'hint', type: 'ReactNode', description: '辅助说明。' }, { name: 'disabled', type: 'boolean', defaultValue: 'false', description: '禁用状态。' }], a11y: ['拖拽区支持键盘 Enter/Space 与清晰 focus-visible 焦点圈，禁用态忽略键盘激活。', '文件移除按钮满足 44px 触控目标并提供 aria-label。'] },
  { id: 'qrcode', title: 'GlassQRCode', category: '数据展示', description: '内置无依赖 ISO/IEC 18004 标准编码器，生成真实可扫描的矢量二维码。', importName: 'GlassQRCode', props: [{ name: 'value', type: 'string', description: '二维码编码内容（UTF-8 Byte 模式）。' }, { name: 'size', type: 'number', defaultValue: '160', description: '二维码尺寸（像素）。' }, { name: 'level', type: "'L' | 'M' | 'Q' | 'H'", defaultValue: "'M'", description: '真实 Reed-Solomon 纠错级别。' }, { name: 'quietZone', type: 'number', defaultValue: '4', description: '静区留白模块数。' }, { name: 'bgColor', type: 'string', defaultValue: "'#ffffff'", description: '背景色。' }, { name: 'fgColor', type: 'string', defaultValue: "'#101a37'", description: '前景色。' }], a11y: ['使用 role="img" 与 aria-label 描述二维码内容。', '建议保持前景色与背景色高对比度以确保扫码设备稳定识别。'] },
  { id: 'tour', title: 'GlassTour', category: '浮层', description: '分步骤引导组件，支持主题同步、目标相对定位与焦点约束。', importName: 'GlassTour', props: [{ name: 'open', type: 'boolean', description: '是否显示。' }, { name: 'steps', type: 'GlassTourStep[]', description: '步骤集合，每项含 key、title、description、可选 target（CSS 选择器）。' }, { name: 'current', type: 'number', description: '受控当前步骤索引。' }, { name: 'onChange', type: '(current: number) => void', description: '步骤切换回调。' }, { name: 'onClose', type: '() => void', description: '关闭回调。' }], a11y: ['Portal 自动继承 GlassProvider 的主题与降低透明度状态。', '支持 Escape 关闭、Tab 焦点约束、关闭后焦点恢复与目标滚动入视口。'] },
  { id: 'watermark', title: 'GlassWatermark', category: '数据展示', description: '适配明暗主题与 HiDPI 屏幕的重复文字水印。', importName: 'GlassWatermark', props: [{ name: 'content', type: 'string', defaultValue: "'Glassmorphic UI'", description: '水印文字。' }, { name: 'font', type: '{ color?: string; fontSize?: number; fontFamily?: string }', description: '字体样式；未指定 color 时随当前主题自动适配。' }, { name: 'rotate', type: 'number', defaultValue: '-22', description: '旋转角度。' }, { name: 'gap', type: '[number, number]', defaultValue: '[100, 100]', description: '水印间距。' }, { name: 'offset', type: '[number, number]', defaultValue: '[0, 0]', description: '背景偏移。' }, { name: 'zIndex', type: 'number', defaultValue: '9', description: '水印层级。' }], a11y: ['水印 overlay 使用 aria-hidden 与 pointer-events:none，不拦截交互。'] },
  { id: 'input', title: 'GlassInput', category: '表单', description: '带标签、前后缀容器、提示与错误关联的文本输入。', importName: 'GlassInput', props: [{ name: 'label', type: 'string', description: '必填，生成关联 label。' }, { name: 'hint', type: 'string', description: '附加说明，会写入 aria-describedby。' }, { name: 'error', type: 'string', description: '错误文案；输入标为 aria-invalid，错误以 alert 宣告。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '输入框高度。' }, { name: 'prefix', type: 'ReactNode', description: '输入框内置前缀内容。' }, { name: 'suffix', type: 'ReactNode', description: '输入框内置后缀内容。' }], a11y: ['label、hint 与 error 均自动建立可访问关系，并支持 forwardRef。', '亮暗主题均具备高对比度边框与错误提示色。'] },
  { id: 'switch', title: 'GlassSwitch', category: '表单', description: '带玻璃轨道的状态开关，语义为原生 switch。', importName: 'GlassSwitch', props: [{ name: 'checked', type: 'boolean', description: '受控选中状态。' }, { name: 'defaultChecked', type: 'boolean', defaultValue: 'false', description: '非受控初始状态。' }, { name: 'onCheckedChange', type: '(checked: boolean) => void', description: '状态变化回调。' }, { name: 'label', type: 'ReactNode', description: '开关标签。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '开关尺寸。' }, { name: 'checkedLabel', type: 'ReactNode', description: '选中时轨道内显示的短标签。' }, { name: 'uncheckedLabel', type: 'ReactNode', description: '未选中时轨道内显示的短标签。' }], a11y: ['使用 input[type=checkbox][role=switch]，键盘 Space 切换。', 'label 与开关自动通过 htmlFor / id 关联。'] },
  { id: 'checkbox', title: 'GlassCheckbox', category: '表单', description: '支持选中和半选状态的玻璃多选框。', importName: 'GlassCheckbox', props: [{ name: 'checked', type: 'boolean', description: '受控选中状态。' }, { name: 'defaultChecked', type: 'boolean', defaultValue: 'false', description: '非受控初始状态。' }, { name: 'onCheckedChange', type: '(checked: boolean) => void', description: '状态变化回调。' }, { name: 'indeterminate', type: 'boolean', defaultValue: 'false', description: '半选状态，用于全选等场景。' }, { name: 'label', type: 'ReactNode', description: '复选框标签。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '复选框尺寸。' }], a11y: ['使用原生 checkbox，键盘 Space 切换。', 'label 与输入框自动关联；indeterminate 同步到 DOM 属性。'] },
  { id: 'radio', title: 'GlassRadio', category: '表单', description: '保留原生单选互斥与键盘行为的玻璃单选框。', importName: 'GlassRadio', props: [{ name: 'checked', type: 'boolean', description: '受控选中状态。' }, { name: 'defaultChecked', type: 'boolean', defaultValue: 'false', description: '非受控初始状态。' }, { name: 'onCheckedChange', type: '(checked: boolean) => void', description: '选中状态变化回调。' }, { name: 'label', type: 'ReactNode', description: '单选框标签；省略时必须提供 aria-label 或 aria-labelledby。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '单选圆圈尺寸。' }, { name: 'name', type: 'string', description: '相同 name 的原生 radio 组成互斥组。' }, { name: 'value', type: 'string', description: '表单提交值。' }], a11y: ['使用原生 input[type=radio]；同 name 组支持方向键移动与 Space 选择。', '单选组应使用 fieldset / legend 提供组名称。'] },
  { id: 'slider', title: 'GlassSlider', category: '表单', description: '带数值输出、格式化和错误关联的原生范围输入。', importName: 'GlassSlider', props: [{ name: 'value', type: 'number', description: '受控数值。' }, { name: 'defaultValue', type: 'number', defaultValue: '0', description: '非受控初始值。' }, { name: 'onValueChange', type: '(value: number) => void', description: '数值变化回调。' }, { name: 'min', type: 'number', defaultValue: '0', description: '最小值。' }, { name: 'max', type: 'number', defaultValue: '100', description: '最大值。' }, { name: 'step', type: 'number', defaultValue: '1', description: '步进值。' }, { name: 'label', type: 'ReactNode', description: '必填并与 range 输入关联的标签。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '轨道和滑块尺寸。' }, { name: 'showValue', type: 'boolean', defaultValue: 'true', description: '显示关联 output。' }, { name: 'formatValue', type: '(value: number) => ReactNode', description: '格式化可见输出。' }, { name: 'hint', type: 'ReactNode', description: '附加说明并合并到 aria-describedby。' }, { name: 'error', type: 'ReactNode', description: '错误信息，设置 aria-invalid 并以 alert 宣告。' }], a11y: ['使用原生 input[type=range]，支持方向键、Home、End 与 PageUp / PageDown。', 'label 自动关联；hint / error 合并 aria-describedby。'] },
  { id: 'select', title: 'GlassSelect', category: '表单', description: 'Portal 渲染的可访问玻璃下拉选择器，防裁切并支持表单提示与错误态。', importName: 'GlassSelect', props: [{ name: 'options', type: 'GlassSelectOption[]', description: '选项集合，每项含 value、label 与可选 disabled。' }, { name: 'value', type: 'string', description: '受控选中值。' }, { name: 'defaultValue', type: 'string', description: '非受控初始值。' }, { name: 'onChange', type: '(value: string) => void', description: '选中值变化回调。' }, { name: 'placeholder', type: 'string', defaultValue: "'请选择'", description: '未选中时的占位文案。' }, { name: 'label', type: 'string', description: '选择器标签。' }, { name: 'hint', type: 'ReactNode', description: '辅助提示文案。' }, { name: 'error', type: 'ReactNode', description: '错误文案与 aria-invalid。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '触发器高度。' }, { name: 'clearable', type: 'boolean', defaultValue: 'false', description: '是否显示清空按钮。' }], a11y: ['使用 combobox + listbox + option 语义，Portal 挂载避免被 overflow:hidden 容器裁切。', '支持 ArrowDown / ArrowUp / Enter / Space / Escape / Home / End，禁用项自动跳过。'] },
  { id: 'badge', title: 'GlassBadge', category: '数据展示', description: '为内容附加计数、状态点或可访问文本的徽标。', importName: 'GlassBadge', props: [{ name: 'content', type: 'ReactNode', description: '徽标内容；数值可应用 max 与 showZero。' }, { name: 'children', type: 'ReactNode', description: '被徽标覆盖或与其相邻的内容，保留原有交互能力。' }, { name: 'dot', type: 'boolean', defaultValue: 'false', description: '显示状态点并优先于 content。' }, { name: 'max', type: 'number', defaultValue: '99', description: '数值内容的显示上限。' }, { name: 'showZero', type: 'boolean', defaultValue: 'false', description: '数值为 0 时仍显示徽标。' }, { name: 'tone', type: "'neutral' | 'accent' | 'success' | 'warning' | 'danger'", defaultValue: "'danger'", description: '反馈色调。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '徽标尺寸。' }, { name: 'label', type: 'string', description: '单独提供给读屏的徽标含义，避免与视觉内容重复。' }], a11y: ['dot 模式应通过 label 表达状态；无 label 的纯装饰 dot 对读屏隐藏。', '徽标覆盖层 pointer-events 为 none，不阻断 children 交互。'] },
  { id: 'empty', title: 'GlassEmpty', category: '数据展示', description: '以中性或错误状态说明当前没有可展示内容。', importName: 'GlassEmpty', props: [{ name: 'title', type: 'ReactNode', defaultValue: "neutral: '暂无数据'; error: '加载失败'", description: '空状态标题；显式值（包括 null）始终保留。' }, { name: 'description', type: 'ReactNode', description: '补充说明。' }, { name: 'icon', type: 'ReactNode | false', description: '自定义图标；false 隐藏图标。' }, { name: 'action', type: 'ReactNode', description: '可选恢复或下一步操作。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '间距、图标和文字尺寸。' }, { name: 'variant', type: "'plain' | 'contained'", defaultValue: "'plain'", description: '无背景或带边框实色容器。' }, { name: 'tone', type: "'neutral' | 'error'", defaultValue: "'neutral'", description: '中性或错误视觉色调。' }], a11y: ['action 使用原生交互元素并保障至少 44px 触控目标。', 'error 状态通过标题与描述明文表达，不依赖颜色。'] },
  { id: 'skeleton', title: 'GlassSkeleton', category: '数据展示', description: '以可降级动效表示内容结构正在加载。', importName: 'GlassSkeleton', props: [{ name: 'loading', type: 'boolean', defaultValue: 'true', description: '是否显示加载占位。' }, { name: 'children', type: 'ReactNode', description: 'loading=false 时显示的真实内容。' }, { name: 'variant', type: "'text' | 'rectangular' | 'circular'", defaultValue: "'text'", description: '占位形状。' }, { name: 'lines', type: 'number', defaultValue: '1', description: '文本占位行数，规范化到 1–20。' }, { name: 'width', type: "CSSProperties['width']", description: '占位形状宽度。' }, { name: 'height', type: "CSSProperties['height']", description: '占位形状高度。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '默认形状尺寸与间距。' }, { name: 'animation', type: "'pulse' | 'wave' | 'none'", defaultValue: "'pulse'", description: '加载动效。' }, { name: 'label', type: 'string', defaultValue: "'加载中'", description: '加载状态读屏文案。' }], a11y: ['加载时根节点承载 aria-busy=true 与单一 status live region。', '减少动效或降低透明度时回退为静态实色占位。'] },
  { id: 'table', title: 'GlassTable', category: '数据展示', description: '带排序、行选择、非受控/受控及服务端分页、省略页码与加载遮罩的数据表格。', importName: 'GlassTable', props: [{ name: 'columns', type: 'GlassTableColumn<T>[]', description: '列定义，支持 dataIndex、render、sorter、align、width。' }, { name: 'dataSource', type: 'T[]', description: '数据数组。' }, { name: 'rowKey', type: 'keyof T | ((record: T) => string)', description: '行唯一标识。' }, { name: 'loading', type: 'boolean', defaultValue: 'false', description: '显示覆盖式加载遮罩。' }, { name: 'rowSelection', type: 'GlassTableRowSelection<T>', description: '受控行选择配置。' }, { name: 'pagination', type: 'false | GlassTablePagination', defaultValue: '{ pageSize: 10 }', description: '支持非受控本地分页、受控分页与服务端单页数据；传 false 关闭。' }, { name: 'emptyText', type: 'ReactNode', description: '空数据提示。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '表格尺寸。' }], a11y: ['使用原生 table / thead / tbody / th / td 与 aria-sort 语义。', '行选择框与分页按钮提供无障碍标签与舒适触控区域。', '超多页码自动折叠为省略号，加载遮罩宣告 role="status"。'] },
  { id: 'alert', title: 'GlassAlert', category: '反馈', description: '支持语义色调、操作与受控关闭的行内提示。', importName: 'GlassAlert', props: [{ name: 'tone', type: "'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: '视觉反馈色调。' }, { name: 'variant', type: "'tinted' | 'solid'", defaultValue: "'tinted'", description: '表面强度。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '提示尺寸。' }, { name: 'title', type: 'ReactNode', description: '提示标题。' }, { name: 'children', type: 'ReactNode', description: '提示正文。' }, { name: 'icon', type: 'ReactNode | false', description: '图标；false 隐藏图标。' }, { name: 'action', type: 'ReactNode', description: '可选操作区。' }, { name: 'closable', type: 'boolean', defaultValue: 'false', description: '显示关闭按钮。' }, { name: 'open', type: 'boolean', description: '受控显示状态。' }, { name: 'defaultOpen', type: 'boolean', defaultValue: 'true', description: '非受控初始显示状态。' }, { name: 'onOpenChange', type: '(open: boolean) => void', description: '关闭请求回调。' }, { name: 'live', type: "'off' | 'polite' | 'assertive'", defaultValue: "'off'", description: '显式选择 live region 策略。' }], a11y: ['tone 与 live region 正交，由消费者按紧急程度显式选择 live。', '关闭按钮提供 44px 触控目标与可访问名称。'] },
  { id: 'progress', title: 'GlassProgress', category: '反馈', description: '支持确定与不确定状态的可访问进度指示器。', importName: 'GlassProgress', props: [{ name: 'value', type: 'number', description: '确定进度值；省略时为不确定状态。' }, { name: 'min', type: 'number', defaultValue: '0', description: '最小值。' }, { name: 'max', type: 'number', defaultValue: '100', description: '最大值。' }, { name: 'label', type: 'ReactNode', description: '必填进度标签并通过 aria-labelledby 关联。' }, { name: 'showValue', type: 'boolean', defaultValue: 'true', description: '显示格式化数值。' }, { name: 'hideLabel', type: 'boolean', defaultValue: 'false', description: '视觉隐藏标签但保留读屏名称。' }, { name: 'formatValue', type: '(value: number) => ReactNode', description: '格式化可见输出。' }, { name: 'tone', type: "'neutral' | 'info' | 'success' | 'warning' | 'danger'", defaultValue: "'info'", description: '进度色调。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '轨道高度。' }], a11y: ['确定状态提供 aria-valuemin / max / now；不确定状态省略 aria-valuenow / valuetext。', 'prefers-reduced-motion 下不确定动画回退为静态填充。'] },
  { id: 'toast', title: 'GlassToastProvider', category: '反馈', description: '通过局部 Provider 与 Hook 管理可排队、可暂停的 Portal 通知。', importName: 'GlassToastProvider, useGlassToast', props: [{ name: 'placement', type: "'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'", defaultValue: "'top-end'", description: 'Toast viewport 的屏幕位置。' }, { name: 'maxVisible', type: 'number', defaultValue: '3', description: '同时显示数量；其余按 FIFO 排队。' }, { name: 'duration', type: 'number', defaultValue: '5000', description: '默认自动关闭毫秒数。' }, { name: 'viewportLabel', type: 'string', defaultValue: "'通知'", description: 'Toast viewport 的可访问名称。' }], a11y: ['useGlassToast 提供 show / update / dismiss / dismissAll；无全局 singleton。', 'hover、焦点与页面隐藏时暂停倒计时；焦点在 Toast 内按 Escape 关闭并恢复触发器焦点。', 'Portal 自动继承当前 GlassProvider 的主题与降低透明度状态。'], notes: ['Hook API：show / update / dismiss / dismissAll。'] },
  { id: 'tooltip', title: 'GlassTooltip', category: '浮层', description: '为单个可聚焦触发器提供多方位 hover / 键盘焦点提示，支持 Escape 关闭。', importName: 'GlassTooltip', props: [{ name: 'content', type: 'ReactNode', description: '提示内容。' }, { name: 'placement', type: "'top' | 'bottom' | 'left' | 'right'", defaultValue: "'top'", description: '提示弹出方位。' }, { name: 'children', type: 'ReactElement', description: '单一触发元素，会自动合并 aria-describedby。' }], a11y: ['hover 和 focus-within 均显示提示，按 Escape 可立即关闭（满足 WCAG 1.4.13）。', 'Tooltip 仅补充信息，不能承载完成任务所必需的内容。'] },
  { id: 'modal', title: 'GlassModal', category: '浮层', description: '受控的模态对话框，带 Portal、引用计数滚动锁定、焦点约束与高可读性阅读衬底。', importName: 'GlassModal', props: [{ name: 'isOpen', type: 'boolean', description: '受控打开状态。' }, { name: 'onOpenChange', type: '(isOpen: boolean) => void', description: '关闭请求和状态变化回调。' }, { name: 'title', type: 'string', description: '对话框可访问名称。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '对话框宽度档位。' }, { name: 'footer', type: 'ReactNode', description: '可选操作区。' }], a11y: ['以 role="dialog"、aria-modal 与 aria-labelledby 呈现。', '打开时聚焦首个元素，Tab 约束在对话框内，Escape / 遮罩关闭后恢复触发器焦点。'] },
  { id: 'sheet', title: 'GlassSheet', category: '浮层', description: '支持四方向与三档宽度的受控抽屉面板。', importName: 'GlassSheet', props: [{ name: 'isOpen', type: 'boolean', description: '受控打开状态。' }, { name: 'onOpenChange', type: '(isOpen: boolean) => void', description: '关闭请求和状态变化回调。' }, { name: 'side', type: "'right' | 'left' | 'top' | 'bottom'", defaultValue: "'right'", description: '出现方位。' }, { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: '面板尺寸档位。' }, { name: 'title', type: 'string', description: '面板可访问名称。' }], a11y: ['采用 dialog 语义、引用计数滚动锁定、焦点约束、Escape 与关闭后焦点恢复。'] },
]

function navigate(route: Route) { window.location.hash = `/${route}` }
function navigateComponent(id?: ComponentId) { navigate(id ? `components/${id}` : 'components') }
function useRoute() {
  const get = () => (window.location.hash.replace(/^#\/?/, '') || 'home') as Route
  const [route, setRoute] = useState(get)
  useEffect(() => {
    const onHashChange = () => setRoute(get())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])
  return route
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="doc-section"><h2>{title}</h2>{children}</section>
}

function ComponentDemos({ id, backdrop }: { id: ComponentId; backdrop: StageBackdrop }) {
  // 基础
  if (id === 'use-glass') return <UseGlassDemos backdrop={backdrop} />
  if (id === 'provider') return <ProviderDemos backdrop={backdrop} />
  if (id === 'text') return <TextDemos backdrop={backdrop} />
  if (id === 'tag') return <TagDemos backdrop={backdrop} />
  if (id === 'card') return <CardDemos backdrop={backdrop} />
  if (id === 'button') return <ButtonDemos backdrop={backdrop} />
  // 布局
  if (id === 'space') return <SpaceDemos backdrop={backdrop} />
  if (id === 'divider') return <DividerDemos backdrop={backdrop} />
  // 导航
  if (id === 'dock') return <DockDemos backdrop={backdrop} />
  if (id === 'tabs') return <TabsDemos backdrop={backdrop} />
  if (id === 'dropdown') return <DropdownDemos backdrop={backdrop} />
  if (id === 'menu') return <MenuDemos backdrop={backdrop} />
  if (id === 'steps') return <StepsDemos backdrop={backdrop} />
  if (id === 'breadcrumb') return <BreadcrumbDemos backdrop={backdrop} />
  // 表单
  if (id === 'input') return <InputDemos backdrop={backdrop} />
  if (id === 'switch') return <SwitchDemos backdrop={backdrop} />
  if (id === 'checkbox') return <CheckboxDemos backdrop={backdrop} />
  if (id === 'radio') return <RadioDemos backdrop={backdrop} />
  if (id === 'slider') return <SliderDemos backdrop={backdrop} />
  if (id === 'select') return <SelectDemos backdrop={backdrop} />
  if (id === 'color-picker') return <ColorPickerDemos backdrop={backdrop} />
  if (id === 'upload') return <UploadDemos backdrop={backdrop} />
  // 数据展示
  if (id === 'list') return <ListDemos backdrop={backdrop} />
  if (id === 'qrcode') return <QRCodeDemos backdrop={backdrop} />
  if (id === 'watermark') return <WatermarkDemos backdrop={backdrop} />
  if (id === 'badge') return <BadgeDemos backdrop={backdrop} />
  if (id === 'empty') return <EmptyDemos backdrop={backdrop} />
  if (id === 'skeleton') return <SkeletonDemos backdrop={backdrop} />
  if (id === 'table') return <TableDemos backdrop={backdrop} />
  // 反馈
  if (id === 'alert') return <AlertDemos backdrop={backdrop} />
  if (id === 'progress') return <ProgressDemos backdrop={backdrop} />
  if (id === 'toast') return <ToastDemos backdrop={backdrop} />
  // 浮层
  if (id === 'tooltip') return <TooltipDemos backdrop={backdrop} />
  if (id === 'modal') return <ModalDemos backdrop={backdrop} />
  if (id === 'sheet') return <SheetDemos backdrop={backdrop} />
  if (id === 'tour') return <TourDemos backdrop={backdrop} />
  return null
}

function ComponentPage({
  doc,
  backdrop,
  onBackdropChange,
}: {
  doc: ComponentDoc
  backdrop: StageBackdrop
  onBackdropChange: (next: StageBackdrop) => void
}) {
  const snippet = `import { ${doc.importName} } from "@glassmorphic-ui/react"\nimport "@glassmorphic-ui/react/styles.css"`
  const currentIndex = componentDocs.findIndex((item) => item.id === doc.id)
  const prevDoc = currentIndex > 0 ? componentDocs[currentIndex - 1] : undefined
  const nextDoc = currentIndex >= 0 && currentIndex < componentDocs.length - 1 ? componentDocs[currentIndex + 1] : undefined

  return (
    <article className="doc-page">
      <p className="eyebrow">组件 / {doc.category}</p>
      <h1>{doc.title}</h1>
      <p className="lead">{doc.description}</p>
      <Section title="导入"><Code>{snippet}</Code></Section>
      <Section title="Live Demo">
        <div className="demo-case-toolbar">
          <div className="demo-stage-meta">
            <span className="demo-stage-label">LIVE · {doc.title}</span>
            <span className="demo-stage-note">预览画布（非组件自带背景）</span>
          </div>
          <div className="demo-stage-switch" role="group" aria-label="切换预览画布背景">
            {STAGE_BACKDROPS.map((option) => (
              <button
                key={option.id}
                type="button"
                title={option.title}
                aria-pressed={backdrop === option.id}
                onClick={() => onBackdropChange(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <ComponentDemos key={doc.id} id={doc.id} backdrop={backdrop} />
      </Section>
      <Section title="API">
        {doc.props.length ? (
          <div className="api-table">
            <div className="api-head"><span>属性</span><span>类型</span><span>默认值</span><span>说明</span></div>
            {doc.props.map((prop) => (
              <div className="api-row" key={prop.name}>
                <code>{prop.name}</code>
                <code>{prop.type}</code>
                <span>{prop.defaultValue ?? '—'}</span>
                <span>{prop.description}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="lead">{doc.notes?.join(' ')}</p>
        )}
      </Section>
      <Section title="无障碍与降级"><ul>{doc.a11y.map((item) => <li key={item}>{item}</li>)}</ul></Section>
      {(prevDoc || nextDoc) && (
        <nav className="doc-pager" aria-label="组件上下页">
          {prevDoc && (
            <button type="button" className="doc-pager-btn prev" onClick={() => navigateComponent(prevDoc.id)}>
              <span>← 上一个组件</span>
              <b>{prevDoc.title}</b>
            </button>
          )}
          {nextDoc && (
            <button type="button" className="doc-pager-btn next" onClick={() => navigateComponent(nextDoc.id)}>
              <span>下一个组件 →</span>
              <b>{nextDoc.title}</b>
            </button>
          )}
        </nav>
      )}
    </article>
  )
}

function Home() {
  return (
    <article className="home-page">
      <section className="home-hero">
        <div className="home-orb home-orb-one" aria-hidden="true" />
        <div className="home-orb home-orb-two" aria-hidden="true" />
        <div className="home-copy">
          <p className="eyebrow">GLASSMORPHIC UI · REACT</p>
          <GlassText as="h1" variant="display">
            让界面拥有<br />
            <GlassText as="span" variant="display" effect="shimmer">光、深度与呼吸感。</GlassText>
          </GlassText>
          <p className="lead">一套以可读性和无障碍为边界的动态玻璃组件库。真实透明、环境取色、边缘高光，并在不支持透明效果时可靠降级。</p>
          <div className="hero-actions">
            <GlassButton variant="filled" size="lg" onClick={() => navigate('getting-started')}>开始使用 <span aria-hidden="true">→</span></GlassButton>
            <GlassButton size="lg" onClick={() => navigateComponent()}>浏览组件</GlassButton>
          </div>
          <div className="home-metrics">
            <span><b>37</b> 公开 API</span>
            <span><b>5</b> 材质层级</span>
            <span><b>A11y</b> 默认内建</span>
          </div>
        </div>
        <div className="home-showcase" aria-label="玻璃组件预览">
          <GlassCard variant="thin" className="floating-card floating-card-back"><span>THIN SURFACE</span><b>Ambient layer</b></GlassCard>
          <GlassCard variant="thick" className="floating-card floating-card-main" edgeHighlight>
            <div className="floating-card-head">
              <img src="/brand/glassmorphic-ui-logo.svg" alt="" width={40} height={40} className="floating-card-logo" />
              <span>LIVE MATERIAL</span>
            </div>
            <h2>Depth without<br />the weight.</h2>
            <p>环境色穿透表面，同时让正文保持清晰。</p>
            <GlassButton variant="filled" onClick={() => navigateComponent()}>Explore components</GlassButton>
          </GlassCard>
          <GlassCard variant="bar" className="floating-bar"><i /><span>Accessible fallback ready</span></GlassCard>
        </div>
      </section>
      <section className="home-pillars">
        <GlassCard variant="regular"><span>01</span><b>真实环境玻璃</b><p>不是静态半透明色块，而是模糊、饱和、反射和边缘光共同形成的材质。</p></GlassCard>
        <GlassCard variant="regular"><span>02</span><b>交互语义内建</b><p>键盘、焦点、ARIA、Portal 与触控行为作为组件契约的一部分。</p></GlassCard>
        <GlassCard variant="regular"><span>03</span><b>可靠降级</b><p>尊重减少动效与降低透明度偏好，复杂背景优先保证内容可读。</p></GlassCard>
      </section>
      <section className="home-components">
        <div>
          <p className="eyebrow">COMPONENTS</p>
          <h2>从表面到完整交互</h2>
          <p>所有组件都在真实复杂背景中提供 Live Demo、API 和无障碍说明。</p>
        </div>
        <GlassButton onClick={() => navigateComponent()}>查看全部组件</GlassButton>
        <div className="home-component-strip">
          {componentDocs.filter((doc) => doc.id !== 'use-glass').slice(0, 6).map((doc) => (
            <button key={doc.id} onClick={() => navigateComponent(doc.id)}>
              <span>{doc.category}</span>
              <b>{doc.title}</b>
            </button>
          ))}
        </div>
      </section>
    </article>
  )
}

function ComponentsIndex({ missingSlug }: { missingSlug?: string }) {
  return (
    <article className="doc-page">
      <p className="eyebrow">COMPONENTS</p>
      <h1>组件</h1>
      <p className="lead">从材质基础到完整浮层交互。每个组件页面包含真实背景 Demo、公共 API、键盘行为与降级策略。</p>
      {missingSlug && (
        <div style={{ marginTop: 16 }}>
          <GlassAlert tone="warning" title={`未找到组件 “${missingSlug}”`}>已为你展示全部可用组件目录。</GlassAlert>
        </div>
      )}
      {CATEGORIES.map((category) => (
        <Section key={category} title={category}>
          <div className="component-grid">
            {componentDocs.filter((doc) => doc.category === category).map((doc) => (
              <button className="component-link" key={doc.id} onClick={() => navigateComponent(doc.id)}>
                <span>{doc.category}</span>
                <b>{doc.title}</b>
                <small>{doc.description}</small>
              </button>
            ))}
          </div>
        </Section>
      ))}
    </article>
  )
}

function GettingStarted() {
  const [pm, setPm] = useState<'pnpm' | 'npm' | 'yarn'>('pnpm')
  const installCmd = pm === 'pnpm'
    ? 'pnpm add @glassmorphic-ui/react'
    : pm === 'npm'
      ? 'npm install @glassmorphic-ui/react'
      : 'yarn add @glassmorphic-ui/react'

  return (
    <article className="doc-page">
      <p className="eyebrow">GETTING STARTED</p>
      <h1>三步快速接入</h1>
      <p className="lead">导入组件包与独立 CSS 样式（不强制要求 Tailwind CSS），在应用根部包裹 <code>GlassProvider</code> 即可统一控制明暗主题与透明度降级。</p>

      <Section title="1. 安装组件包">
        <div className="guide-toolbar">
          <span className="demo-stage-note">支持 React 18+ 与 TypeScript 严格模式</span>
          <div className="demo-stage-switch" role="group" aria-label="选择包管理器">
            {(['pnpm', 'npm', 'yarn'] as const).map((tool) => (
              <button key={tool} type="button" aria-pressed={pm === tool} onClick={() => setPm(tool)}>
                {tool}
              </button>
            ))}
          </div>
        </div>
        <Code>{installCmd}</Code>
      </Section>

      <Section title="2. 根部初始化与最小示例">
        <Code>{`import { GlassButton, GlassCard, GlassProvider, GlassToastProvider } from "@glassmorphic-ui/react"
import "@glassmorphic-ui/react/styles.css"

export function App() {
  return (
    <GlassProvider theme="dark">
      <GlassToastProvider>
        <GlassCard variant="thick">
          <GlassButton variant="filled">开始使用</GlassButton>
        </GlassCard>
      </GlassToastProvider>
    </GlassProvider>
  )
}`}</Code>
      </Section>

      <Section title="3. 接入要点">
        <div className="guide-cards">
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">01 · 独立样式</GlassText>
            <h3 className="guide-card-title">无需依赖 Tailwind</h3>
            <p className="guide-card-text"><code>@glassmorphic-ui/react/styles.css</code> 已内置全部标准 CSS 材质类；若项目使用 Tailwind v4，可额外导入 <code>@glassmorphic-ui/tailwind-plugin/css</code>。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">02 · SSR 与 Portal</GlassText>
            <h3 className="guide-card-title">浮层主题自动同步</h3>
            <p className="guide-card-text">Modal、Sheet、Select、Dropdown、Tour、Toast 均通过 Portal 渲染并自动继承 Provider 状态；SSR 项目请将其置于客户端边界。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">03 · 可靠降级</GlassText>
            <h3 className="guide-card-title">默认响应系统偏好</h3>
            <p className="guide-card-text">传入 <code>reduceTransparency</code> 可手动切换实色表面，同时自动遵循系统 <code>prefers-reduced-transparency</code> 与 <code>prefers-reduced-motion</code>。</p>
          </GlassCard>
        </div>
      </Section>

      <div className="hero-actions">
        <GlassButton variant="filled" onClick={() => navigate('foundations')}>查看设计基础 →</GlassButton>
        <GlassButton onClick={() => navigateComponent()}>浏览全部 {componentDocs.length} 个组件</GlassButton>
      </div>
    </article>
  )
}

function Foundations() {
  const [backdrop, setBackdrop] = useState<StageBackdrop>('vibrant')
  const [localReduce, setLocalReduce] = useState(false)

  const materials = [
    { id: 'thin', blur: '12px', fill: '9%', usage: '轻量角标、浮标与辅助装饰层' },
    { id: 'regular', blur: '20px', fill: '15%', usage: '默认内容卡片与常规容器' },
    { id: 'thick', blur: '32px', fill: '23%', usage: '复杂背景上的正文阅读与浮层面板' },
    { id: 'bar', blur: '24px', fill: '18%', usage: '顶栏、底栏与 Dock 快捷操作条' },
    { id: 'solid', blur: 'None', fill: 'Solid', usage: '深层嵌套或降低透明度时的实色表面' },
  ] as const

  const colorTokens = [
    { name: '--ink', label: '主文本', swatch: 'var(--ink)' },
    { name: '--muted', label: '次文本', swatch: 'var(--muted)' },
    { name: '--solid', label: '实色降级底', swatch: 'var(--solid)' },
    { name: '--gm-control-accent', label: '交互强调色', swatch: 'var(--gm-control-accent)' },
    { name: '--gm-feedback-info-ink', label: 'Info 语义', swatch: 'var(--gm-feedback-info-ink)' },
    { name: '--gm-feedback-success-ink', label: 'Success 语义', swatch: 'var(--gm-feedback-success-ink)' },
    { name: '--gm-feedback-warning-ink', label: 'Warning 语义', swatch: 'var(--gm-feedback-warning-ink)' },
    { name: '--gm-feedback-danger-ink', label: 'Danger 语义', swatch: 'var(--gm-feedback-danger-ink)' },
  ]

  const radiiTokens = [
    { name: '--gm-radius-sm', value: '8px', usage: '小徽章、按钮内元素' },
    { name: '--gm-radius-md', value: '12px', usage: '输入框、下拉项、提示条' },
    { name: '--gm-radius-lg', value: '16px', usage: '常规卡片、表格、菜单' },
    { name: '--gm-radius-xl', value: '24px', usage: '模态框、抽屉、主视觉容器' },
  ]

  return (
    <article className="doc-page">
      <p className="eyebrow">FOUNDATIONS</p>
      <h1>以可读性约束玻璃感</h1>
      <p className="lead">玻璃效果必须服务于层级与可读性。通过五档标准材质、语义 Token 与降级边界，确保组件在明暗主题和复杂背景下都保持清晰。</p>

      <Section title="五档材质层级">
        <div className="demo-case-toolbar">
          <div className="demo-stage-meta">
            <span className="demo-stage-label">MATERIAL SCALE</span>
            <GlassSwitch label="模拟降低透明度" size="sm" checked={localReduce} onCheckedChange={setLocalReduce} />
          </div>
          <div className="demo-stage-switch" role="group" aria-label="切换材质预览画布">
            {STAGE_BACKDROPS.map((option) => (
              <button key={option.id} type="button" aria-pressed={backdrop === option.id} onClick={() => setBackdrop(option.id)}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <div className={join('foundations-stage', `demo-stage-canvas-${backdrop}`, localReduce && 'gm-reduce-transparency')}>
          <div className="card-variant-grid">
            {materials.map((item) => (
              <GlassCard key={item.id} variant={item.id} className="variant-card">
                <div className="variant-card-head">
                  <GlassText variant="label" tone="accent">{item.id}</GlassText>
                  <GlassTag size="sm" tone={item.id === 'solid' ? 'neutral' : 'accent'}>
                    {item.blur === 'None' ? '实色' : `Blur ${item.blur}`}
                  </GlassTag>
                </div>
                <GlassText as="strong" variant="heading">gm-glass-{item.id}</GlassText>
                <p>{item.usage}</p>
                <dl>
                  <div><dt>Blur</dt><dd>{item.blur}</dd></div>
                  <div><dt>Fill Alpha</dt><dd>{item.fill}</dd></div>
                </dl>
              </GlassCard>
            ))}
          </div>
        </div>
      </Section>

      <Section title="语义设计 Token（实时跟随明暗主题）">
        <div className="token-grid">
          {colorTokens.map((token) => (
            <div className="token-card" key={token.name}>
              <span className="token-swatch" style={{ background: token.swatch }} aria-hidden="true" />
              <div className="token-meta">
                <b>{token.label}</b>
                <code>{token.name}</code>
              </div>
            </div>
          ))}
        </div>
        <div className="radius-grid">
          {radiiTokens.map((token) => (
            <div className="radius-card" key={token.name}>
              <span className="radius-box" style={{ borderRadius: token.value }} aria-hidden="true" />
              <div className="token-meta">
                <b>{token.value}</b>
                <code>{token.name}</code>
                <small>{token.usage}</small>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="自定义主题 Token">
        <Code>{`/* 在项目全局样式中覆盖语义变量即可定制品牌色与圆角 */
.gm-theme-light {
  --gm-control-accent: #2563eb;
  --gm-control-accent-fill: #bfdbfe;
  --gm-control-accent-ink: #1e3a8a;
}

.gm-theme-dark {
  --gm-control-accent: #60a5fa;
  --gm-control-accent-fill: #93c5fd;
  --gm-control-accent-ink: #0f172a;
}`}</Code>
      </Section>

      <Section title="三条材质红线">
        <div className="guide-cards">
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">RULE 01</GlassText>
            <h3 className="guide-card-title">玻璃最多嵌套两层</h3>
            <p className="guide-card-text">多层叠加透明模糊会导致画面发灰、层次混浊，第三层起应切换为 <code>solid</code> 实色表面。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">RULE 02</GlassText>
            <h3 className="guide-card-title">禁止动画 backdrop-filter</h3>
            <p className="guide-card-text">过渡动效仅操作 <code>transform</code> 与 <code>opacity</code>，避免每帧重算高斯模糊引发掉帧与闪烁。</p>
          </GlassCard>
          <GlassCard variant="regular" size="md">
            <GlassText variant="label" tone="accent">RULE 03</GlassText>
            <h3 className="guide-card-title">正文可读性优先</h3>
            <p className="guide-card-text">不可控或高饱和背景上的长文与弹窗容器优先采用 <code>thick</code> 或 <code>solid</code>，并确保降透明时无损降级。</p>
          </GlassCard>
        </div>
      </Section>
    </article>
  )
}

function Accessibility() {
  return (
    <article className="doc-page">
      <p className="eyebrow">无障碍</p>
      <h1>行为优先于材质</h1>
      <Section title="共同基线">
        <ul>
          <li>所有操作使用原生语义元素并支持 forwardRef，保留清晰的 focus-visible 状态。</li>
          <li>触控目标以 44px 为基线；Dock 不要求 hover 才可完成操作。</li>
          <li>交互组件明确键盘、焦点、ARIA 与降低透明度策略。</li>
          <li>复杂背景中的内容需以 thick / solid 保持阅读对比度。</li>
        </ul>
      </Section>
      <Section title="键盘总表">
        <div className="key-table">
          <span>Tabs</span><span>ArrowLeft / ArrowRight / Home / End</span>
          <span>Menu / Dropdown</span><span>Roving tabindex、ArrowUp / ArrowDown / Home / End / Enter / Space / Escape</span>
          <span>Modal / Sheet / Tour</span><span>Tab 约束焦点，Escape 关闭并恢复触发器焦点</span>
          <span>Tooltip</span><span>hover 与 focus-within 显示，Escape 关闭</span>
          <span>Button / Dock</span><span>原生 Enter / Space 行为</span>
          <span>Radio</span><span>同 name 组使用方向键移动，Space 选择</span>
          <span>Slider</span><span>方向键 / Home / End / PageUp / PageDown 调整数值</span>
          <span>Table</span><span>表头排序按钮与分页按钮均使用原生 button</span>
        </div>
      </Section>
    </article>
  )
}

function Playground() {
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

function SidebarContent({
  searchQuery,
  setSearchQuery,
  filteredDocs,
  componentId,
  collapsed,
  onSelect,
}: {
  searchQuery: string
  setSearchQuery: (value: string) => void
  filteredDocs: ComponentDoc[]
  componentId?: ComponentId
  collapsed?: boolean
  onSelect?: () => void
}) {
  return (
    <>
      <div className="sidebar-search">
        <svg className="sidebar-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="搜索组件…"
          aria-label="搜索组件"
        />
        {searchQuery && (
          <button type="button" className="sidebar-search-clear" aria-label="清空搜索" onClick={() => setSearchQuery('')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
      <button type="button" className="sidebar-all" onClick={() => { navigateComponent(); onSelect?.() }}>
        {collapsed ? '全部' : '全部组件'}
      </button>
      {CATEGORIES.map((category) => {
        const items = filteredDocs.filter((item) => item.category === category)
        if (items.length === 0) return null
        return (
          <div key={category}>
            <h2>{category}</h2>
            {items.map((item) => (
              <button
                type="button"
                key={item.id}
                className={componentId === item.id ? 'active' : ''}
                onClick={() => { navigateComponent(item.id); onSelect?.() }}
                title={item.description}
              >
                {collapsed ? item.title.replace('Glass', '') : item.title}
              </button>
            ))}
          </div>
        )
      })}
      {filteredDocs.length === 0 && <p className="sidebar-empty">未找到匹配组件</p>}
    </>
  )
}

function ThemeToggle({ theme, onToggle }: { theme: GlassTheme; onToggle: () => void }) {
  return (
    <button type="button" className="theme-toggle" aria-label={`切换主题，当前为 ${theme}`} onClick={onToggle}>
      <span aria-hidden="true">{theme === 'dark' ? '☾' : '☀'}</span>
    </button>
  )
}

function App() {
  const route = useRoute()
  const [siteTheme, setSiteTheme] = useState<GlassTheme>('dark')
  const [siteReduceTransparency, setSiteReduceTransparency] = useState(false)
  const [userBackdrop, setUserBackdrop] = useState<StageBackdrop | null>(() => readStoredBackdrop())
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const rawComponentSlug = route.startsWith('components/') ? route.slice('components/'.length) : undefined
  const doc = componentDocs.find((item) => item.id === rawComponentSlug)
  const isComponentArea = route === 'components' || Boolean(rawComponentSlug)
  const resolvedBackdrop: StageBackdrop = userBackdrop ?? (doc?.id === 'card' ? 'vibrant' : 'checker')

  useEffect(() => {
    document.body.dataset.gmTheme = siteTheme
  }, [siteTheme])

  const toggleTheme = () => setSiteTheme((current) => current === 'dark' ? 'light' : 'dark')
  const handleBackdropChange = (next: StageBackdrop) => {
    setUserBackdrop(next)
    writeStoredBackdrop(next)
  }

  const filteredDocs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return componentDocs
    return componentDocs.filter((item) => item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query))
  }, [searchQuery])

  const page = useMemo(() => {
    if (doc) return <ComponentPage doc={doc} backdrop={resolvedBackdrop} onBackdropChange={handleBackdropChange} />
    if (rawComponentSlug) return <ComponentsIndex missingSlug={rawComponentSlug} />
    if (route === 'getting-started') return <GettingStarted />
    if (route === 'foundations') return <Foundations />
    if (route === 'components') return <ComponentsIndex />
    if (route === 'accessibility') return <Accessibility />
    if (route === 'playground') return <Playground />
    return <Home />
  }, [route, doc, rawComponentSlug, resolvedBackdrop])

  return (
    <GlassProvider theme={siteTheme} reduceTransparency={siteReduceTransparency} className="site">
      <GlassToastProvider>
        <a href="#main-content" className="skip-link">跳到主要内容</a>
        <header className="site-header">
          <div className="site-header-start">
            {isComponentArea && (
              <button
                type="button"
                className="header-icon-btn mobile-menu-btn"
                aria-label="打开组件目录"
                onClick={() => setMobileDrawerOpen(true)}
              >
                ☰ 目录
              </button>
            )}
            <button type="button" className="brand" onClick={() => navigate('home')} aria-label="Glassmorphic UI 首页">
              <img src="/brand/glassmorphic-ui-logo.svg" alt="" width={28} height={28} className="brand-logo" />
              <span>glassmorphic-ui</span>
            </button>
          </div>
          <div className="site-header-end">
            <nav aria-label="主导航">
              <button type="button" className={route === 'getting-started' ? 'active' : ''} onClick={() => navigate('getting-started')}>开始使用</button>
              <button type="button" className={route === 'foundations' ? 'active' : ''} onClick={() => navigate('foundations')}>设计基础</button>
              <button type="button" className={isComponentArea ? 'active' : ''} onClick={() => navigateComponent()}>组件</button>
              <button type="button" className={route === 'playground' ? 'active' : ''} onClick={() => navigate('playground')}>Playground</button>
              <button type="button" className={route === 'accessibility' ? 'active' : ''} onClick={() => navigate('accessibility')}>无障碍</button>
            </nav>
            <div className="header-controls">
              <button
                type="button"
                className="header-icon-btn"
                aria-pressed={siteReduceTransparency}
                onClick={() => setSiteReduceTransparency((v) => !v)}
                title="切换全局降低透明度降级效果"
              >
                {siteReduceTransparency ? '实色降级' : '透明玻璃'}
              </button>
              <ThemeToggle theme={siteTheme} onToggle={toggleTheme} />
            </div>
          </div>
        </header>

        {isComponentArea ? (
          <div className="layout">
            <aside className={join('sidebar', sidebarCollapsed && 'sidebar-collapsed')} aria-label="组件导航">
              <div className="sidebar-toolbar">
                {!sidebarCollapsed && <span className="eyebrow" style={{ margin: 0 }}>组件 ({componentDocs.length})</span>}
                <button
                  type="button"
                  className="sidebar-collapse-btn"
                  aria-label={sidebarCollapsed ? '展开侧边栏' : '折叠侧边栏'}
                  aria-expanded={!sidebarCollapsed}
                  onClick={() => setSidebarCollapsed((c) => !c)}
                >
                  {sidebarCollapsed ? '»' : '«'}
                </button>
              </div>
              <SidebarContent
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filteredDocs={filteredDocs}
                componentId={doc?.id}
                collapsed={sidebarCollapsed}
              />
            </aside>
            <main id="main-content" tabIndex={-1}>{page}</main>
            <GlassSheet
              isOpen={mobileDrawerOpen}
              onOpenChange={setMobileDrawerOpen}
              side="left"
              size="sm"
              title="组件目录"
            >
              <div className="drawer-nav">
                <SidebarContent
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                  filteredDocs={filteredDocs}
                  componentId={doc?.id}
                  onSelect={() => setMobileDrawerOpen(false)}
                />
              </div>
            </GlassSheet>
          </div>
        ) : (
          <main id="main-content" tabIndex={-1} className={route === 'home' ? 'home-main' : 'standalone-main'}>{page}</main>
        )}

        {/* <footer className="site-footer">
          <span className="site-footer-brand">
            <img src="/brand/glassmorphic-ui-logo.svg" alt="" width={20} height={20} className="site-footer-logo" />
            Glassmorphic UI · React + TypeScript 动态玻璃组件库
          </span>
          <span>支持亮暗主题、降低透明度与减少动效降级</span>
        </footer> */}
      </GlassToastProvider>
    </GlassProvider>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
