import { Link } from 'react-router'
import { navigation, site } from '../data/site'
import { Arrow } from './Arrow'
import { Logo } from './Logo'
import { scrollToTop } from '../lib/scroll'

export function Footer() {
  const { email, phone, socials } = site.contact
  return (
    <footer className="bg-deep text-ivory">
      <div className="shell pt-[clamp(4.5rem,3rem+6vw,9rem)] pb-8">
        <p className="display text-[clamp(2.75rem,0.8rem+8.4vw,9rem)] leading-[0.98] tracking-[-0.035em]">
          Seen. Heard.
          <br />
          <em className="text-sage">Supported. Empowered.</em>
        </p>

        <div className="mt-[clamp(4rem,3rem+4vw,7rem)] grid gap-12 border-t border-ivory/20 pt-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6 lg:col-span-5">
            <Link to="/" aria-label="Balepo Chuchu Foundation, home" className="inline-block">
              <Logo onDark large />
            </Link>
            <p className="mt-7 max-w-[26rem] text-ivory/80">{site.footerStatement}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-5 md:col-start-8">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-1">
              {[...navigation, { label: 'Get Involved', to: '/get-involved' }].map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="group inline-flex min-h-11 items-center">
                    <span className="link link-quiet whitespace-nowrap">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {(email || phone || socials.length > 0) && (
              <ul className="mt-8 border-t border-ivory/20 pt-6">
                {email && <li><a className="link link-quiet" href={`mailto:${email}`}>{email}</a></li>}
                {phone && <li><a className="link link-quiet" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></li>}
                {socials.map((s) => <li key={s.url}><a className="link link-quiet" href={s.url} rel="me">{s.label}</a></li>)}
              </ul>
            )}
          </nav>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 text-[0.9375rem] leading-relaxed text-ivory/75">
          <div>
            <p suppressHydrationWarning>© {new Date().getFullYear()} {site.name}, {site.country}</p>
            <p className="max-w-[34rem]">Photography is illustrative and does not depict foundation programmes or participants.</p>
          </div>
          <button type="button" onClick={scrollToTop} className="group -my-2 inline-flex min-h-11 items-center gap-3 font-semibold text-ivory">
            <span className="link link-quiet">Back to top</span>
            <span className="rotate-180"><Arrow to="down" /></span>
          </button>
        </div>
      </div>
    </footer>
  )
}
