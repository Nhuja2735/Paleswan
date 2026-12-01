import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { Seo } from '@/components/ui/Seo'
import { programRecords } from '@/data/programs'

export default function Programs() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Program Records | Paleswan"
        description="A record of programs we have supported and organized."
        path="/programs"
      />
      <PageHeader
        title="Program Records"
        subtitle="Programs we have supported and organized"
        titleClassName="max-tablet:text-5xl"
      />

      <Section>
        <Container>
          <div className="mx-auto mb-16 flex max-w-narrow flex-col gap-8">
            {programRecords.map((record) => (
              <div
                key={record.id}
                className="rounded border border-l-5 border-border border-l-brand bg-background p-10 shadow-sm transition-all duration-300 hover:translate-x-2.5 hover:border-brand-light hover:border-l-brand hover:shadow-md max-tablet:p-6"
              >
                <div className="mb-4 flex flex-col">
                  <span className="mb-2 font-sans text-date font-bold tracking-wider text-gold uppercase">
                    {record.date}
                  </span>
                  <h2 className="text-3xl text-foreground">{record.title}</h2>
                </div>
                <div className="mb-6 flex gap-8 border-b border-border pb-6 max-tablet:flex-col max-tablet:gap-2">
                  <p className="text-small text-muted">
                    <strong className="mr-2 text-foreground">Location:</strong> {record.location}
                  </p>
                  <p className="text-small text-muted">
                    <strong className="mr-2 text-foreground">Impact:</strong> {record.impact}
                  </p>
                </div>
                <p className="text-lg leading-relaxed text-muted">{record.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded border border-dashed border-brand bg-brand-light p-16 text-center max-tablet:p-8">
            <h2 className="mb-8 text-4xl text-foreground">Want to Support Our Future Programs?</h2>
            <Button to="/contact">Get Involved</Button>
          </div>
        </Container>
      </Section>
    </div>
  )
}
