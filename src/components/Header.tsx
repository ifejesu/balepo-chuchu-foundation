import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { navigation } from '../data/site'
import { ButtonLink } from './Actions'
import { Logo } from './Logo'
import { MobileNavigation } from './MobileNavigation'

export function Header() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const overPhoto = pathname === '/' && !scrolled

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    addEventListener('scroll', update, { passive: true })
    return () => removeEventListener('scroll', update)
  }, [pathname])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-400 ${
        overPhoto ? 'border-transparent text-white' : `bg-ivory text-forest ${scrolled ? 'border-forest/15' : 'border-transparent'}`
      }`}
    >
      <div className="shell flex h-(--header) items-center justify-between gap-6">
        <Link to="/" aria-label="Balepo Chuchu Foundation, home">
          <Logo onDark={overPhoto} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-9">
          {navigation.map(({ label, to }) => (
            <Link key={to} to={to} aria-current={to === pathname ? 'page' : undefined} className="link link-quiet text-[0.9375rem] font-semibold">
              {label}
            </Link>
          ))}
          <span className="ml-1 [&>a]:min-h-11 [&>a]:px-5 [&>a]:py-2 [&>a]:text-[0.9375rem] xl:ml-3">
            <ButtonLink to="/get-involved" tone={overPhoto ? 'ivory' : 'forest'}>
              Get Involved
            </ButtonLink>
          </span>
        </nav>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
          className="-mr-2 inline-flex min-h-11 items-center gap-3 px-2 text-[0.9375rem] font-semibold lg:hidden"
        >
          Menu
          <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="w-6">
            <path d="M1 2h22M9 10h14" />
          </svg>
        </button>
      </div>
      <MobileNavigation open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
