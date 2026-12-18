import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: false,
    setupFiles: ['./packages/react/test/setup.ts'],
    css: true,
    include: ['packages/react/test/**/*.test.{ts,tsx}'],
    restoreMocks: true,
  },
})
