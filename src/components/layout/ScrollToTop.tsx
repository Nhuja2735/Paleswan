import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * Jumps to the top after link navigations, like the Next.js router did.
 * Back/forward (POP) is left to the browser so it can restore the previous position.
 * `instant` is explicit because <html> has `scroll-behavior: smooth`.
 */
export function ScrollToTop() {
  const { key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType === 'POP') return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [key, navigationType])

  return null
}
