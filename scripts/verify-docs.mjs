import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const indexSource = fs.readFileSync(path.join(root, 'packages/react/src/index.ts'), 'utf8')
const docsDataSource = fs.readFileSync(path.join(root, 'apps/docs/src/data/components.ts'), 'utf8')
const componentPageSource = fs.readFileSync(path.join(root, 'apps/docs/src/views/ComponentPage.tsx'), 'utf8')
const testDir = path.join(root, 'packages/react/test')

// 1. Parse all value exports from packages/react/src/index.ts
const publicExports = new Set()
for (const match of indexSource.matchAll(/^export\s+\{([^}]+)\}\s+from\s+/gm)) {
  for (const part of match[1].split(',')) {
    const cleaned = part.trim().split(/\s+as\s+/).pop()?.trim()
    if (cleaned) publicExports.add(cleaned)
  }
}

// 2. Parse documented importName symbols & doc ids from apps/docs/src/data/components.ts
const documentedSymbols = new Set()
for (const match of docsDataSource.matchAll(/importName:\s*'([^']+)'/g)) {
  for (const name of match[1].split(',')) {
    const trimmed = name.trim()
    if (trimmed) documentedSymbols.add(trimmed)
  }
}

const docIds = []
for (const match of docsDataSource.matchAll(/\{\s*id:\s*'([^']+)'/g)) {
  docIds.push(match[1])
}

// 3. Parse Demo dispatches from apps/docs/src/views/ComponentPage.tsx
const demoDispatches = new Set()
for (const match of componentPageSource.matchAll(/id\s*===\s*'([^']+)'/g)) {
  demoDispatches.add(match[1])
}

// 4. Read all test files under packages/react/test/*.test.tsx
const testFiles = fs.readdirSync(testDir).filter((file) => file.endsWith('.test.tsx') || file.endsWith('.test.ts'))
const combinedTests = testFiles.map((file) => fs.readFileSync(path.join(testDir, file), 'utf8')).join('\n')

const errors = []

for (const symbol of publicExports) {
  if (!documentedSymbols.has(symbol)) {
    errors.push(`Missing docs entry in apps/docs/src/data/components.ts for public export: ${symbol}`)
  }
  const symbolRegex = new RegExp(`\\b${symbol}\\b`)
  if (!symbolRegex.test(combinedTests)) {
    errors.push(`Missing unit test reference in packages/react/test/ for public export: ${symbol}`)
  }
}

for (const id of docIds) {
  if (!demoDispatches.has(id)) {
    errors.push(`Missing Live Demo dispatch in apps/docs/src/views/ComponentPage.tsx for doc id: '${id}'`)
  }
}

if (errors.length > 0) {
  console.error('❌ API / Docs / Test consistency check failed:\n')
  for (const err of errors) console.error(`  - ${err}`)
  process.exit(1)
}

console.log(
  `✓ API / Docs / Test check passed: ${publicExports.size} public exports, ${docIds.length} doc pages, ${testFiles.length} test suites.`,
)
