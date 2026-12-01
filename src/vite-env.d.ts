/// <reference types="vite/client" />

/** Build year, injected by `define` in vite.config.ts. */
declare const __BUILD_YEAR__: number

interface ImportMetaEnv {
  /** Production origin used for canonical URLs, Open Graph tags and the sitemap, e.g. https://paleswan.org */
  readonly VITE_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
