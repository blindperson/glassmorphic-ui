import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  GlassAlert,
  GlassBadge,
  GlassBreadcrumb,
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
  GlassUpload,
  GlassProgress,
  GlassProvider,
  GlassQRCode,
  GlassRadio,
  GlassSelect,
  GlassSheet,
  GlassSkeleton,
  GlassSlider,
  GlassSpace,
  GlassSteps,
  GlassSwitch,
  GlassTable,
  GlassTabs,
  GlassTag,
  GlassText,
  GlassToastProvider,
  GlassTooltip,
  GlassTour,
  GlassWatermark,
  useGlass,
  useGlassToast,
  type GlassTheme,
  type GlassUploadFile,
} from '@glassmorphic-ui/react'
import './styles.css'

type Category = '基础' | '布局' | '导航' | '表单' | '数据展示' | '反馈' | '浮层'
type ComponentId = 'provider' | 'use-glass' | 'text' | 'tag' | 'card' | 'button' | 'space' | 'divider' | 'dock' | 'tabs' | 'dropdown' | 'menu' | 'steps' | 'breadcrumb' | 'list' | 'color-picker' | 'upload' | 'qrcode' | 'tour' | 'watermark' | 'input' | 'switch' | 'checkbox' | 'radio' | 'slider' | 'select' | 'badge' | 'empty' | 'skeleton' | 'alert' | 'progress' | 'toast' | 'table' | 'tooltip' | 'modal' | 'sheet'
type PageId = 'home' | 'getting-started' | 'foundations' | 'components' | 'accessibility' | 'playground'
type Route = PageId | `components/${ComponentId}`
type StageBackdrop = 'checker' | 'plain' | 'vibrant'

const STAGE_BACKDROPS: Array<{ id: StageBackdrop; label: string; title: string }> = [
  { id: 'checker', label: '透明棋盘格', title: '透明测试底板，清晰观察毛玻璃穿透与模糊效果' },
  { id: 'plain', label: '业务纯底', title: '模拟常规纯白/深灰业务页面，所见即所得' },
  { id: 'vibrant', label: '复杂彩底', title: '高饱和渐变环境，用于压测模糊扩散与可读性' },
]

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

const tabs = [
  { id: 'one', label: '概览', panel: 'GlassTabs 支持受控 selectedKey 与非受控 defaultSelectedKey。' },
  { id: 'two', label: '键盘', panel: '使用左右方向键、Home 和 End 在标签之间移动。' },
  { id: 'three', label: '降级', panel: '减少动效时仅取消动效，不改变语义和键盘行为。' },
]

function join(...names: Array<string | undefined | false>) {
  return names.filter(Boolean).join(' ')
}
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

function Code({ children }: { children: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(children).then(() => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1500)
      }).catch(() => {})
    }
  }
  return (
    <div className="code-wrap">
      <pre className="code"><code>{children}</code></pre>
      <button type="button" className="code-copy" onClick={copy} aria-label="复制代码">
        {copied ? '已复制' : '复制'}
      </button>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="doc-section"><h2>{title}</h2>{children}</section>
}

function DemoCase({
  title,
  description,
  backdrop,
  children,
  code,
}: {
  title: string
  description?: string
  backdrop: StageBackdrop
  children: ReactNode
  code: string
}) {
  const [showCode, setShowCode] = useState(false)
  return (
    <section className="demo-case">
      <div className={join('demo-case-preview', `demo-stage-canvas-${backdrop}`)}>
        {children}
      </div>
      <div className="demo-case-footer">
        <div className="demo-case-title">
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
        <button
          type="button"
          className={join('demo-case-toggle', showCode && 'demo-case-toggle-active')}
          onClick={() => setShowCode((prev) => !prev)}
          aria-expanded={showCode}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
          <span>{showCode ? '收起代码' : '查看代码'}</span>
        </button>
      </div>
      {showCode && <div className="demo-case-code"><Code>{code}</Code></div>}
    </section>
  )
}

function MenuDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [menuKey, setMenuKey] = useState('home')
  const [lastAction, setLastAction] = useState('点击任意菜单项查看反馈')

  const iconMenuItems = [
    { key: 'profile', label: '个人资料', icon: '👤', onClick: () => { setLastAction('个人资料'); toast.show({ title: '打开个人资料' }) } },
    { key: 'settings', label: '系统设置', icon: '⚙', onClick: () => { setLastAction('系统设置'); toast.show({ title: '打开系统设置' }) } },
    { key: 'help', label: '帮助中心（禁用）', icon: '?', disabled: true },
    { key: 'logout', label: '退出登录', icon: '→', danger: true, onClick: () => { setLastAction('退出登录'); toast.show({ title: '已触发退出登录', tone: 'warning' }) } },
  ]

  const navMenuItems = [
    { key: 'home', label: '首页概览' },
    { key: 'components', label: '组件规范' },
    { key: 'tokens', label: '设计 Token' },
    { key: 'a11y', label: '无障碍基线' },
  ]

  const actionMenuItems = [
    { key: 'rename', label: '重命名', icon: '✎', onClick: () => toast.show({ title: '重命名当前文件' }) },
    { key: 'duplicate', label: '创建副本', icon: '⧉', onClick: () => toast.show({ title: '已创建副本', tone: 'success' }) },
    { key: 'copy-link', label: '复制链接', icon: '🔗', onClick: () => toast.show({ title: '链接已复制', tone: 'info' }) },
    { key: 'delete', label: '移至废纸篓', icon: '✕', danger: true, onClick: () => toast.show({ title: '已移至废纸篓', tone: 'danger' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="带图标、禁用与危险状态的菜单"
        description="通过 icon、disabled、danger 区分菜单项语义，菜单按实际内容宽度呈现，不会强行铺满整行。"
        backdrop={backdrop}
        code={`import { GlassMenu, type GlassMenuItem } from "@glassmorphic-ui/react"

const items: GlassMenuItem[] = [
  { key: "profile", label: "个人资料", icon: "👤", onClick: () => console.log("profile") },
  { key: "settings", label: "系统设置", icon: "⚙", onClick: () => console.log("settings") },
  { key: "help", label: "帮助中心（禁用）", icon: "?", disabled: true },
  { key: "logout", label: "退出登录", icon: "→", danger: true, onClick: () => console.log("logout") },
]

export function UserMenu() {
  return <GlassMenu items={items} ariaLabel="用户菜单" style={{ width: 248 }} />
}`}
      >
        <GlassMenu items={iconMenuItems} ariaLabel="用户菜单" className="demo-menu" />
        <div className="demo-menu-aside">
          <strong>最近触发</strong>
          <span>{lastAction}</span>
          <span>挂载时不抢占页面焦点，点击或键盘回车均只触发一次回调。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="受控选中态与键盘导航"
        description="结合 selectedKey 与 onSelect 用于侧栏或分段导航，自动维护 roving tabindex 与 aria-current。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassMenu } from "@glassmorphic-ui/react"

const items = [
  { key: "home", label: "首页概览" },
  { key: "components", label: "组件规范" },
  { key: "tokens", label: "设计 Token" },
  { key: "a11y", label: "无障碍基线" },
]

export function NavMenu() {
  const [selectedKey, setSelectedKey] = useState("home")
  return (
    <GlassMenu
      items={items}
      selectedKey={selectedKey}
      onSelect={setSelectedKey}
      ariaLabel="主导航"
      style={{ width: 248 }}
    />
  )
}`}
      >
        <GlassMenu
          items={navMenuItems}
          selectedKey={menuKey}
          onSelect={setMenuKey}
          ariaLabel="主导航"
          className="demo-menu"
        />
        <div className="demo-menu-aside">
          <strong>当前选中：<code>{menuKey}</code></strong>
          <span>按 <kbd>Tab</kbd> 聚焦菜单，用 <kbd>↑</kbd> <kbd>↓</kbd> <kbd>Home</kbd> <kbd>End</kbd> 移动，按 <kbd>Enter</kbd> 或 <kbd>Space</kbd> 选中。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="文件上下文操作菜单"
        description="高频对象操作组合示例，危险操作与常规项视觉区分明确。"
        backdrop={backdrop}
        code={`import { GlassMenu } from "@glassmorphic-ui/react"

const items = [
  { key: "rename", label: "重命名", icon: "✎" },
  { key: "duplicate", label: "创建副本", icon: "⧉" },
  { key: "copy-link", label: "复制链接", icon: "🔗" },
  { key: "delete", label: "移至废纸篓", icon: "✕", danger: true },
]

export function FileActionMenu() {
  return <GlassMenu items={items} ariaLabel="文件操作" style={{ width: 248 }} />
}`}
      >
        <GlassMenu items={actionMenuItems} ariaLabel="文件操作" className="demo-menu" />
      </DemoCase>
    </div>
  )
}

function DockDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [activeApp, setActiveApp] = useState('尚未点击')

  const basicItems = [
    { id: 'home', label: '首页', icon: '⌂', onPress: () => { setActiveApp('首页'); toast.show({ title: '打开：首页' }) } },
    { id: 'layers', label: '材质', icon: '◈', onPress: () => { setActiveApp('材质'); toast.show({ title: '打开：材质' }) } },
    { id: 'palette', label: '主题', icon: '◐', onPress: () => { setActiveApp('主题'); toast.show({ title: '打开：主题' }) } },
    { id: 'search', label: '搜索', icon: '⌕', onPress: () => { setActiveApp('搜索'); toast.show({ title: '打开：搜索' }) } },
  ]

  const customItems = [
    { id: 'files', label: '文件', icon: '▤', onPress: () => toast.show({ title: '打开文件' }) },
    { id: 'notes', label: '笔记', icon: '✎', onPress: () => toast.show({ title: '打开笔记' }) },
    { id: 'sync', label: '云同步（维护中）', icon: '☁', isDisabled: true },
    { id: 'settings', label: '偏好设置', icon: '⚙', onPress: () => toast.show({ title: '打开偏好设置' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础快捷操作栏"
        description="鼠标悬停邻近项产生连续缩放，键盘 Tab 聚焦与触控点击均不依赖 hover。"
        backdrop={backdrop}
        code={`import { GlassDock, type GlassDockItem } from "@glassmorphic-ui/react"

const items: GlassDockItem[] = [
  { id: "home", label: "首页", icon: "⌂", onPress: () => console.log("home") },
  { id: "layers", label: "材质", icon: "◈", onPress: () => console.log("layers") },
  { id: "palette", label: "主题", icon: "◐", onPress: () => console.log("palette") },
  { id: "search", label: "搜索", icon: "⌕", onPress: () => console.log("search") },
]

export function BasicDock() {
  return <GlassDock items={items} ariaLabel="应用快捷栏" />
}`}
      >
        <GlassDock items={basicItems} ariaLabel="应用快捷栏" />
        <div className="demo-menu-aside">
          <strong>最近激活</strong>
          <span>{activeApp}</span>
          <span>每个图标均为 44×44px 原生 button，在 <code>prefers-reduced-motion</code> 下自动禁用缩放。</span>
        </div>
      </DemoCase>

      <DemoCase
        title="禁用项与自定义放大倍率"
        description="通过 isDisabled 禁用单个入口，使用 maxScale 调节鼠标邻近时的最大缩放比例。"
        backdrop={backdrop}
        code={`import { GlassDock, type GlassDockItem } from "@glassmorphic-ui/react"

const items: GlassDockItem[] = [
  { id: "files", label: "文件", icon: "▤" },
  { id: "notes", label: "笔记", icon: "✎" },
  { id: "sync", label: "云同步（维护中）", icon: "☁", isDisabled: true },
  { id: "settings", label: "偏好设置", icon: "⚙" },
]

export function ScaledDock() {
  return <GlassDock items={items} maxScale={1.5} ariaLabel="工具栏" />
}`}
      >
        <GlassDock items={customItems} maxScale={1.5} ariaLabel="工具栏" />
      </DemoCase>
    </div>
  )
}

function TabsDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [selected, setSelected] = useState('overview')

  const controlledTabs = [
    { id: 'overview', label: '概览', panel: '受控模式下由父组件管理 selectedKey，适合联动 URL 或全局状态。' },
    { id: 'tokens', label: '设计 Token', panel: '所有材质参数通过 CSS 自定义属性透传，便于统一换肤。' },
    { id: 'legacy', label: '已归档（禁用）', panel: '不可达面板', isDisabled: true },
    { id: 'a11y', label: '键盘无障碍', panel: '按左右方向键或 Home / End 切换时会自动跳过禁用选项卡。' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="受控选项卡与禁用项跳过"
        description="传入 selectedKey 与 onSelectionChange，方向键导航自动跳过 isDisabled 选项卡。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassTabs, type GlassTab } from "@glassmorphic-ui/react"

const tabs: GlassTab[] = [
  { id: "overview", label: "概览", panel: "受控模式下由父组件管理 selectedKey。" },
  { id: "tokens", label: "设计 Token", panel: "所有材质参数通过 CSS 变量透传。" },
  { id: "legacy", label: "已归档（禁用）", panel: "不可达面板", isDisabled: true },
  { id: "a11y", label: "键盘无障碍", panel: "方向键导航会自动跳过禁用项。" },
]

export function ControlledTabs() {
  const [selectedKey, setSelectedKey] = useState("overview")
  return (
    <GlassTabs
      tabs={tabs}
      selectedKey={selectedKey}
      onSelectionChange={setSelectedKey}
      ariaLabel="功能说明"
    />
  )
}`}
      >
        <div className="demo-stack">
          <GlassTabs tabs={controlledTabs} selectedKey={selected} onSelectionChange={setSelected} ariaLabel="功能说明" />
          <div className="demo-menu-aside">
            <strong>当前激活 key：<code>{selected}</code></strong>
            <span>聚焦选项卡后可使用 <kbd>←</kbd> <kbd>→</kbd> <kbd>Home</kbd> <kbd>End</kbd> 切换，自动跳过“已归档”。</span>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="非受控默认选中"
        description="无需手写状态，仅传入 defaultSelectedKey 即可开箱使用。"
        backdrop={backdrop}
        code={`import { GlassTabs } from "@glassmorphic-ui/react"

const tabs = [
  { id: "one", label: "概览", panel: "GlassTabs 支持受控与非受控两种模式。" },
  { id: "two", label: "键盘", panel: "默认展示第二个面板。" },
  { id: "three", label: "降级", panel: "减少动效与降低透明度时语义不变。" },
]

export function UncontrolledTabs() {
  return <GlassTabs tabs={tabs} defaultSelectedKey="two" ariaLabel="文档分组" />
}`}
      >
        <GlassTabs tabs={tabs} defaultSelectedKey="two" ariaLabel="文档分组" />
      </DemoCase>
    </div>
  )
}

function DropdownDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const [controlledOpen, setControlledOpen] = useState(false)

  const items = [
    { key: 'view', label: '查看详情', icon: '👁', onClick: () => toast.show({ title: '已选择：查看详情', tone: 'info' }) },
    { key: 'edit', label: '编辑', icon: '✎', onClick: () => toast.show({ title: '已选择：编辑', tone: 'success' }) },
    { key: 'share', label: '分享（禁用）', icon: '↗', disabled: true },
    { key: 'delete', label: '删除', icon: '✕', danger: true, onClick: () => toast.show({ title: '已触发：删除', tone: 'danger' }) },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础下拉操作菜单"
        description="Portal 挂载防止被父容器裁切，打开自动聚焦首个可用项，关闭后焦点自动还原到触发按钮。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDropdown, type GlassDropdownItem } from "@glassmorphic-ui/react"

const items: GlassDropdownItem[] = [
  { key: "view", label: "查看详情", icon: "👁", onClick: () => console.log("view") },
  { key: "edit", label: "编辑", icon: "✎", onClick: () => console.log("edit") },
  { key: "share", label: "分享（禁用）", icon: "↗", disabled: true },
  { key: "delete", label: "删除", icon: "✕", danger: true, onClick: () => console.log("delete") },
]

export function BasicDropdown() {
  return (
    <GlassDropdown items={items}>
      <GlassButton>操作菜单</GlassButton>
    </GlassDropdown>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={items}><GlassButton>操作菜单</GlassButton></GlassDropdown>
        </div>
      </DemoCase>

      <DemoCase
        title="展开方位与禁用状态"
        description="支持 bottom-start、bottom-end、top-start、top-end 四种首选方位，视口空间不足时自动翻转。"
        backdrop={backdrop}
        code={`import { GlassButton, GlassDropdown } from "@glassmorphic-ui/react"

export function PlacementDropdown({ items }) {
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <GlassDropdown items={items} placement="bottom-end">
        <GlassButton variant="ghost">右对齐展开</GlassButton>
      </GlassDropdown>
      <GlassDropdown items={items} placement="top-start">
        <GlassButton variant="ghost">向上展开</GlassButton>
      </GlassDropdown>
      <GlassDropdown items={items} disabled>
        <GlassButton disabled>禁用触发</GlassButton>
      </GlassDropdown>
    </div>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={items} placement="bottom-end"><GlassButton variant="ghost">右对齐展开</GlassButton></GlassDropdown>
          <GlassDropdown items={items} placement="top-start"><GlassButton variant="ghost">向上展开</GlassButton></GlassDropdown>
          <GlassDropdown items={items} disabled><GlassButton disabled>禁用触发</GlassButton></GlassDropdown>
        </div>
      </DemoCase>

      <DemoCase
        title="受控展开状态"
        description="通过 open 与 onOpenChange 与外部状态联动，按 Escape 或点击外部区域自动同步关闭。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassDropdown } from "@glassmorphic-ui/react"

export function ControlledDropdown({ items }) {
  const [open, setOpen] = useState(false)
  return (
    <GlassDropdown items={items} open={open} onOpenChange={setOpen}>
      <GlassButton variant="filled">{open ? "菜单已展开" : "点击展开菜单"}</GlassButton>
    </GlassDropdown>
  )
}`}
      >
        <div className="demo-row">
          <GlassDropdown items={items} open={controlledOpen} onOpenChange={setControlledOpen}>
            <GlassButton variant="filled">{controlledOpen ? '菜单已展开' : '点击展开菜单'}</GlassButton>
          </GlassDropdown>
          <GlassTag tone={controlledOpen ? 'accent' : 'neutral'}>open: {String(controlledOpen)}</GlassTag>
        </div>
      </DemoCase>
    </div>
  )
}

function StepsDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const [stepIndex, setStepIndex] = useState(1)

  const orderSteps = [
    { key: 'cart', title: '购物车', description: '确认商品信息' },
    { key: 'address', title: '收货地址', description: '填写配送地址' },
    { key: 'payment', title: '支付方式', description: '选择并支付' },
    { key: 'confirm', title: '确认订单', description: '完成下单' },
  ]

  const deploySteps = [
    { key: 'lint', title: '静态检查', description: 'TypeScript 与单测已通过' },
    { key: 'build', title: '构建产物', description: '打包依赖时校验失败', status: 'error' as const },
    { key: 'release', title: '发布上线', description: '等待前置步骤修复' },
  ]

  return (
    <div className="demo-case-list">
      <DemoCase
        title="可点击步骤条与全部完成态"
        description="传入 onChange 后每个步骤变为原生 button；当 current === items.length 时全部步骤标记为 finish。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassButton, GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

const steps: GlassStep[] = [
  { key: "cart", title: "购物车", description: "确认商品信息" },
  { key: "address", title: "收货地址", description: "填写配送地址" },
  { key: "payment", title: "支付方式", description: "选择并支付" },
  { key: "confirm", title: "确认订单", description: "完成下单" },
]

export function InteractiveSteps() {
  const [current, setCurrent] = useState(1)
  return (
    <>
      <GlassSteps items={steps} current={current} onChange={setCurrent} />
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <GlassButton size="sm" disabled={current <= 0} onClick={() => setCurrent((i) => i - 1)}>
          上一步
        </GlassButton>
        <GlassButton size="sm" variant="filled" onClick={() => setCurrent((i) => (i >= steps.length ? 0 : i + 1))}>
          {current >= steps.length ? "重置步骤" : current === steps.length - 1 ? "全部完成" : "下一步"}
        </GlassButton>
      </div>
    </>
  )
}`}
      >
        <div className="demo-stack">
          <GlassSteps items={orderSteps} current={stepIndex} onChange={setStepIndex} />
          <div className="demo-row">
            <GlassButton size="sm" disabled={stepIndex <= 0} onClick={() => setStepIndex((i) => Math.max(0, i - 1))}>上一步</GlassButton>
            <GlassButton size="sm" variant="filled" onClick={() => setStepIndex((i) => (i >= orderSteps.length ? 0 : i + 1))}>
              {stepIndex >= orderSteps.length ? '重置步骤' : stepIndex === orderSteps.length - 1 ? '全部完成' : '下一步'}
            </GlassButton>
            <GlassTag tone={stepIndex >= orderSteps.length ? 'success' : 'accent'}>
              {stepIndex >= orderSteps.length ? '全部步骤已完成' : `当前第 ${stepIndex + 1} / ${orderSteps.length} 步`}
            </GlassTag>
          </div>
        </div>
      </DemoCase>

      <DemoCase
        title="垂直方向与错误状态"
        description="direction='vertical' 适合侧栏或移动端流程展示，单步可通过 status='error' 覆盖默认推导状态。"
        backdrop={backdrop}
        code={`import { GlassSteps, type GlassStep } from "@glassmorphic-ui/react"

const steps: GlassStep[] = [
  { key: "lint", title: "静态检查", description: "TypeScript 与单测已通过" },
  { key: "build", title: "构建产物", description: "打包依赖时校验失败", status: "error" },
  { key: "release", title: "发布上线", description: "等待前置步骤修复" },
]

export function VerticalErrorSteps() {
  return <GlassSteps items={steps} current={1} direction="vertical" size="sm" />
}`}
      >
        <GlassSteps items={deploySteps} current={1} direction="vertical" size="sm" />
      </DemoCase>
    </div>
  )
}

function BreadcrumbDemos({ backdrop }: { backdrop: StageBackdrop }) {
  const toast = useGlassToast()
  const allPath = ['工作区', '设计系统', '导航组件', 'GlassBreadcrumb']
  const [depth, setDepth] = useState(allPath.length)

  const linkItems = [
    { key: 'home', title: '首页', href: '#/home' },
    { key: 'components', title: '组件', href: '#/components' },
    { key: 'breadcrumb', title: 'GlassBreadcrumb' },
  ]

  const interactiveItems = allPath.slice(0, depth).map((label, index) => {
    const isLast = index === depth - 1
    return {
      key: label,
      title: label,
      onClick: isLast
        ? undefined
        : () => {
            setDepth(index + 1)
            toast.show({ title: `返回层级：${label}`, tone: 'info' })
          },
    }
  })

  return (
    <div className="demo-case-list">
      <DemoCase
        title="基础链接路径与自定义分隔符"
        description="带 href 的节点保留原生 <a> 跳转行为，末项纯文本自动渲染为带 aria-current='page' 的 <span>。"
        backdrop={backdrop}
        code={`import { GlassBreadcrumb, type GlassBreadcrumbItem } from "@glassmorphic-ui/react"

const items: GlassBreadcrumbItem[] = [
  { key: "home", title: "首页", href: "#/home" },
  { key: "components", title: "组件", href: "#/components" },
  { key: "breadcrumb", title: "GlassBreadcrumb" },
]

export function BasicBreadcrumb() {
  return <GlassBreadcrumb items={items} separator=">" ariaLabel="页面路径" />
}`}
      >
        <GlassBreadcrumb items={linkItems} separator=">" ariaLabel="页面路径" />
      </DemoCase>

      <DemoCase
        title="受控层级回退（onClick 回调）"
        description="不传 href、仅传 onClick 时渲染原生 <button>，适合 SPA 内部视图层级切换。"
        backdrop={backdrop}
        code={`import { useState } from "react"
import { GlassBreadcrumb, GlassButton } from "@glassmorphic-ui/react"

const path = ["工作区", "设计系统", "导航组件", "GlassBreadcrumb"]

export function InteractiveBreadcrumb() {
  const [depth, setDepth] = useState(path.length)
  const items = path.slice(0, depth).map((label, index) => ({
    key: label,
    title: label,
    onClick: index === depth - 1 ? undefined : () => setDepth(index + 1),
  }))

  return (
    <div>
      <GlassBreadcrumb items={items} />
      {depth < path.length && (
        <GlassButton size="sm" onClick={() => setDepth(path.length)}>恢复完整路径</GlassButton>
      )}
    </div>
  )
}`}
      >
        <div className="demo-stack">
          <GlassBreadcrumb items={interactiveItems} ariaLabel="层级路径" />
          {depth < allPath.length && (
            <div><GlassButton size="sm" onClick={() => setDepth(allPath.length)}>恢复完整路径</GlassButton></div>
          )}
        </div>
      </DemoCase>
    </div>
  )
}

function MultiCaseDemo({ id, backdrop }: { id: ComponentId; backdrop: StageBackdrop }) {
  if (id === 'dock') return <DockDemos backdrop={backdrop} />
  if (id === 'tabs') return <TabsDemos backdrop={backdrop} />
  if (id === 'dropdown') return <DropdownDemos backdrop={backdrop} />
  if (id === 'menu') return <MenuDemos backdrop={backdrop} />
  if (id === 'steps') return <StepsDemos backdrop={backdrop} />
  if (id === 'breadcrumb') return <BreadcrumbDemos backdrop={backdrop} />
  return null
}

const MULTI_CASE_IDS = new Set<ComponentId>(['dock', 'tabs', 'dropdown', 'menu', 'steps', 'breadcrumb'])

function ToastDemo() {
  const toast = useGlassToast()
  const [progressId, setProgressId] = useState<string | null>(null)

  return (
    <div className="demo-stack">
      <div className="demo-row">
        <GlassButton onClick={() => toast.show({ title: '同步完成', description: '所有组件设置已保存到本地。', tone: 'info' })}>Info 通知</GlassButton>
        <GlassButton variant="filled" onClick={() => toast.show({ title: '发布成功', description: '@glassmorphic-ui/react 已完成构建。', tone: 'success' })}>Success 通知</GlassButton>
        <GlassButton onClick={() => toast.show({ title: '注意检查', description: '部分背景对比度偏低，建议使用 thick 材质。', tone: 'warning' })}>Warning 通知</GlassButton>
        <GlassButton danger onClick={() => toast.show({ title: '连接中断', description: '请检查网络后重试。', tone: 'danger', priority: 'assertive' })}>Danger 通知</GlassButton>
      </div>
      <div className="demo-row">
        <GlassButton
          size="sm"
          onClick={() => {
            const id = toast.show({
              id: progressId ?? undefined,
              title: '正在打包构建…',
              description: '常驻通知，直到手动更新或关闭。',
              duration: null,
              action: <GlassButton size="sm" variant="ghost" onClick={() => toast.dismiss(id)}>撤销</GlassButton>,
            })
            setProgressId(id)
          }}
        >
          常驻 + 操作通知
        </GlassButton>
        <GlassButton
          size="sm"
          disabled={!progressId}
          onClick={() => {
            if (!progressId) return
            toast.update(progressId, { title: '打包已完成', description: '已通过 update() 原地更新，3 秒后关闭。', tone: 'success', duration: 3000 })
          }}
        >
          更新常驻通知
        </GlassButton>
        <GlassButton size="sm" variant="ghost" onClick={() => toast.dismissAll()}>清空全部</GlassButton>
      </div>
    </div>
  )
}

function Demo({ id }: { id: ComponentId }) {
  const toast = useGlassToast()
  const [modal, setModal] = useState(false)
  const [sheet, setSheet] = useState(false)
  const [tour, setTour] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [enabled, setEnabled] = useState(false)
  const [accepted, setAccepted] = useState(false)
  const [fruit, setFruit] = useState('apple')
  const [plan, setPlan] = useState('daily')
  const [volume, setVolume] = useState(65)
  const [color, setColor] = useState('#81e3df')
  const [uploadFiles, setUploadFiles] = useState<GlassUploadFile[]>([])
  const [alertOpen, setAlertOpen] = useState(true)
  const [skeletonLoading, setSkeletonLoading] = useState(true)
  const [loading, setLoading] = useState(false)
  const [tags, setTags] = useState(['React', 'TypeScript', 'A11y'])
  const [selectedRows, setSelectedRows] = useState<string[]>([])

  if (id === 'use-glass' || id === 'provider') return <GlassCard className="demo-card"><ProviderStatus /></GlassCard>
  if (id === 'toast') return <ToastDemo />
  if (id === 'text') {
    return (
      <div className="demo-stack text-demo">
        <GlassText as="h2" variant="title" effect="shimmer">Depth without the weight.</GlassText>
        <GlassText variant="heading" tone="accent" effect="glow">环境光正在穿过文字</GlassText>
        <GlassText tone="muted">正文保持稳定清晰，效果只用于需要区分的重点信息。</GlassText>
        <div className="demo-row">
          <GlassText variant="label" tone="success">A11y Ready</GlassText>
          <GlassText variant="label" tone="danger">Attention</GlassText>
        </div>
      </div>
    )
  }
  if (id === 'tag') {
    return (
      <div className="demo-stack tag-demo">
        <div className="tag-demo-group"><GlassText variant="label" tone="muted">Tone</GlassText><div className="demo-row"><GlassTag tone="neutral">Neutral</GlassTag><GlassTag tone="accent">New</GlassTag><GlassTag tone="success">Stable</GlassTag><GlassTag tone="warning">Beta</GlassTag><GlassTag tone="danger">Deprecated</GlassTag></div></div>
        <div className="tag-demo-group"><GlassText variant="label" tone="muted">Variant</GlassText><div className="demo-row"><GlassTag variant="tinted" tone="accent">Tinted</GlassTag><GlassTag variant="outline" tone="accent">Outline</GlassTag><GlassTag variant="solid" tone="accent">Solid</GlassTag></div></div>
        <div className="tag-demo-group"><GlassText variant="label" tone="muted">Size</GlassText><div className="demo-row"><GlassTag size="sm">Small</GlassTag><GlassTag size="md">Medium</GlassTag><GlassTag size="lg">Large</GlassTag></div></div>
        <div className="tag-demo-group"><GlassText variant="label" tone="muted">Closable</GlassText><div className="demo-row">{tags.map((tag) => <GlassTag key={tag} closable onClose={() => setTags((prev) => prev.filter((item) => item !== tag))}>{tag}</GlassTag>)}</div></div>
      </div>
    )
  }
  if (id === 'card') {
    const variants = [
      { id: 'thin', blur: '12px', fill: '9%', usage: '轻量浮层' },
      { id: 'regular', blur: '20px', fill: '15%', usage: '默认内容卡片' },
      { id: 'thick', blur: '32px', fill: '23%', usage: '高可读性面板' },
      { id: 'bar', blur: '24px', fill: '18%', usage: '导航与工具栏' },
      { id: 'solid', blur: 'None', fill: 'Solid', usage: '透明度降级' },
    ] as const
    return (
      <div className="demo-stack">
        <div className="card-variant-grid">
          {variants.map((item) => (
            <GlassCard key={item.id} variant={item.id} interactive className="variant-card">
              <div className="variant-card-head"><GlassText variant="label" tone="accent">{item.id}</GlassText><span>{item.usage}</span></div>
              <GlassText as="strong" variant="heading">GlassCard</GlassText>
              <p>切换上方画布（棋盘格 / 纯底 / 彩底），观察背景穿透时的清晰度与扩散范围。</p>
              <dl><div><dt>Blur</dt><dd>{item.blur}</dd></div><div><dt>Fill</dt><dd>{item.fill}</dd></div></dl>
            </GlassCard>
          ))}
        </div>
        <div className="demo-row">
          <GlassCard size="sm" radius="sm"><b>SM · sm</b></GlassCard>
          <GlassCard size="md" radius="md" edgeHighlight={false}><b>MD · 无高光</b></GlassCard>
          <GlassCard size="lg" radius="lg"><b>LG · lg</b></GlassCard>
        </div>
      </div>
    )
  }
  if (id === 'button') {
    return (
      <div className="demo-stack">
        <div className="demo-row">
          <GlassButton variant="filled">主要操作</GlassButton>
          <GlassButton>次要操作</GlassButton>
          <GlassButton variant="ghost">幽灵按钮</GlassButton>
          <GlassButton variant="filled" danger>危险操作</GlassButton>
          <GlassButton disabled>禁用按钮</GlassButton>
        </div>
        <div className="demo-row">
          <GlassButton size="sm">小尺寸</GlassButton>
          <GlassButton size="md">中尺寸</GlassButton>
          <GlassButton size="lg">大尺寸</GlassButton>
        </div>
        <div className="demo-row">
          <GlassButton loading>加载中</GlassButton>
          <GlassButton variant="filled" loading>加载中</GlassButton>
          <GlassButton variant="filled" onClick={() => { setLoading(true); window.setTimeout(() => setLoading(false), 1500) }}>{loading ? '提交中…' : '提交'}</GlassButton>
        </div>
      </div>
    )
  }
  if (id === 'space') {
    return (
      <div className="demo-stack">
        <GlassSpace className="demo-space-narrow" size="sm"><GlassButton size="sm">按钮</GlassButton><GlassTag>Small gap</GlassTag></GlassSpace>
        <GlassSpace className="demo-space-narrow" size="md"><GlassButton>按钮</GlassButton><GlassTag tone="accent">Medium gap</GlassTag></GlassSpace>
        <GlassSpace className="demo-space-narrow" size="lg"><GlassButton size="lg">按钮</GlassButton><GlassTag size="lg">Large gap</GlassTag></GlassSpace>
        <GlassSpace direction="vertical"><GlassText variant="label">垂直排列</GlassText><GlassText tone="muted">子项保持自身语义。</GlassText></GlassSpace>
      </div>
    )
  }
  if (id === 'divider') {
    return (
      <div className="demo-stack">
        <GlassText>无标签分隔线</GlassText>
        <GlassDivider />
        <GlassDivider label="基础设置" />
        <GlassDivider label="起始标签" labelPosition="start" spacing="lg" />
        <div className="divider-inline-demo"><span>左侧</span><GlassDivider orientation="vertical" /><span>右侧</span></div>
      </div>
    )
  }
  if (id === 'list') {
    const listItems = [
      {
        key: '1',
        title: 'Ant Design 5.x',
        description: '企业级 UI 设计语言',
        avatar: <span style={{ fontSize: 20 }}>🐜</span>,
        actions: [<GlassButton key="view" size="sm" variant="ghost" onClick={() => toast.show({ title: '点击了独立操作按钮：查看' })}>查看</GlassButton>],
        onClick: () => toast.show({ title: '点击了列表项：Ant Design 5.x' }),
      },
      {
        key: '2',
        title: 'Glassmorphic UI',
        description: '玻璃拟态 React 组件库',
        avatar: <span style={{ fontSize: 20 }}>💎</span>,
        actions: [<GlassButton key="edit" size="sm" variant="ghost" onClick={() => toast.show({ title: '点击了独立操作按钮：编辑' })}>编辑</GlassButton>],
      },
      { key: '3', title: 'Material UI', description: 'Google Material Design', avatar: <span style={{ fontSize: 20 }}>📐</span> },
    ]
    return <div className="demo-stack"><GlassList items={listItems} bordered /></div>
  }
  if (id === 'color-picker') {
    return (
      <div className="demo-stack">
        <GlassColorPicker label="主题色（支持自由编辑 Hex）" value={color} onChange={setColor} />
        <div className="demo-row">
          <GlassColorPicker label="禁用状态" value={color} disabled />
          <GlassColorPicker label="自定义预设" defaultValue="#ff8fa3" presets={['#FF0000', '#00FF00', '#0000FF', '#FFD188', '#81E3DF', '#FFFFFF']} />
        </div>
      </div>
    )
  }
  if (id === 'upload') {
    return (
      <div className="demo-stack">
        <GlassUpload
          fileList={uploadFiles}
          onChange={(files) => {
            setUploadFiles(files.map((file, index) => ({ uid: `f-${Date.now()}-${index}`, name: file.name, status: 'ready' })))
          }}
          onRemove={(uid) => {
            setUploadFiles((prev) => prev.filter((f) => f.uid !== uid))
          }}
          dragText="点击或拖拽文件到此处上传"
          hint="支持 JPG、PNG、SVG，单个文件不超过 5MB"
          accept=".jpg,.jpeg,.png,.svg,image/*"
          multiple
        />
        <div className="demo-row">
          <GlassButton size="sm" onClick={() => { setUploadFiles((prev) => prev.map((f, i) => ({ ...f, status: i === 0 ? 'uploading' : 'done', percent: i === 0 ? 45 : 100 }))) }}>模拟上传中</GlassButton>
          <GlassButton size="sm" variant="ghost" onClick={() => { setUploadFiles((prev) => prev.map((f) => ({ ...f, status: 'error' }))) }}>模拟失败</GlassButton>
        </div>
      </div>
    )
  }
  if (id === 'qrcode') {
    return (
      <div className="demo-stack">
        <div className="demo-row">
          <GlassQRCode value="https://glassmorphic-ui.example.com" size={160} level="M" />
          <GlassQRCode value="https://glassmorphic-ui.example.com" size={140} level="H" bgColor="#101a37" fgColor="#81e3df" />
        </div>
      </div>
    )
  }
  if (id === 'tour') {
    return (
      <div className="demo-stack">
        <div className="demo-row"><GlassButton id="tour-target" onClick={() => setTour(true)}>开始 Tour</GlassButton></div>
        <GlassTour
          open={tour}
          onClose={() => setTour(false)}
          steps={[
            { key: 'welcome', title: '欢迎使用 GlassTour', description: '这是一个支持主题同步、Escape 关闭与焦点管理的分步引导组件。' },
            { key: 'target', title: '目标高亮与定位', description: '当前步骤高亮了触发按钮，卡片会自动相对目标元素定位。', target: '#tour-target' },
            { key: 'finish', title: '完成', description: '点击完成或按 Escape 关闭引导，焦点会自动回到触发按钮。' },
          ]}
        />
      </div>
    )
  }
  if (id === 'watermark') {
    return (
      <div className="demo-stack" style={{ minHeight: 180 }}>
        <GlassWatermark content="Confidential" rotate={-30} gap={[120, 80]}>
          <div style={{ padding: 48, textAlign: 'center' }}><GlassText>被水印覆盖的内容区域（明暗主题自动适配）</GlassText></div>
        </GlassWatermark>
      </div>
    )
  }
  if (id === 'input') {
    return (
      <div className="demo-stack">
        <GlassInput label="邮箱地址" value={email} onChange={(event) => { setEmail(event.target.value); setError('') }} hint="仅用于发送组件库更新。" error={error} placeholder="you@example.com" />
        <div className="demo-row">
          <GlassInput size="sm" label="搜索" prefix="🔍" placeholder="小尺寸 + 前缀" />
          <GlassInput size="lg" label="金额" prefix="¥" suffix="CNY" placeholder="大尺寸 + 前后缀" />
        </div>
        <div><GlassButton size="sm" onClick={() => setError(email ? '' : '请输入邮箱地址。')}>验证输入</GlassButton></div>
      </div>
    )
  }
  if (id === 'switch') {
    return (
      <div className="demo-stack">
        <div className="demo-row">
          <GlassSwitch label="小尺寸" checked={enabled} onCheckedChange={setEnabled} size="sm" />
          <GlassSwitch label="中尺寸" checked={enabled} onCheckedChange={setEnabled} size="md" />
          <GlassSwitch label="大尺寸" checked={enabled} onCheckedChange={setEnabled} size="lg" />
        </div>
        <div className="demo-row">
          <GlassSwitch checked={enabled} onCheckedChange={setEnabled} checkedLabel="开" uncheckedLabel="关" aria-label="玻璃动效状态" />
          <GlassSwitch label="禁用状态" disabled checked />
        </div>
      </div>
    )
  }
  if (id === 'checkbox') {
    return (
      <div className="demo-stack">
        <div className="demo-row">
          <GlassCheckbox label="我同意使用条款" checked={accepted} onCheckedChange={setAccepted} />
          <GlassCheckbox label="父级选择（半选）" indeterminate />
        </div>
        <div className="demo-row">
          <GlassCheckbox label="未选中" size="sm" />
          <GlassCheckbox label="已选中" size="md" checked readOnly />
          <GlassCheckbox label="禁用且已选中" size="lg" checked disabled />
        </div>
      </div>
    )
  }
  if (id === 'radio') {
    return (
      <div className="demo-stack">
        <fieldset className="gm-radio-demo">
          <legend>通知频率</legend>
          <GlassRadio name="notification-plan" value="realtime" label="实时" checked={plan === 'realtime'} onCheckedChange={(next) => { if (next) setPlan('realtime') }} />
          <GlassRadio name="notification-plan" value="daily" label="每日摘要" checked={plan === 'daily'} onCheckedChange={(next) => { if (next) setPlan('daily') }} />
          <GlassRadio name="notification-plan" value="never" label="从不" checked={plan === 'never'} onCheckedChange={(next) => { if (next) setPlan('never') }} />
        </fieldset>
        <div className="demo-row">
          <GlassRadio name="radio-size-sm" label="小" size="sm" />
          <GlassRadio name="radio-size-md" label="中" size="md" />
          <GlassRadio name="radio-size-lg" label="大" size="lg" />
          <GlassRadio name="radio-disabled" label="禁用" disabled />
        </div>
        <GlassRadio name="radio-invalid-example" label="无效示例" aria-invalid="true" aria-describedby="radio-demo-error" />
        <p id="radio-demo-error" className="demo-error">请选择一个有效通知频率。</p>
      </div>
    )
  }
  if (id === 'slider') {
    return (
      <div className="demo-stack">
        <GlassSlider label="透明度" value={volume} onValueChange={setVolume} min={0} max={100} formatValue={(value) => `${value}%`} hint="调整玻璃表面的视觉强度。" />
        <GlassSlider label="步进示例" defaultValue={30} step={5} size="sm" />
        <GlassSlider label="高风险值" value={85} size="lg" error="当前值超过建议范围。" />
        <GlassSlider label="禁用范围" defaultValue={45} disabled />
      </div>
    )
  }
  if (id === 'select') {
    const options = [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana — 较长选项用于验证窄屏换行' },
      { value: 'cherry', label: 'Cherry（禁用）', disabled: true },
    ]
    return (
      <div className="demo-stack">
        <div className="demo-row">
          <GlassSelect label="默认" options={options} value={fruit} onChange={setFruit} hint="Portal 浮层不会被容器裁切。" />
          <GlassSelect label="可清空" options={options} value={fruit} onChange={setFruit} clearable />
        </div>
        <div className="demo-row">
          <GlassSelect label="大尺寸" options={options} value={fruit} onChange={setFruit} size="lg" clearable />
          <GlassSelect label="禁用状态" options={options} value="cherry" disabled />
        </div>
      </div>
    )
  }
  if (id === 'badge') {
    return (
      <div className="demo-stack">
        <div className="demo-row"><GlassBadge content={8} /><GlassBadge content={100} max={99} tone="warning" /><GlassBadge content={0} showZero tone="neutral" /><GlassBadge dot label="服务在线" tone="success" /></div>
        <div className="demo-row"><GlassBadge content={5} label="5 封未读邮件"><GlassButton>收件箱</GlassButton></GlassBadge></div>
        <div className="demo-row"><GlassBadge content={2} size="sm" tone="accent" /><GlassBadge content={12} size="md" tone="success" /><GlassBadge content={88} size="lg" tone="danger" /></div>
      </div>
    )
  }
  if (id === 'empty') {
    return (
      <div className="demo-stack">
        <GlassEmpty />
        <GlassEmpty variant="contained" title="没有匹配结果" description="尝试调整筛选条件、清除搜索关键词，或稍后重新加载当前数据集合。" />
        <GlassEmpty tone="error" title="内容加载失败" description="网络连接中断，请检查后重试。" action={<GlassButton>重试</GlassButton>} />
        <GlassEmpty icon={false} size="sm" title="暂无通知" />
      </div>
    )
  }
  if (id === 'skeleton') {
    return (
      <div className="demo-stack">
        <div><GlassButton onClick={() => setSkeletonLoading((current) => !current)}>{skeletonLoading ? '显示真实内容' : '重新加载'}</GlassButton></div>
        <GlassSkeleton loading={skeletonLoading} lines={3} label="正在加载内容">
          <GlassCard><b>真实内容已加载</b><p>切换 loading 后恢复完整内容语义。</p></GlassCard>
        </GlassSkeleton>
        {skeletonLoading && (
          <>
            <GlassSkeleton variant="rectangular" width="100%" height={100} animation="wave" label="正在加载预览" />
            <GlassSkeleton variant="circular" size="lg" label="正在加载头像" />
          </>
        )}
      </div>
    )
  }
  if (id === 'table') {
    type TableRow = { id: string; name: string; category: string; status: 'stable' | 'new' }
    const tableData: TableRow[] = [
      { id: '1', name: 'GlassButton', category: '基础', status: 'stable' },
      { id: '2', name: 'GlassCard', category: '基础', status: 'stable' },
      { id: '3', name: 'GlassInput', category: '表单', status: 'stable' },
      { id: '4', name: 'GlassSelect', category: '表单', status: 'stable' },
      { id: '5', name: 'GlassAlert', category: '反馈', status: 'new' },
      { id: '6', name: 'GlassTable', category: '数据展示', status: 'new' },
    ]
    const tableColumns = [
      { key: 'name', title: '组件', dataIndex: 'name' as const, sorter: (a: TableRow, b: TableRow) => a.name.localeCompare(b.name) },
      { key: 'category', title: '分类', dataIndex: 'category' as const },
      {
        key: 'status',
        title: '状态',
        dataIndex: 'status' as const,
        render: (value: unknown) => {
          const status = value as 'stable' | 'new'
          return <GlassTag size="sm" tone={status === 'stable' ? 'success' : 'accent'}>{status === 'stable' ? '稳定' : '新增'}</GlassTag>
        },
      },
    ]
    return (
      <div className="demo-stack">
        <GlassTable
          columns={tableColumns}
          dataSource={tableData}
          rowKey="id"
          rowSelection={{ selectedRowKeys: selectedRows, onChange: (keys: string[]) => setSelectedRows(keys) }}
          pagination={{ pageSize: 4 }}
          size="md"
        />
      </div>
    )
  }
  if (id === 'alert') {
    return (
      <div className="demo-stack">
        {alertOpen ? <GlassAlert tone="info" title="同步提示" closable open={alertOpen} onOpenChange={setAlertOpen}>设置已同步到当前设备。</GlassAlert> : <div><GlassButton onClick={() => setAlertOpen(true)}>恢复提示</GlassButton></div>}
        <GlassAlert tone="success" title="保存成功">所有更改均已保存。</GlassAlert>
        <GlassAlert tone="warning" variant="solid" title="需要确认">该操作会影响公开配置。</GlassAlert>
        <GlassAlert tone="danger" title="无法连接" action={<GlassButton>重试</GlassButton>}>请检查网络连接。</GlassAlert>
        <GlassAlert live="polite" icon={false}>后台检查已经完成。</GlassAlert>
      </div>
    )
  }
  if (id === 'progress') {
    return (
      <div className="demo-stack">
        <GlassProgress label="尚未开始" value={0} size="sm" formatValue={(value) => `${value}%`} />
        <GlassProgress label="上传中" value={46} size="md" formatValue={(value) => `${value}%`} />
        <GlassProgress label="已完成" value={100} tone="success" size="lg" formatValue={(value) => `${value}%`} />
        <GlassProgress label="等待服务器响应" tone="warning" />
        <GlassProgress label="存在失败项目" value={72} tone="danger" />
      </div>
    )
  }
  if (id === 'tooltip') {
    return (
      <div className="demo-stack">
        <div className="demo-row">
          <GlassTooltip content="上方提示，按 Escape 可立即关闭。" placement="top"><GlassButton>上方</GlassButton></GlassTooltip>
          <GlassTooltip content="下方提示" placement="bottom"><GlassButton variant="ghost">下方</GlassButton></GlassTooltip>
          <GlassTooltip content="左侧提示" placement="left"><GlassButton variant="ghost">左侧</GlassButton></GlassTooltip>
          <GlassTooltip content="右侧提示" placement="right"><GlassButton variant="ghost">右侧</GlassButton></GlassTooltip>
        </div>
      </div>
    )
  }
  if (id === 'modal') {
    return (
      <div className="demo-stack">
        <div><GlassButton variant="filled" onClick={() => setModal(true)}>打开 Modal</GlassButton></div>
        <GlassModal isOpen={modal} onOpenChange={setModal} title="确认更改" footer={<GlassButton variant="filled" onClick={() => setModal(false)}>确认</GlassButton>}>
          <p>这是一个可读性优先的模态对话框示例。</p>
        </GlassModal>
      </div>
    )
  }
  if (id === 'sheet') {
    return (
      <div className="demo-stack">
        <div><GlassButton variant="filled" onClick={() => setSheet(true)}>打开 Sheet</GlassButton></div>
        <GlassSheet isOpen={sheet} onOpenChange={setSheet} title="材质策略" footer={<GlassButton variant="filled" onClick={() => setSheet(false)}>完成</GlassButton>}>
          <p>Sheet 用于不离开当前页面的补充信息或设置。</p>
        </GlassSheet>
      </div>
    )
  }
  return null
}

function ProviderStatus() {
  const { theme, reduceTransparency } = useGlass()
  return <><b>当前 Provider 状态</b><p>theme: {theme} · reduceTransparency: {String(reduceTransparency)}</p></>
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
        {MULTI_CASE_IDS.has(doc.id) ? (
          <>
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
            <MultiCaseDemo key={doc.id} id={doc.id} backdrop={backdrop} />
          </>
        ) : (
          <div className="demo-stage">
            <div className="demo-stage-bar">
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
            <div className={join('demo-stage-canvas', `demo-stage-canvas-${backdrop}`)}>
              <Demo key={doc.id} id={doc.id} />
            </div>
          </div>
        )}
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
      <Section title="设计指引">
        <div className="do-dont">
          <p><b>Do</b> 根据背景复杂度选择材质，并在真实主题与降低透明度状态下验证。</p>
          <p><b>Don't</b> 让装饰性玻璃效果取代原生语义、键盘操作或内容可读性。</p>
        </div>
      </Section>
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
            <span>LIVE MATERIAL</span>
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
  return (
    <article className="doc-page">
      <p className="eyebrow">开始使用</p>
      <h1>安装与初始化</h1>
      <p className="lead">导入组件包及其独立 CSS 样式（不强制要求 Tailwind CSS），并使用 GlassProvider 建立主题和透明度策略。</p>
      <Section title="最小示例">
        <Code>{`import { GlassButton, GlassProvider } from "@glassmorphic-ui/react"\nimport "@glassmorphic-ui/react/styles.css"\n\nexport function App() {\n  return <GlassProvider theme="dark"><GlassButton>保存</GlassButton></GlassProvider>\n}`}</Code>
      </Section>
      <Section title="使用提示">
        <ul>
          <li>复杂背景上的阅读容器优先使用 <code>thick</code> 或 <code>solid</code>。</li>
          <li>Modal / Sheet / Select / Dropdown / Tour / Toast 通过 Portal 渲染；SSR 项目请置于客户端边界。</li>
          <li>通过 <code>reduceTransparency</code> 让用户或应用关闭透明效果。</li>
        </ul>
      </Section>
    </article>
  )
}

function Foundations() {
  return (
    <article className="doc-page">
      <p className="eyebrow">设计基础</p>
      <h1>以可读性约束玻璃感</h1>
      <div className="demo-grid">
        {(['thin', 'regular', 'thick', 'bar', 'solid'] as const).map((variant) => (
          <GlassCard key={variant} variant={variant} className="demo-card">
            <b>{variant}</b>
            <span>{variant === 'solid' ? '透明度降级表面' : '语义材质层'}</span>
          </GlassCard>
        ))}
      </div>
      <Section title="材质规则">
        <ul>
          <li>玻璃最多嵌套两层；更深层级使用实色表面。</li>
          <li>动画只改变 transform / opacity，不动画 backdrop-filter。</li>
          <li>降低透明度时，组件以实色表面可靠降级。</li>
        </ul>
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
            <button type="button" className="brand" onClick={() => navigate('home')} aria-label="Glassmorphic UI 首页">glassmorphic-ui</button>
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

        <footer className="site-footer">
          <span>Glassmorphic UI · React + TypeScript 动态玻璃组件库</span>
          <span>支持亮暗主题、降低透明度与减少动效降级</span>
        </footer>
      </GlassToastProvider>
    </GlassProvider>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
