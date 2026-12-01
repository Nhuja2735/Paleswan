/**
 * Site-wide settings. Keep this file free of browser/Vite-only APIs at module level:
 * vite.config.ts imports it too (for the sitemap and robots.txt).
 */

/**
 * TODO(launch): the production domain is unknown. Set VITE_SITE_URL (e.g. in `.env.production`
 * or your host's build env) to the real origin, such as `https://paleswan.org`, before deploying.
 * Canonical URLs, og:url, og:image, the sitemap and robots.txt all use it.
 * Until then, builds fall back to the local preview origin and print a warning.
 */
export const FALLBACK_SITE_URL = 'http://localhost:4173'

export function resolveSiteUrl(value: string | undefined): string {
  return (value?.trim() || FALLBACK_SITE_URL).replace(/\/+$/, '')
}

export const siteConfig = {
  name: 'Paleswan',
  /** Root-layout title from the Next.js app (also used by pages that had no own metadata). */
  defaultTitle: 'Paleswan | Social Service Organization',
  defaultDescription:
    'Drive social transformation through education, environmental sustainability, and cultural preservation.',
  /**
   * TODO(launch): replace with a dedicated 1200×630 social image. The square logo works,
   * but platforms crop it, which is also why twitter:card is `summary` for now.
   */
  defaultOgImage: '/logo.png',
  twitterCard: 'summary' as 'summary' | 'summary_large_image',
  locale: 'en',
  contact: {
    email: 'paleswannepal@gmail.com',
    phone: '+977 981234567',
    /** Shown on the Contact page. */
    location: 'Kathmandu, Nepal',
    /** Shown in the footer. */
    shortLocation: 'Nepal',
  },
  social: {
    instagram: 'https://instagram.com/paleswannepal',
    facebook: 'https://facebook.com/paleswannepal',
  },
} as const
