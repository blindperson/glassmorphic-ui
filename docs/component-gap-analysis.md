# Glassmorphic UI 与 Ant Design 组件覆盖度对比

> 对比基准：Ant Design 5.x 官网（[首页](https://ant.design/index-cn)、[组件总览](https://ant.design/components/overview-cn/)）。
> 标记规则：✅ 已有公开组件 / 能力；❌ 尚未实现；🟡 部分能力已实现，但尚未达到完整合同。

## 一、首页与站点能力

| 能力 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| 品牌 Hero + 标语 + CTA | 有 | 有 | ✅ |
| 数据指标展示 | 无 | 有（组件数 / 材质层级 / A11y） | ✅ |
| 赞助商 / 合作伙伴 Logo | 有 | 无 | ❌ |
| 主题定制器 + 多种风格预设 + 实时预览 | 有 | 已上线在线 `ThemeCustomizer`（强调色、饱和度、模糊半径、圆角实时调节与 CSS 导出）+ `⌘K` 全局命令面板 + 3 种预览画布与明暗/降透明切换 | ✅ |
| 组件能力展示区 | 丰富（Dropdown、Steps、Progress、QRCode、表单等） | 首页精选 + `/showcase` 真实场景模板 + 54 个组件页（59 个公开 API）多场景 DemoCase + 交互属性调节面板 | ✅ |
| 设计语言 / 生态资源入口 | 有 | 已有设计基础入口，缺生态资源专区 | 🟡 |
| 组件搜索 | 有 | 侧栏支持输入、标题/描述过滤、清空与空态 | ✅ |
| 多语言切换 | 有 | 无 | ❌ |
| 页脚 / 社交媒体 | 有 | 未体现 | ❌ |

## 二、组件覆盖度总览

Ant Design 组件约 70+ 个，Glassmorphic UI 当前公开 API **59 个**（57 个组件 + 2 个 Hook，对应 54 个组件文档页）。

| Ant Design 分类 | Ant Design 数量 | Glassmorphic UI 已有 | 覆盖率 |
|---|---:|---:|---:|
| 通用 | 4 | 3（Button、Text、Tag） | 75% |
| 布局 | 7 | 2（Divider、Space） | 29% |
| 导航 | 7 | 5（Breadcrumb、Dropdown、Menu、Steps、Tabs） | 71% |
| 数据录入 | 18 | 8（Input、Checkbox、Radio、Select、Slider、Switch、ColorPicker、Upload） | 44% |
| 数据展示 | 21 | 9（Badge、Card、Empty、List、QRCode、Table、Tag、Tooltip、Tour） | 43% |
| 反馈 | 12 | 7（Alert、Modal、Progress、Skeleton、Sheet→Drawer、Toast→Message、Watermark） | 58% |
| 其他 | 5 | 3（Dock、Provider、useGlass） | 60% |
| 重型组件 | 6 | 0 | 0% |

分类覆盖按 Ant 对照能力计，跨分类复用不用于公开 API 去重统计。

## 三、按分类明细

### 通用 General

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| Button 按钮 | `Button` | `GlassButton` | ✅ |
| FloatButton 悬浮按钮 | `FloatButton` | `GlassFloatButton` / `GlassFloatButtonGroup` | ✅ |
| Icon 图标 | `Icon` | — | ❌ |
| Typography 排版 | `Typography` | `GlassText` | ✅ |

### 布局 Layout

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| Divider 分割线 | `Divider` | `GlassDivider`（本期新增） | ✅ |
| Flex 弹性布局 | `Flex` | — | ❌ |
| Grid 栅格 | `Grid` | — | ❌ |
| Layout 布局 | `Layout` | — | ❌ |
| Masonry 瀑布流 | `Masonry` | — | ❌ |
| Space 间距 | `Space` | `GlassSpace`（本期新增） | ✅ |
| Splitter 分隔面板 | `Splitter` | — | ❌ |

### 导航 Navigation

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| Anchor 锚点 | `Anchor` | — | ❌ |
| Breadcrumb 面包屑 | `Breadcrumb` | `GlassBreadcrumb` | ✅ |
| Dropdown 下拉菜单 | `Dropdown` | `GlassDropdown` | ✅ |
| Menu 导航菜单 | `Menu` | `GlassMenu` | ✅ |
| Pagination 分页 | `Pagination` | `GlassPagination` | ✅ |
| Steps 步骤条 | `Steps` | `GlassSteps` | ✅ |
| Tabs 标签页 | `Tabs` | `GlassTabs` | ✅ |
| （特色）快捷操作栏 | — | `GlassDock` | ✅ |

### 数据录入 Data Entry

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| AutoComplete 自动完成 | `AutoComplete` | — | ❌ |
| Cascader 级联选择 | `Cascader` | — | ❌ |
| Checkbox 多选框 | `Checkbox` | `GlassCheckbox`（本期新增） | ✅ |
| ColorPicker 颜色选择器 | `ColorPicker` | `GlassColorPicker` | ✅ |
| DatePicker 日期选择框 | `DatePicker` | `GlassDatePicker` | ✅ |
| Form 表单 | `Form` | — | ❌ |
| Input 输入框 | `Input` | `GlassInput` | ✅ |
| InputNumber 数字输入框 | `InputNumber` | `GlassInputNumber` | ✅ |
| Mentions 提及 | `Mentions` | — | ❌ |
| Radio 单选框 | `Radio` | `GlassRadio`（本期新增） | ✅ |
| Rate 评分 | `Rate` | — | ❌ |
| Select 选择器 | `Select` | `GlassSelect`（本期新增） | ✅ |
| Slider 滑动输入条 | `Slider` | `GlassSlider`（本期新增） | ✅ |
| Switch 开关 | `Switch` | `GlassSwitch`（本期新增） | ✅ |
| TimePicker 时间选择框 | `TimePicker` | — | ❌ |
| Transfer 穿梭框 | `Transfer` | — | ❌ |
| TreeSelect 树选择 | `TreeSelect` | — | ❌ |
| Upload 上传 | `Upload` | `GlassUpload` | ✅ |

### 数据展示 Data Display

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| Avatar 头像 | `Avatar` | `GlassAvatar` / `GlassAvatarGroup` | ✅ |
| Badge 徽标数 | `Badge` | `GlassBadge` | ✅ |
| Calendar 日历 | `Calendar` | — | ❌ |
| Card 卡片 | `Card` | `GlassCard` | ✅ |
| Carousel 走马灯 | `Carousel` | — | ❌ |
| Collapse 折叠面板 | `Collapse` | `GlassCollapse` | ✅ |
| Descriptions 描述列表 | `Descriptions` | `GlassDescriptions` | ✅ |
| Empty 空状态 | `Empty` | `GlassEmpty` | ✅ |
| Image 图片 | `Image` | `GlassImage` | ✅ |
| List 列表 | `List` | `GlassList` | ✅ |
| Popover 气泡卡片 | `Popover` | `GlassPopover` | ✅ |
| QRCode 二维码 | `QRCode` | `GlassQRCode` | ✅ |
| Segmented 分段控制器 | `Segmented` | `GlassSegmented` | ✅ |
| Statistic 统计数值 | `Statistic` | `GlassStatistic` | ✅ |
| Table 表格 | `Table` | `GlassTable`（本期新增） | ✅ |
| Tag 标签 | `Tag` | `GlassTag` | ✅ |
| Timeline 时间轴 | `Timeline` | `GlassTimeline` | ✅ |
| Tooltip 文字提示 | `Tooltip` | `GlassTooltip` | ✅ |
| Tour 漫游式引导 | `Tour` | `GlassTour` | ✅ |
| Tree 树形控件 | `Tree` | — | ❌ |

### 反馈 Feedback

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| Alert 警告提示 | `Alert` | `GlassAlert`（本期新增） | ✅ |
| Drawer 抽屉 | `Drawer` | `GlassSheet`（右侧/底部面板） | ✅ |
| Message 全局提示 | `Message` | `GlassToastProvider` / `useGlassToast` | ✅ |
| Modal 对话框 | `Modal` | `GlassModal` | ✅ |
| Notification 通知提醒框 | `Notification` | `GlassNotification` | ✅ |
| Popconfirm 气泡确认框 | `Popconfirm` | `GlassPopconfirm` | ✅ |
| Progress 进度条 | `Progress` | `GlassProgress`（本期新增） | ✅ |
| Result 结果 | `Result` | `GlassResult` | ✅ |
| Skeleton 骨架屏 | `Skeleton` | `GlassSkeleton`（本期新增） | ✅ |
| Spin 加载中 | `Spin` | `GlassSpin` | ✅ |
| Watermark 水印 | `Watermark` | `GlassWatermark` | ✅ |

### 其他 Other

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| Affix 固钉 | `Affix` | — | ❌ |
| App 包裹组件 | `App` | — | ❌ |
| BorderBeam 边框流光 | `BorderBeam` | — | ❌ |
| ConfigProvider 全局化配置 | `ConfigProvider` | `GlassProvider` | ✅ |
| Util 工具类 | `Util` | `useGlass` | ✅ |

### 重型组件 ProComponents

| 组件 | Ant Design | Glassmorphic UI | 状态 |
|---|---|---|---|
| ProLayout 高级布局 | `ProLayout` | — | ❌ |
| ProForm 高级表单 | `ProForm` | — | ❌ |
| ProTable 高级表格 | `ProTable` | — | ❌ |
| ProDescriptions 高级定义列表 | `ProDescriptions` | — | ❌ |
| ProList 高级列表 | `ProList` | — | ❌ |
| EditableProTable 可编辑表格 | `EditableProTable` | — | ❌ |

## 四、建议优先级

### 本期已完成
- `GlassSwitch`
- `GlassCheckbox`
- `GlassSelect`
- `GlassRadio`
- `GlassSlider`
- `GlassSpace`
- `GlassDivider`
- `GlassAlert`
- `GlassProgress`
- `GlassBadge`
- `GlassEmpty`
- `GlassSkeleton`
- `GlassToastProvider` / `useGlassToast`
- `GlassTable`

### Phase 1：已完成
1. ✅ `GlassRadio` — 单选框
2. ✅ `GlassSlider` — 滑块
3. ✅ `GlassSpace` / `GlassDivider` — 布局间距

### Phase 2：已完成
4. ✅ `GlassAlert`
5. ✅ `GlassToastProvider` / `useGlassToast` — 全局提示 / Message 等价物
6. ✅ `GlassProgress`
7. ✅ `GlassBadge`
8. ✅ `GlassEmpty`
9. ✅ `GlassSkeleton`

### Phase 3：导航与复杂组件
10. ✅ `GlassDropdown`
11. ✅ `GlassMenu`
12. ✅ `GlassSteps`
13. ✅ `GlassBreadcrumb`
14. ✅ `GlassTable`
15. ✅ `GlassList`

### Phase 4：高级 / 特色组件
16. ✅ `GlassColorPicker`（非常贴合玻璃拟态主题）
17. ✅ `GlassUpload`
18. ✅ `GlassQRCode`
19. ✅ `GlassTour`
20. ✅ `GlassWatermark`

## 五、非组件能力缺口

| 能力 | 状态 | 备注 |
|---|---|---|
| 组件搜索 | ✅ | 侧栏支持输入、标题/描述过滤、清空与空态 |
| 主题编辑器 / 实时切换 | 🟡 | 已有 light/dark、3 种背景与降低透明度实时预览；缺 Token 级编辑器 |
| 组件详情页统一合同 | ✅ | 35 个组件与 2 个 Hook 均统一提供导入、Live Demo、API、无障碍与设计指引 |
| 视觉回归 / Playwright 截图基线 | ❌ | 尚未建立浏览器截图基线与自动化视觉回归 |
| 多语言文档 | ❌ | 中文优先即可 |
| npm 公开发布 | ❌ | M4 决策 |
