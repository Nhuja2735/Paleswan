import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Seo } from '@/components/ui/Seo'
import { siteConfig } from '@/config/site'
import { absoluteUrl } from '@/lib/url'

const focusAreas = [
  {
    icon: '💻',
    title: 'Technology Literacy',
    description:
      'Equipping children with essential digital skills to thrive in the modern world through dedicated technology classes.',
  },
  {
    icon: '🎤',
    title: 'Anchoring & Expression',
    description: 'Training children in anchoring and public speaking to help them express their ideas confidently.',
  },
  {
    icon: '🎭',
    title: 'Cultural Preservation',
    description: "Showcasing Nepal's rich heritage through immersive cultural shows and talent platforms.",
  },
] as const

/** Organization structured data, using only details already published on the site. */
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  description: siteConfig.defaultDescription,
  url: absoluteUrl('/'),
  logo: absoluteUrl(siteConfig.defaultOgImage),
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kathmandu',
    addressCountry: 'NP',
  },
  sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Seo path="/">
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      </Seo>
      <section className="relative flex min-h-[calc(100vh-80px)] items-center overflow-hidden bg-background py-16 before:absolute before:top-0 before:right-0 before:z-0 before:h-full before:w-[50vw] before:rounded-bl-hero before:bg-brand-light max-laptop:before:hidden">
        <Container className="relative z-1 grid grid-cols-[1fr_1fr] items-center gap-16 max-laptop:grid-cols-[1fr] max-laptop:text-center">
          <div className="animate-slide-up">
            <span className="mb-4 inline-block text-sm font-bold tracking-widest text-gold-hover uppercase">
              Empowering Children, Uplifting Communities
            </span>
            <h1 className="mb-6 text-8xl leading-tight text-foreground max-laptop:text-6xl">
              Drive Social <span className="block text-brand">Transformation</span>
            </h1>
            <p className="mb-10 max-w-9/10 text-xl leading-normal text-muted max-laptop:mx-auto">
              Protecting Nepal&apos;s rich heritage through education, cultural preservation, and environmental
              sustainability. Join us in making a difference.
            </p>
            <div className="flex gap-4 max-laptop:justify-center">
              <Button to="/programs">Discover Our Programs</Button>
              <Button to="/about" variant="secondary">
                Our Story
              </Button>
            </div>
          </div>
          <div className="relative flex h-125 animate-fade-in items-center justify-center overflow-hidden rounded-xl bg-linear-135/srgb from-brand to-brand-hover opacity-0 shadow-lg max-laptop:mt-8 max-laptop:h-100">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.3)_100%)]"></div>
            <div className="z-2 animate-float text-9xl drop-shadow-lotus">🪷</div>
          </div>
        </Container>
      </section>

      <Section className="bg-accent">
        <Container>
          <h2 className="mb-12 text-center text-5xl text-brand">Our Focus Areas</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="rounded border-b-4 border-b-transparent bg-background p-10 shadow-md transition-[translate,box-shadow] duration-300 hover:-translate-y-2.5 hover:border-b-brand hover:shadow-lg"
              >
                <div className="mb-6 inline-block rounded-circle bg-brand-light p-4 text-6xl text-brand">{area.icon}</div>
                <h3 className="mb-4 text-2xl text-foreground">{area.title}</h3>
                <p className="leading-normal text-muted">{area.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  )
}
