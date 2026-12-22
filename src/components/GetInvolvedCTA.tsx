import { Link } from 'react-router'
import { enquiryLink } from '../data/enquiry'
import { invitations } from '../data/involvement'
import { ButtonLink } from './Actions'
import { Arrow } from './Arrow'
import { Photo } from './Photo'
import { Reveal } from './ScrollReveal'

/** The homepage invitation. */
export function GetInvolvedCTA() {
  return (
    <section className="bg-forest text-ivory lg:grid lg:grid-cols-[5fr_7fr]">
      <Photo id="invitation" sizes="(min-width: 64rem) 42vw, 100vw" className="aspect-[5/6] sm:aspect-[4/3] lg:aspect-auto lg:min-h-full" />
      <div className="px-(--gutter) py-[clamp(4.5rem,3rem+6vw,9rem)] lg:pl-[clamp(3rem,6.5vw,8rem)] lg:pr-(--bleed)">
        <Reveal>
          <h2 className="display text-title max-w-[10em]">
            There is a place for <em className="text-gold">you</em> in this work.
          </h2>
          <p className="mt-7 max-w-[34rem] text-ivory/90">
            Whether you bring your time, expertise, creativity or resources, you can help create a future where more
            people feel supported and empowered.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <ul className="mb-12 mt-12 lg:mt-14">
            {invitations.map(({ title, type }) => (
              <li key={type} className="border-t border-ivory/25 last:border-b">
                <Link to={enquiryLink(type)} className="group flex items-center justify-between gap-6 py-5">
                  <span className="display text-sub transition-transform duration-400 ease-soft group-hover:translate-x-2">{title}</span>
                  <Arrow className="text-[1.375rem]" />
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink to="/get-involved" tone="ivory">Get Involved</ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}

/** The closing call on the About page: the one moment terracotta takes the whole width. */
export function ClosingCTA() {
  return (
    <section className="bg-terracotta text-white">
      <div className="shell grid items-end gap-y-10 py-[clamp(5rem,3.5rem+6vw,9.5rem)] lg:grid-12">
        <Reveal className="lg:col-span-8">
          <h2 className="display text-hero">
            Help us build a world where <em>everyone is seen.</em>
          </h2>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-3 lg:col-start-10 lg:pb-3">
          <p className="mb-7 font-medium">Bring your time, expertise, creativity or resources. We would love to hear from you.</p>
          <ButtonLink to="/get-involved" tone="ivory">Get Involved</ButtonLink>
        </Reveal>
      </div>
    </section>
  )
}
