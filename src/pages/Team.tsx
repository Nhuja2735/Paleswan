import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Seo } from '@/components/ui/Seo'
import { team } from '@/data/team'

// Mail/link icons are hidden for now; restore together with the commented-out block below.
// const socialIconClasses =
//   'cursor-pointer text-xl text-muted transition-[color,scale] duration-200 hover:scale-120 hover:text-brand'

export default function Team() {
  return (
    <div className="min-h-screen">
      <Seo title="Our Team | Paleswan" description="Meet the dedicated team behind Paleswan." path="/team" />
      <PageHeader title="Meet Our Team" subtitle="The heart and soul behind Paleswan" />

      <Section>
        <Container>
          <div className="mb-16 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-12">
            {team.map((member) => (
              <div
                key={member.id}
                className="relative rounded border border-border bg-background px-8 py-10 text-center shadow-sm transition-[translate,box-shadow] duration-300 after:absolute after:top-0 after:left-0 after:z-0 after:h-25 after:w-full after:rounded-t after:bg-accent hover:-translate-y-2.5 hover:border-brand-light hover:shadow-lg"
              >
                <div className="relative z-1 mx-auto mb-6 flex size-30 items-center justify-center rounded-circle border-4 border-white bg-linear-135/srgb from-brand-light to-blush shadow-md">
                  <span className="text-7xl text-brand">👤</span>
                </div>
                <div className="relative z-1">
                  {/* Until a name is filled in, the position is the card heading. */}
                  <h3 className="mb-1 text-2xl text-foreground">{member.name || member.position}</h3>
                  {member.name && (
                    <p className="mb-4 text-sm font-semibold tracking-wider text-brand uppercase">{member.position}</p>
                  )}
                  {member.bio && <p className="mb-6 text-small leading-normal text-muted">{member.bio}</p>}
                </div>
                {/* Mail/link icons hidden for now.
                <div className="relative z-1 flex justify-center gap-4 border-t border-border pt-6">
                  <span className={socialIconClasses}>✉️</span>
                  <span className={socialIconClasses}>🔗</span>
                </div>
                */}
              </div>
            ))}
          </div>

          <div className="rounded bg-linear-135/srgb from-brand to-brand-hover px-8 py-16 text-center text-white shadow-lg">
            <h2 className="mb-4 text-5xl">Join Our Cause</h2>
            <p className="mb-8 text-lg opacity-90">
              We&apos;re always looking for passionate volunteers to help us drive social transformation.
            </p>
            {/* A plain <a> (full page load), exactly as in the original. The original stylesheet tried to
                turn this button white, but CSS Modules hashed its `.btn` selector, so it never applied. */}
            <Button href="/contact">
              Become a Volunteer
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  )
}
