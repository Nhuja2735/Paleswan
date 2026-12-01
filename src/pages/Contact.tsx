import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Seo } from '@/components/ui/Seo'
import { siteConfig } from '@/config/site'
import { submitContact, validateContact } from '@/lib/contact'
import { cn } from '@/lib/cn'
import type { ContactPayload } from '@/types'

type FormStatus =
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string }

const emptyForm: ContactPayload = { name: '', email: '', message: '' }

const fieldClasses =
  'w-full rounded border border-border bg-background px-4 py-3 font-sans text-base text-foreground transition-[border-color,box-shadow] duration-200 focus:border-brand focus:ring-3 focus:ring-brand-light focus:outline-none'
const labelClasses = 'mb-2 block font-sans font-semibold text-foreground'
const socialLinkClasses =
  'rounded-xl border border-brand bg-background px-6 py-2 font-semibold text-brand transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-white hover:shadow-sm'

export default function Contact() {
  const [formData, setFormData] = useState<ContactPayload>(emptyForm)
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' })
  const isSubmitting = status.state === 'loading'
  const { contact, social } = siteConfig

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const validation = validateContact(formData)
    if (!validation.ok) {
      setStatus({ state: 'error', message: validation.error })
      return
    }

    setStatus({ state: 'loading' })
    try {
      await submitContact(validation.payload)
      setStatus({ state: 'success', message: 'Message sent successfully! We will get back to you soon.' })
      setFormData(emptyForm)
    } catch (error) {
      setStatus({
        state: 'error',
        message: error instanceof Error && error.message ? error.message : 'An error occurred. Please try again later.',
      })
    }
  }

  const infoItems = [
    { icon: '📍', title: 'Location', text: contact.location },
    { icon: '📧', title: 'Email', text: contact.email },
    { icon: '📞', title: 'Phone', text: contact.phone },
  ]

  return (
    <div className="min-h-screen">
      {/* The Next.js contact page exported no metadata, so it used the site-wide title and description. */}
      <Seo path="/contact" />
      <PageHeader title="Contact Us" subtitle="We'd love to hear from you" />

      <Section>
        <Container className="grid grid-cols-[1fr_1fr] gap-16 max-laptop:grid-cols-[1fr] max-laptop:gap-12">
          <div>
            <h2 className="mb-6 text-5xl text-foreground">Get in Touch</h2>
            <p className="mb-10 text-lg leading-relaxed text-muted">
              Whether you want to support our cause, volunteer, or simply learn more about Paleswan, feel free to reach
              out to us using the form or our contact details below.
            </p>

            <div className="mb-12 flex flex-col gap-8">
              {infoItems.map((item) => (
                <div key={item.title} className="flex items-start gap-6">
                  <span className="flex size-12.5 shrink-0 items-center justify-center rounded-circle bg-brand-light text-2xl text-brand">
                    {item.icon}
                  </span>
                  <div>
                    <h3 className="mb-1 text-lg text-foreground">{item.title}</h3>
                    <p className="font-sans text-muted">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h3 className="mb-4 text-xl text-foreground">Follow Our Journey</h3>
              <div className="flex gap-4">
                <a href={social.instagram} target="_blank" rel="noopener noreferrer" className={socialLinkClasses}>
                  Instagram
                </a>
                <a href={social.facebook} target="_blank" rel="noopener noreferrer" className={socialLinkClasses}>
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="rounded border border-border bg-background p-12 shadow-lg max-laptop:p-8">
            <form onSubmit={handleSubmit}>
              <h2 className="mb-8 text-4xl text-foreground">Send a Message</h2>

              {(status.state === 'success' || status.state === 'error') && (
                <div
                  role={status.state === 'error' ? 'alert' : 'status'}
                  className={cn(
                    'mb-6 rounded border p-4 font-medium',
                    status.state === 'success'
                      ? 'border-success bg-success-bg text-success'
                      : 'border-error bg-error-bg text-error',
                  )}
                >
                  {status.message}
                </div>
              )}

              <div className="mb-6">
                <label htmlFor="name" className={labelClasses}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className={fieldClasses}
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className={labelClasses}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className={fieldClasses}
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className={labelClasses}>
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="How can we help you?"
                  className={fieldClasses}
                ></textarea>
              </div>

              <Button type="submit" size="block" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </Container>
      </Section>
    </div>
  )
}
