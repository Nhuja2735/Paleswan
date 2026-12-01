import type { ReactNode } from 'react'
import { Head } from 'vite-react-ssg'
import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/url'

interface SeoProps {
  title?: string
  description?: string
  path: string
  noindex?: boolean
  children?: ReactNode
}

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
