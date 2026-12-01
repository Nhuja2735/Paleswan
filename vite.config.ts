import { existsSync, readFileSync } from 'node:fs'
import { appendFile, rename, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type {} from 'vite-react-ssg'
import { FALLBACK_SITE_URL, resolveSiteUrl } from './src/config/site.ts'

const NOT_FOUND_PATH = '/404'

function staticHostPreview(): Plugin {
  return {
    name: 'paleswan:static-host-preview',
    configurePreviewServer(server) {
      const outDir = server.config.build.outDir
      server.middlewares.use((req, res, next) => {
        const pathname = decodeURIComponent((req.url ?? '/').split('?')[0])
        if (req.method !== 'GET' || /\.[a-z0-9]+$/i.test(pathname)) return next()

        const indexFile = join(outDir, pathname, 'index.html')
        if (existsSync(indexFile)) {
          req.url = join(pathname, 'index.html')
          return next()
        }
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(readFileSync(join(outDir, '404.html')))
      })
    },
  }
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const siteUrl = resolveSiteUrl(env.VITE_SITE_URL)

  if (command === 'build' && siteUrl === FALLBACK_SITE_URL && !process.env.PALESWAN_SITE_URL_WARNED) {
    process.env.PALESWAN_SITE_URL_WARNED = '1'
    console.warn(
      `\n[seo] VITE_SITE_URL is not set: canonical/OG URLs and the sitemap will use ${FALLBACK_SITE_URL}.` +
        '\n[seo] Set it to the production origin before deploying.\n',
    )
  }

  let sitemapPaths: string[] = []

  return {
    appType: 'mpa',
    plugins: [react(), tailwindcss(), staticHostPreview()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    define: {
      __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
    },
    ssgOptions: {
      entry: 'src/main.tsx',
      dirStyle: 'nested',
      includedRoutes(paths) {
        sitemapPaths = paths.filter((path) => !path.includes('*') && !path.includes(':'))
        return [...sitemapPaths, NOT_FOUND_PATH]
      },
      onPageRendered(_route, html) {
        const charset = '<meta charset="utf-8">'
        return html.replace(charset, '').replace('<head>', `<head>${charset}`)
      },
      async onFinished(dir) {
        await rename(join(dir, NOT_FOUND_PATH, 'index.html'), join(dir, '404.html'))
        await rm(join(dir, NOT_FOUND_PATH), { recursive: true, force: true })

        const urls = sitemapPaths
          .map((path) => `  <url>\n    <loc>${new URL(path, `${siteUrl}/`).toString()}</loc>\n  </url>`)
          .join('\n')
        await writeFile(
          join(dir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        )
        await appendFile(join(dir, 'robots.txt'), `\nSitemap: ${siteUrl}/sitemap.xml\n`)
      },
    },
  }
})
