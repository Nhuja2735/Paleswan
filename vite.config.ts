import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// Pulls in vite-react-ssg's `ssgOptions` augmentation of Vite's UserConfig.
import type {} from 'vite-react-ssg'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    // The Next.js footer was statically rendered, so its copyright year was frozen at build time.
    // Doing the same here keeps the prerendered HTML and the hydrated client output identical.
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  ssgOptions: {
    entry: 'src/main.tsx',
    // /about -> dist/about/index.html
    dirStyle: 'nested',
  },
})
