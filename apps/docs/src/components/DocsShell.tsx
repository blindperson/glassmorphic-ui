'use client'

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  GlassCommandPalette,
  GlassFloatButton,
  GlassProvider,
  GlassSheet,
  GlassToastProvider,
  type GlassCommandItem,
  type GlassTheme,
} from '@glassmorphic-ui/react'
import {
  CATEGORIES,
  componentDocs,
  componentHref,
  type ComponentDoc,
  type ComponentId,
} from '../data/components'
import { join, type StageBackdrop } from '../demos/shared'
import { withBasePath } from '../lib/paths'
import { DEFAULT_THEME_CONFIG, ThemeCustomizer, type ThemeCustomConfig } from './ThemeCustomizer'

const BACKDROP_STORAGE_KEY = 'gm-docs-stage-backdrop'

type DocsBackdropContextValue = {
  userBackdrop: StageBackdrop | null
  setBackdrop: (next: StageBackdrop) => void
}

const DocsBackdropContext = createContext<DocsBackdropContextValue>({
  userBackdrop: null,
  setBackdrop: () => {},
})

export function useDocsBackdrop(defaultBackdrop: StageBackdrop): [StageBackdrop, (next: StageBackdrop) => void] {
  const { userBackdrop, setBackdrop } = useContext(DocsBackdropContext)
  return [userBackdrop ?? defaultBackdrop, setBackdrop]
}

