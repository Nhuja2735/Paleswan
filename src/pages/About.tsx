import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Seo } from '@/components/ui/Seo'
import { stats } from '@/data/stats'
import { cn } from '@/lib/cn'

function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        'relative mb-6 inline-block text-5xl text-foreground after:absolute after:-bottom-2 after:left-0 after:h-1 after:w-15 after:rounded-xs after:bg-gold',
        className,
      )}
    >
      {children}
    </h2>
  )
}

const paragraphClasses = 'mb-6 text-lg leading-loose text-muted'

export default function About() {
  return (
    <div className="min-h-screen">
      <Seo
        title="About Us | Paleswan"
        description="Our organization story, mission, and the impact we are making in Nepal."
        path="/about"
      />
      <PageHeader title="About Paleswan" subtitle="Our Story & Mission" titleClassName="max-laptop:text-5xl" />

      <Section>
        <Container className="grid grid-cols-[1fr_1fr] items-center gap-16 max-laptop:grid-cols-[1fr]">
          <div>
            <SectionTitle>Our Mission</SectionTitle>
            <p className={paragraphClasses}>
              At Paleswan, our mission is to drive social transformation through education, environmental
              sustainability, and cultural preservation. We believe in empowering children, uplifting communities, and
              protecting Nepal&apos;s rich heritage.
            </p>
            <p className={paragraphClasses}>
              The name &quot;Paleswan&quot; evokes the image of a lotus, symbolizing purity, resilience, and the ability
              to bloom brightly even in challenging conditions. Like the lotus, we strive to help every child reach their
              full potential.
            </p>

            <SectionTitle className="mt-12">Our Vision</SectionTitle>
            <p className={paragraphClasses}>
              A future where every child has access to quality education, where our cultural roots are celebrated and
              preserved, and where our environment is protected for generations to come.
            </p>
          </div>
          <div>
            <div className="relative mb-8 flex h-100 items-center justify-center overflow-hidden rounded bg-linear-135/srgb from-brand to-brand-hover text-9xl shadow-lg">
              <div className="animate-lotus-pulse drop-shadow-lotus-sm">🪷</div>
            </div>
            <div className="grid grid-cols-[1fr_1fr] gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded border border-border bg-background p-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1.25 hover:border-brand"
                >
                  <span className="mb-2 block font-display text-5xl font-bold text-brand">{stat.value}</span>
                  <span className="text-base font-medium text-muted">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  )
}
