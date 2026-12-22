import { useEffect, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router'
import { navigation } from '../data/site'
import { ButtonLink } from './Actions'
import { CloseButton, Dialog } from './Dialog'
import { Logo } from './Logo'
import { Thread } from './Thread'

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { pathname } = useLocation()

  // The menu has no place on wide screens, for instance after rotating a tablet
  useEffect(() => {
    if (!open) return
    const wide = matchMedia('(min-width: 64rem)')
    wide.addEventListener('change', onClose)
    return () => wide.removeEventListener('change', onClose)
  }, [open, onClose])

  return (
    <Dialog open={open} onClose={onClose} label="Menu" className="dialog-menu h-dvh w-full overflow-y-auto bg-forest text-ivory">
      <div className="relative flex min-h-full flex-col overflow-hidden">
        <Thread shape="field" className="absolute -right-1/3 bottom-0 h-3/5 w-[170%] text-sage/15" />
        <div className="shell flex h-(--header) shrink-0 items-center justify-between">
          <Link to="/" aria-label="Balepo Chuchu Foundation, home" onClick={onClose}>
            <Logo onDark />
          </Link>
          <CloseButton onClick={onClose} className="-mr-2 px-2" />
        </div>
        <nav aria-label="Mobile" className="shell relative my-auto py-8">
          <ul>
            {navigation.map(({ label, to }, i) => (
              <li key={to} className="enter" style={{ '--delay': `${60 + i * 50}ms` } as CSSProperties}>
                <Link
                  to={to}
                  onClick={onClose}
                  aria-current={to === pathname ? 'page' : undefined}
                  className="display block py-2.5 text-[clamp(2.5rem,1.2rem+4.6vh,3.75rem)] leading-[1.08] tracking-[-0.025em] aria-[current=page]:italic aria-[current=page]:text-gold"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shell enter relative pb-10 [&>a]:w-full sm:[&>a]:w-auto" style={{ '--delay': '340ms' } as CSSProperties}>
          <ButtonLink to="/get-involved" tone="ivory" onClick={onClose}>
            Get Involved
          </ButtonLink>
        </div>
      </div>
    </Dialog>
  )
}