function SidebarContent({
  searchQuery,
  setSearchQuery,
  filteredDocs,
  activeId,
  collapsed,
  onSelect,
}: {
  searchQuery: string
  setSearchQuery: (value: string) => void
  filteredDocs: ComponentDoc[]
  activeId?: string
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
      <Link href={componentHref()} className="sidebar-all" onClick={onSelect}>
        {collapsed ? '全部' : '全部组件'}
      </Link>
      {CATEGORIES.map((category) => {
        const items = filteredDocs.filter((item) => item.category === category)
        if (items.length === 0) return null
        return (
          <div key={category}>
            <h2>{category}</h2>
            {items.map((item) => (
              <Link
                key={item.id}
                href={componentHref(item.id)}
                className={activeId === item.id ? 'active' : undefined}
                onClick={onSelect}
                title={item.description}
              >
                {collapsed ? item.title.replace('Glass', '') : item.title}
              </Link>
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

export function DocsShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || '/'
  const router = useRouter()
  const [siteTheme, setSiteTheme] = useState<GlassTheme>('dark')
  const [siteReduceTransparency, setSiteReduceTransparency] = useState(false)
  const [userBackdrop, setUserBackdrop] = useState<StageBackdrop | null>(null)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false)
  const [cmdOpen, setCmdOpen] = useState(false)
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const [themeConfig, setThemeConfig] = useState<ThemeCustomConfig>(DEFAULT_THEME_CONFIG)
  const [searchQuery, setSearchQuery] = useState('')
  const [showBackTop, setShowBackTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 240)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' })
  }

  const isHome = pathname === '/'
  const isComponentArea = pathname === '/components' || pathname.startsWith('/components/')
  const activeComponentId = pathname.startsWith('/components/')
    ? (pathname.slice('/components/'.length).split('/')[0] as ComponentId)
    : undefined

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(BACKDROP_STORAGE_KEY)
      if (raw === 'checker' || raw === 'plain' || raw === 'vibrant') {
        setUserBackdrop(raw)
      }
    } catch {
      // Ignore storage access errors
    }
  }, [])

  useEffect(() => {
    document.body.dataset.gmTheme = siteTheme
  }, [siteTheme])

  const setBackdrop = (next: StageBackdrop) => {
    setUserBackdrop(next)
    try {
      window.localStorage.setItem(BACKDROP_STORAGE_KEY, next)
    } catch {
      // Ignore storage write errors
    }
  }

  const backdropContextValue = useMemo(
    () => ({ userBackdrop, setBackdrop }),
    [userBackdrop],
  )

  const filteredDocs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return componentDocs
    return componentDocs.filter((item) => item.title.toLowerCase().includes(query) || item.description.toLowerCase().includes(query))
  }, [searchQuery])

  const commandItems = useMemo<GlassCommandItem[]>(() => {
    const quickActions: GlassCommandItem[] = [
      {
        key: 'action-theme',
        group: '快捷操作',
        label: siteTheme === 'dark' ? '切换为浅色主题（Light）' : '切换为深色主题（Dark）',
        description: '实时切换站点明暗外观',
        icon: siteTheme === 'dark' ? '☀' : '☾',
        keywords: ['theme', 'light', 'dark', '主题', '明暗'],
        onSelect: () => setSiteTheme((c) => (c === 'dark' ? 'light' : 'dark')),
      },
      {
        key: 'action-reduce',
        group: '快捷操作',
        label: siteReduceTransparency ? '恢复透明玻璃效果' : '开启降低透明度（实色降级）',
        description: '验证组件在关闭透明与模糊时的可读性',
        icon: '◐',
        keywords: ['transparency', 'solid', '降级', '实色', '透明'],
        onSelect: () => setSiteReduceTransparency((v) => !v),
      },
      {
        key: 'action-customizer',
        group: '快捷操作',
        label: '打开主题 Token 定制器',
        description: '实时调节强调色、模糊半径、饱和度与圆角并导出 CSS',
        icon: '🎨',
        keywords: ['token', 'css', 'theme', '定制', '主题'],
        onSelect: () => setCustomizerOpen(true),
      },
    ]

    const pageItems: GlassCommandItem[] = [
      { key: 'page-home', group: '文档页面', label: '首页', description: 'Glassmorphic UI 概览', icon: '⌂', onSelect: () => router.push('/') },
      { key: 'page-start', group: '文档页面', label: '开始使用', description: '安装与初始化指南', icon: '→', onSelect: () => router.push('/getting-started') },
      { key: 'page-foundations', group: '文档页面', label: '设计基础', description: '五档材质、语义 Token 与材质红线', icon: '◈', onSelect: () => router.push('/foundations') },
      { key: 'page-showcase', group: '文档页面', label: '场景模板', description: 'SaaS 控制台与工作区设置中心范例', icon: '⊞', onSelect: () => router.push('/showcase') },
      { key: 'page-playground', group: '文档页面', label: 'Playground', description: '多背景材质实验场', icon: '✦', onSelect: () => router.push('/playground') },
      { key: 'page-a11y', group: '文档页面', label: '无障碍', description: '键盘总表与无障碍基线', icon: '♿', onSelect: () => router.push('/accessibility') },
    ]

    const compItems: GlassCommandItem[] = componentDocs.map((item) => ({
      key: `comp-${item.id}`,
      group: `组件 · ${item.category}`,
      label: item.title,
      description: item.description,
      keywords: [item.id, item.category],
      onSelect: () => router.push(componentHref(item.id)),
    }))

    return [...quickActions, ...pageItems, ...compItems]
  }, [router, siteTheme, siteReduceTransparency])

  return (
    <GlassProvider theme={siteTheme} reduceTransparency={siteReduceTransparency} className="site">
      <GlassToastProvider>
        <DocsBackdropContext.Provider value={backdropContextValue}>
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
                  <span aria-hidden="true">☰</span>
                  <span className="mobile-menu-label">目录</span>
                </button>
              )}
              <Link href="/" className="brand" aria-label="Glassmorphic UI 首页">
                <img src={withBasePath('/brand/glassmorphic-ui-logo.svg')} alt="" width={28} height={28} className="brand-logo" />
                <span>glassmorphic-ui</span>
              </Link>
            </div>
            <div className="site-header-end">
              <nav aria-label="主导航">
                <Link href="/getting-started" className={pathname === '/getting-started' ? 'active' : undefined}>开始使用</Link>
                <Link href="/foundations" className={pathname === '/foundations' ? 'active' : undefined}>设计基础</Link>
                <Link href="/components" className={isComponentArea ? 'active' : undefined}>组件</Link>
                <Link href="/showcase" className={pathname === '/showcase' ? 'active' : undefined}>场景模板</Link>
                <Link href="/playground" className={pathname === '/playground' ? 'active' : undefined}>Playground</Link>
                <Link href="/accessibility" className={pathname === '/accessibility' ? 'active' : undefined}>无障碍</Link>
              </nav>
              <div className="header-controls">
                <button
                  type="button"
                  className="header-icon-btn header-cmd-btn"
                  onClick={() => setCmdOpen(true)}
                  aria-label="打开全局命令搜索（⌘K）"
                  title="全局命令搜索（⌘K）"
                >
                  <span className="header-btn-icon" aria-hidden="true">⌕</span>
                  <span className="header-btn-label">搜索</span>
                  <kbd className="header-kbd">⌘K</kbd>
                </button>
                <button
                  type="button"
                  className="header-icon-btn"
                  aria-pressed={customizerOpen}
                  aria-label="打开在线主题 Token 定制器"
                  onClick={() => setCustomizerOpen(true)}
                  title="打开在线主题 Token 定制器"
                >
                  <span className="header-btn-icon" aria-hidden="true">◈</span>
                  <span className="header-btn-label">主题定制</span>
                </button>
                <button
                  type="button"
                  className="header-icon-btn"
                  aria-pressed={siteReduceTransparency}
                  aria-label={siteReduceTransparency ? '切换为透明玻璃模式' : '切换为实色降级模式'}
                  onClick={() => setSiteReduceTransparency((v) => !v)}
                  title="切换全局降低透明度降级效果"
                >
                  <span className="header-btn-icon" aria-hidden="true">◐</span>
                  <span className="header-btn-label">{siteReduceTransparency ? '实色降级' : '透明玻璃'}</span>
                </button>
                <ThemeToggle theme={siteTheme} onToggle={() => setSiteTheme((c) => (c === 'dark' ? 'light' : 'dark'))} />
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
                  activeId={activeComponentId}
                  collapsed={sidebarCollapsed}
                />
              </aside>
              <main id="main-content" tabIndex={-1}>{children}</main>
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
                    activeId={activeComponentId}
                    onSelect={() => setMobileDrawerOpen(false)}
                  />
                </div>
              </GlassSheet>
            </div>
          ) : (
            <main id="main-content" tabIndex={-1} className={isHome ? 'home-main' : 'standalone-main'}>{children}</main>
          )}

          <footer className="site-footer">
            <span className="site-footer-brand">
              <img src={withBasePath('/brand/glassmorphic-ui-logo.svg')} alt="" width={20} height={20} className="site-footer-logo" />
              Glassmorphic UI · React + TypeScript 动态玻璃组件库
            </span>
            <span>支持亮暗主题、降低透明度与减少动效降级</span>
          </footer>

          <GlassCommandPalette
            isOpen={cmdOpen}
            onOpenChange={setCmdOpen}
            items={commandItems}
            placeholder={`搜索 ${componentDocs.length} 个组件、页面或快捷操作…`}
          />

          <ThemeCustomizer
            isOpen={customizerOpen}
            onOpenChange={setCustomizerOpen}
            config={themeConfig}
            onChange={setThemeConfig}
          />

          {showBackTop && (
            <GlassFloatButton
              position="fixed"
              offset={{ right: 24, bottom: 24 }}
              shape="circle"
              variant="tinted"
              label="返回顶部"
              className="back-to-top-fab"
              onClick={scrollToTop}
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 19V5" />
                  <path d="m5 12 7-7 7 7" />
                </svg>
              }
            />
          )}
        </DocsBackdropContext.Provider>
      </GlassToastProvider>
    </GlassProvider>
  )
}
