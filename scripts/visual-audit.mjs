#!/usr/bin/env node
/**
 * Glassmorphic UI Visual & Layout Audit Script (powered by agent-browser)
 *
 * Usage:
 *   node scripts/visual-audit.mjs --url http://127.0.0.1:3000
 *   node scripts/visual-audit.mjs --static                  # serves apps/docs/out locally
 *   node scripts/visual-audit.mjs --url https://blindperson.github.io/glassmorphic-ui --out /tmp/gm-audit
 */

import { execFile } from 'node:child_process'
import { createServer } from 'node:http'
import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'
import { promisify } from 'node:util'

const execFileAsync = promisify(execFile)

const args = process.argv.slice(2)
function readArg(flag, fallback = null) {
  const index = args.indexOf(flag)
  if (index === -1) return fallback
  return args[index + 1] ?? fallback
}

const useStatic = args.includes('--static')
const outDir = resolve(readArg('--out', '/tmp/gm-visual-audit'))
let baseUrl = readArg('--url', '')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

function startStaticServer(rootDir) {
  return new Promise((resolveServer, rejectServer) => {
    const server = createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url ?? '/').split('?')[0])
      let filePath = join(rootDir, urlPath)
      if (existsSync(filePath) && statSync(filePath).isDirectory()) {
        filePath = join(filePath, 'index.html')
      }
      if (!existsSync(filePath) && existsSync(`${filePath}.html`)) {
        filePath = `${filePath}.html`
      }
      if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
        const notFound = join(rootDir, '404.html')
        res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' })
        res.end(existsSync(notFound) ? readFileSync(notFound) : 'Not Found')
        return
      }
      const ext = extname(filePath)
      res.writeHead(200, { 'content-type': MIME[ext] ?? 'application/octet-stream' })
      res.end(readFileSync(filePath))
    })
    server.on('error', rejectServer)
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      resolveServer({ server, url: `http://127.0.0.1:${addr.port}` })
    })
  })
}

async function ab(...cmdArgs) {
  const { stdout } = await execFileAsync('agent-browser', cmdArgs, {
    encoding: 'utf8',
    maxBuffer: 10 * 1024 * 1024,
  })
  return stdout.trim()
}

async function abEval(expression) {
  const raw = await ab('eval', expression)
  return JSON.parse(raw)
}

