import type { ReactNode } from 'react'
import { Head } from 'vite-react-ssg'
import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/url'

interface SeoProps {
  /** Full document title. Defaults to the site-wide title. */
  title?: string
  description?: string
  /** Route path, e.g. `/about`. Used for canonical and og:url. */
  path: string
  /** For error pages: adds `noindex` and skips the canonical. */
  noindex?: boolean
  /** Extra head tags, e.g. JSON-LD. */
  children?: ReactNode
}

/**
 * Per-route head tags. Uses vite-react-ssg's <Head> (react-helmet-async) because React 19's
 * native <title>/<meta> hoisting only reaches <head> when React renders the whole document;
 * here it renders into #root, so native tags would end up in <body> in the prerendered HTML.
 */
export function Seo({
  title = siteConfig.defaultTitle,
  description = siteConfig.defaultDescription,
  path,
  noindex = false,
  children,
}: SeoProps) {
  const url = absoluteUrl(path)
  const image = absoluteUrl(siteConfig.defaultOgImage)

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteConfig.name} />

      <meta name="twitter:card" content={siteConfig.twitterCard} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      {children}
    </Head>
  )
}
