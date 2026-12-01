import { Container } from '@/components/ui/Container'
import { cn } from '@/lib/cn'

interface PageHeaderProps {
  title: string
  subtitle: string
  /** Pages shrank the title at different breakpoints (or not at all), so each passes its own override. */
  titleClassName?: string
}

/** The pink banner with a red bottom border at the top of every inner page. */
export function PageHeader({ title, subtitle, titleClassName }: PageHeaderProps) {
  return (
    <header className="border-b-4 border-brand bg-brand-light py-24 text-center">
      <Container>
        <h1 className={cn('mb-4 text-7xl text-brand', titleClassName)}>{title}</h1>
        <p className="font-sans text-xl font-medium tracking-wider text-muted">{subtitle}</p>
      </Container>
    </header>
  )
}
