import type { ContactPayload } from '@/types'

export type ContactValidation = { ok: true; payload: ContactPayload } | { ok: false; error: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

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

export async function submitContact(payload: ContactPayload): Promise<void> {
  console.info('[contact] submitContact stub called with:', payload)
  await new Promise((resolve) => setTimeout(resolve, 800))
}
