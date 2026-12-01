import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Seo } from '@/components/ui/Seo'
import { events } from '@/data/events'
import { cn } from '@/lib/cn'

/** Same cycle as the original `:nth-child(even)` / `:nth-child(3n)` rules (3n wins when both match). */
function placeholderGradient(position: number): string {
  if (position % 3 === 0) return 'from-gold-soft to-neutral-soft'
  if (position % 2 === 0) return 'from-brand-light to-border'
  return 'from-muted to-border'
}

export default function Events() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Events Gallery | Paleswan"
        description="Glimpses of our recent events, cultural shows, and community activities."
        path="/events"
      />
      <PageHeader title="Events Gallery" subtitle="Moments of impact and joy" />

      <Section>
        <Container>
          <div className="mb-16 grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-8">
            {events.map((event, index) => (
              <div
                key={event.id}
                className="group cursor-pointer overflow-hidden rounded bg-background shadow-sm transition-[translate,box-shadow] duration-300 hover:-translate-y-1.25 hover:shadow-lg"
              >
                <div
                  className={cn(
                    'relative flex h-62.5 items-center justify-center bg-linear-45/srgb',
                    placeholderGradient(index + 1),
                  )}
                >
                  <span className="text-6xl opacity-50 transition-transform duration-300 group-hover:scale-120">📸</span>
                  <div className="absolute top-4 right-4">
                    <span className="rounded-xl bg-brand px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">
                      {event.category}
                    </span>
                  </div>
                </div>
                <div className="border-t border-border p-6">
                  <h3 className="mb-2 text-xl text-foreground">{event.title}</h3>
                  <p className="font-sans text-sm text-muted">{event.date}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded border border-border bg-accent p-12 text-center">
            <p className="mb-6 text-xl text-foreground">Have photos from our events? We&apos;d love to feature them!</p>
            <Button to="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  )
}
