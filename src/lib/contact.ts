import type { ContactPayload } from '@/types'

export type ContactValidation = { ok: true; payload: ContactPayload } | { ok: false; error: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Client-side checks. The inputs also keep their native `required`/`type="email"` validation (as in the
 * original), so this mainly catches whitespace-only values the browser accepts.
 * The required-fields message is the one the old /api/contact route returned.
 */
export function validateContact(values: ContactPayload): ContactValidation {
  const payload: ContactPayload = {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  }

  if (!payload.name || !payload.email || !payload.message) {
    return { ok: false, error: 'Name, email, and message are required fields.' }
  }
  if (!EMAIL_PATTERN.test(payload.email)) {
    return { ok: false, error: 'Please enter a valid email address.' }
  }
  return { ok: true, payload }
}

/**
 * Sends a contact form submission.
 *
 * TODO(contact-endpoint): this is a stub. Nothing is sent anywhere yet; it only logs and resolves.
 * Replace the body with a real request once an endpoint exists (form service, serverless function,
 * or your own API), for example:
 *
 *   const res = await fetch('https://<your-endpoint>/contact', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   })
 *   if (!res.ok) {
 *     const data = (await res.json().catch(() => ({}))) as { error?: string }
 *     throw new Error(data.error ?? 'Failed to send message.')
 *   }
 *
 * Throw on failure: the Contact page shows `error.message` in its error banner.
 */
export async function submitContact(payload: ContactPayload): Promise<void> {
  console.info('[contact] submitContact stub called with:', payload)
  await new Promise((resolve) => setTimeout(resolve, 800))
}