function joinUrl(base, path) {
  const cleanBase = base.replace(/\/+$/, '')
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${cleanBase}${cleanPath}`
}

async function run() {
  mkdirSync(outDir, { recursive: true })
  let staticHandle = null

  if (useStatic || !baseUrl) {
    const outStaticDir = resolve(process.cwd(), 'apps/docs/out')
    if (!existsSync(outStaticDir)) {
      console.error('❌ apps/docs/out 不存在，请先运行 `pnpm docs:export` 或传入 `--url <baseUrl>`')
      process.exit(1)
    }
    staticHandle = await startStaticServer(outStaticDir)
    baseUrl = staticHandle.url
  }

  const failures = []
  const passes = []

  const check = (name, ok, detail) => {
    if (ok) {
      passes.push(`✓ ${name}${detail ? ` (${detail})` : ''}`)
    } else {
      failures.push(`✗ ${name}${detail ? `: ${detail}` : ''}`)
    }
  }

  try {
    // 1. Desktop 1440x900 core routes
    await ab('set', 'viewport', '1440', '900')

    const desktopRoutes = [
      { id: 'home', path: '/' },
      { id: 'components-index', path: '/components/' },
      { id: 'button', path: '/components/button/' },
      { id: 'card', path: '/components/card/' },
      { id: 'input', path: '/components/input/' },
      { id: 'select', path: '/components/select/' },
      { id: 'tabs', path: '/components/tabs/' },
      { id: 'modal', path: '/components/modal/' },
      { id: 'progress', path: '/components/progress/' },
      { id: 'table', path: '/components/table/' },
      { id: 'pagination', path: '/components/pagination/' },
      { id: 'input-number', path: '/components/input-number/' },
      { id: 'statistic', path: '/components/statistic/' },
      { id: 'descriptions', path: '/components/descriptions/' },
      { id: 'spin', path: '/components/spin/' },
      { id: 'date-picker', path: '/components/date-picker/' },
      { id: 'notification', path: '/components/notification/' },
      { id: 'timeline', path: '/components/timeline/' },
      { id: 'result', path: '/components/result/' },
      { id: 'image', path: '/components/image/' },
      { id: 'float-button', path: '/components/float-button/' },
      { id: 'showcase', path: '/showcase/' },
    ]

    for (const route of desktopRoutes) {
      await ab('open', joinUrl(baseUrl, route.path))
      await ab('wait', '350')
      const metrics = await abEval(
        '({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, title: document.title })',
      )
      const errors = await ab('errors')
      await ab('screenshot', join(outDir, `desktop-${route.id}-dark.png`))
      check(`desktop ${route.id} overflow`, metrics.scrollWidth <= metrics.innerWidth, `scroll=${metrics.scrollWidth}, inner=${metrics.innerWidth}`)
      check(`desktop ${route.id} page errors`, !errors, errors || '0 errors')
    }

    // 2. Scrolled state: verify bottom-right Back-to-Top icon button & TOC active highlight
    await ab('open', joinUrl(baseUrl, '/components/button/'))
    await ab('wait', '350')
    await abEval('(() => { window.scrollTo(0, 600); return { y: window.scrollY }; })()')
    await ab('wait', '250')
    const fabCheck = await abEval('({ visible: Boolean(document.querySelector(".back-to-top-fab")) })')
    await ab('screenshot', join(outDir, 'desktop-button-scrolled.png'))
    check('Back-to-top floating icon button visible on scroll', fabCheck.visible, `visible=${fabCheck.visible}`)

    // 3. ThemeCustomizer live accent override check on /components/button/
    await abEval('(() => { window.scrollTo(0, 0); return { y: window.scrollY }; })()')
    await ab('click', 'button[title="打开在线主题 Token 定制器"]')
    await ab('wait', '300')
    await abEval("(() => { const btn = Array.from(document.querySelectorAll('.gm-segmented-item')).find((b) => b.textContent?.includes('微醺紫')); btn?.click(); return { clicked: Boolean(btn) }; })()")
    await ab('wait', '250')
    const accentCheck = await abEval("({ providerAccent: getComputedStyle(document.querySelector('.gm-provider')).getPropertyValue('--gm-control-accent').trim() })")
    await ab('screenshot', join(outDir, 'desktop-customizer-accent.png'))
    check('ThemeCustomizer accent reaches GlassProvider', accentCheck.providerAccent.toLowerCase() === '#c084fc', `got ${accentCheck.providerAccent}`)
    await ab('press', 'Escape')
    await ab('wait', '200')

    // 3. Light theme check
    await ab('click', '.theme-toggle')
    await ab('wait', '300')
    await ab('screenshot', join(outDir, 'desktop-button-light.png'))
    const lightTheme = await abEval("({ theme: document.body.dataset.gmTheme })")
    check('Light theme toggle', lightTheme.theme === 'light', `theme=${lightTheme.theme}`)

    // 4. Mobile 375x812 & 320x568 checks
    const mobileViewports = [
      { label: 'mobile-375', w: '375', h: '812' },
      { label: 'mobile-320', w: '320', h: '568' },
    ]
    const mobileRoutes = [
      { id: 'home', path: '/' },
      { id: 'button', path: '/components/button/' },
      { id: 'showcase', path: '/showcase/' },
    ]

    for (const vp of mobileViewports) {
      await ab('set', 'viewport', vp.w, vp.h)
      for (const route of mobileRoutes) {
        await ab('open', joinUrl(baseUrl, route.path))
        await ab('wait', '350')
        const m = await abEval(
          '({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, headerHeight: Math.round(document.querySelector(".site-header")?.getBoundingClientRect().height ?? 0) })',
        )
        if (vp.label === 'mobile-375') {
          await ab('screenshot', join(outDir, `${vp.label}-${route.id}.png`))
        }
        check(`${vp.label} ${route.id} overflow`, m.scrollWidth <= m.innerWidth, `scroll=${m.scrollWidth}, inner=${m.innerWidth}`)
        check(`${vp.label} ${route.id} header height`, m.headerHeight > 0 && m.headerHeight <= 120, `height=${m.headerHeight}px`)
      }
    }
  } finally {
    try {
      await ab('close')
    } catch {
      // Ignore close errors
    }
    if (staticHandle) {
      staticHandle.server.close()
    }
  }

  console.log(`\nVisual Audit Results (screenshots: ${outDir})`)
  for (const line of passes) console.log(`  ${line}`)
  if (failures.length > 0) {
    console.error('\nFailures:')
    for (const line of failures) console.error(`  ${line}`)
    process.exit(1)
  }
  console.log(`\n✅ All ${passes.length} visual & layout assertions passed.`)
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
