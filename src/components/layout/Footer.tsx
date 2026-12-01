import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { siteConfig } from '@/config/site'

const exploreLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/programs', label: 'Programs' },
  { to: '/events', label: 'Gallery' },
  { to: '/team', label: 'Our Team' },
] as const

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="relative mb-6 inline-block font-display text-xl text-brand after:absolute after:-bottom-2 after:left-0 after:h-0.75 after:w-10 after:rounded-sm after:bg-gold">
      {children}
    </h3>
  )
}

const contactLineClasses = 'flex items-center gap-2 font-medium text-muted'

const socialLinkClasses =
  'rounded border border-brand px-4 py-2 font-semibold text-brand transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand hover:text-white hover:shadow-sm'

export default function Footer() {
  const { contact, social } = siteConfig

  return (
    <footer className="mt-16 border-t-4 border-brand bg-brand-light pt-16 text-foreground">
      <Container className="grid grid-cols-[2fr_1fr_1fr] gap-12 max-tablet:grid-cols-[1fr] max-tablet:gap-8">
        <div>
          <Link to="/" className="mb-4 flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Paleswan Logo"
              width={200}
              height={70}
              className="object-contain text-transparent"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p className="leading-normal text-muted">
            Driving social transformation through education, environmental sustainability, and cultural preservation.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <FooterHeading>Explore</FooterHeading>
          {exploreLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-medium text-muted transition-all duration-200 hover:pl-2 hover:text-brand"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <FooterHeading>Contact</FooterHeading>
          <p className={contactLineClasses}>📧 {contact.email}</p>
          <p className={contactLineClasses}>📞 {contact.phone}</p>
          <p className={contactLineClasses}>📍 {contact.shortLocation}</p>
          <div className="mt-2 flex gap-4">
            <a href={social.instagram} target="_blank" rel="noopener noreferrer" className={socialLinkClasses}>
              Instagram
            </a>
            <a href={social.facebook} target="_blank" rel="noopener noreferrer" className={socialLinkClasses}>
              Facebook
            </a>
          </div>
        </div>
      </Container>
      <div className="bg-brand py-6 text-center text-sm text-white">
        <Container>
          <p>
            &copy; {__BUILD_YEAR__} Paleswan - Social Service Organization. All rights reserved.
          </p>
        </Container>
      </div>
    </footer>
  )
}
