import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pkgRoot = path.resolve(__dirname, '..')
const srcDir = path.join(pkgRoot, 'src')
const distDir = path.join(pkgRoot, 'dist')

fs.mkdirSync(distDir, { recursive: true })

const tokensCss = fs.readFileSync(path.join(srcDir, 'theme/tokens.css'), 'utf8')
const tailwindCss = fs.readFileSync(path.join(srcDir, 'theme/tailwind.css'), 'utf8')
const baseCss = fs.readFileSync(path.join(srcDir, 'styles/base.css'), 'utf8')
const degradationCss = fs.readFileSync(path.join(srcDir, 'styles/degradation.css'), 'utf8')

const componentsRoot = path.join(srcDir, 'components')
const componentFolders = fs
  .readdirSync(componentsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

const componentStyles = []
for (const folder of componentFolders) {
  const styleFile = path.join(componentsRoot, folder, 'style.css')
  if (fs.existsSync(styleFile)) {
    componentStyles.push(fs.readFileSync(styleFile, 'utf8').trim())
  }
}

const bundle = [
  '/** @glassmorphic-ui/react — standalone component stylesheet (generated at build time) */',
  tokensCss.trim(),
  baseCss.trim(),
  ...componentStyles,
  degradationCss.trim(),
  '',
].join('\n\n')

fs.writeFileSync(path.join(distDir, 'styles.css'), bundle)
fs.writeFileSync(path.join(distDir, 'tokens.css'), tokensCss)
fs.writeFileSync(path.join(distDir, 'tailwind.css'), tailwindCss)

console.log(
  `✓ Built dist/styles.css (${componentStyles.length} component stylesheets), dist/tokens.css, dist/tailwind.css`,
)
