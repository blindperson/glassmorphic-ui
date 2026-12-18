import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const workspaceRoot = path.resolve(__dirname, '../..')

export default defineConfig(({ command }) => ({
  plugins: [react(), tailwindcss()],
  resolve: command === 'serve'
    ? {
        alias: [
          {
            find: '@glassmorphic-ui/react/styles.css',
            replacement: path.resolve(workspaceRoot, 'packages/react/src/styles.css'),
          },
          {
            find: '@glassmorphic-ui/react',
            replacement: path.resolve(workspaceRoot, 'packages/react/src/index.ts'),
          },
          {
            find: '@glassmorphic-ui/tokens/css',
            replacement: path.resolve(workspaceRoot, 'packages/tokens/tokens.css'),
          },
          {
            find: '@glassmorphic-ui/tailwind-plugin/css',
            replacement: path.resolve(workspaceRoot, 'packages/tailwind-plugin/glassmorphic.css'),
          },
        ],
      }
    : undefined,
  server: {
    fs: {
      allow: [workspaceRoot],
    },
  },
}))
