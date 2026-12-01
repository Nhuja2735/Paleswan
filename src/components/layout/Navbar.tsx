import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { cn } from '@/lib/cn'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/events', label: 'Events' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
] as const

const navLinkClasses =
  'relative py-2 text-base font-medium text-foreground after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-brand after:transition-[width] after:duration-300 hover:after:w-full active:after:w-full'

const barClasses = 'block h-0.75 w-6.25 bg-foreground transition-all duration-300'

export default function Navbar() {
  const { pathname } = useLocation()
  // The menu belongs to the page it was opened on, so any route change closes it.
  const [openOnPath, setOpenOnPath] = useState<string | null>(null)
  const isOpen = openOnPath === pathname
  const close = () => setOpenOnPath(null)

  return (
    <header className="sticky top-0 z-100 border-b-2 border-brand-light bg-background py-4 shadow-sm transition-all duration-300">
      <Container className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Paleswan Logo"
            width={220}
            height={80}
            className="object-contain text-transparent"
            fetchPriority="high"
          />
        </Link>

        <button
          type="button"
          className="hidden cursor-pointer flex-col gap-1.25 border-none bg-transparent p-2 max-tablet:flex"
          onClick={() => setOpenOnPath(isOpen ? null : pathname)}
          aria-label="Toggle Navigation"
        >
          <span className={cn(barClasses, isOpen && 'translate-y-2 rotate-45')}></span>
          <span className={cn(barClasses, isOpen && 'opacity-0')}></span>
          <span className={cn(barClasses, isOpen && '-translate-y-2 -rotate-45')}></span>
        </button>

        <nav
          className={cn(
            'flex items-center gap-8',
            'max-tablet:absolute max-tablet:top-full max-tablet:left-0 max-tablet:w-full max-tablet:flex-col max-tablet:gap-6 max-tablet:border-t max-tablet:border-border max-tablet:bg-background max-tablet:p-8 max-tablet:shadow-md max-tablet:transition-all max-tablet:duration-300',
            isOpen
              ? 'max-tablet:pointer-events-auto max-tablet:translate-y-0 max-tablet:opacity-100'
              : 'max-tablet:pointer-events-none max-tablet:-translate-y-2.5 max-tablet:opacity-0',
          )}
        >
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={navLinkClasses} onClick={close}>
              {item.label}
            </NavLink>
          ))}
          <Button to="/contact" onClick={close}>
            Support Us
          </Button>
        </nav>
      </Container>
    </header>
  )
}
