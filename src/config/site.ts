export const FALLBACK_SITE_URL = 'http://localhost:4173'

export function resolveSiteUrl(value: string | undefined): string {
  return (value?.trim() || FALLBACK_SITE_URL).replace(/\/+$/, '')
}

export const siteConfig = {
  name: 'Paleswan',
  defaultTitle: 'Paleswan | Social Service Organization',
  defaultDescription:
    'Drive social transformation through education, environmental sustainability, and cultural preservation.',
  defaultOgImage: '/logo.png',
  twitterCard: 'summary' as 'summary' | 'summary_large_image',
  locale: 'en',
  contact: {
    email: 'paleswannepal@gmail.com',
    phone: '+977 981234567',
    location: 'Kathmandu, Nepal',
    shortLocation: 'Nepal',
  },
  social: {
    instagram: 'https://instagram.com/paleswannepal',
    facebook: 'https://facebook.com/paleswannepal',
  },
} as const
