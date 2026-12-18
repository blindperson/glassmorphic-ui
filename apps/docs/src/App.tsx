import { useEffect, useMemo, useState } from 'react'
import { GlassProvider, GlassSheet, GlassToastProvider, type GlassTheme } from '@glassmorphic-ui/react'
import {
  CATEGORIES,
  componentDocs,
  navigate,
  navigateComponent,
  useRoute,
  type ComponentDoc,
  type ComponentId,
} from './data/components'
import { join, type StageBackdrop } from './demos/shared'
import { Home } from './pages/Home'
import { GettingStarted } from './pages/GettingStarted'
import { Foundations } from './pages/Foundations'
import { ComponentsIndex } from './pages/ComponentsIndex'
import { ComponentPage } from './pages/ComponentPage'
import { Accessibility } from './pages/Accessibility'
import { Playground } from './pages/Playground'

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

export function App() {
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

  const toggleTheme = () => setSiteTheme((current) => (current === 'dark' ? 'light' : 'dark'))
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

        <footer className="site-footer">
          <span className="site-footer-brand">
            <img src="/brand/glassmorphic-ui-logo.svg" alt="" width={20} height={20} className="site-footer-logo" />
            Glassmorphic UI · React + TypeScript 动态玻璃组件库
          </span>
          <span>支持亮暗主题、降低透明度与减少动效降级</span>
        </footer>
      </GlassToastProvider>
    </GlassProvider>
  )
}
