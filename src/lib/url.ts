import { resolveSiteUrl } from '@/config/site'

export const siteUrl = resolveSiteUrl(import.meta.env.VITE_SITE_URL)

export function absoluteUrl(path: string): string {
  return new URL(path, `${siteUrl}/`).toString()
}
