import type { CSSProperties } from 'react'
import { Link } from 'react-router'
import { Arrow } from '../components/Arrow'
import { EnquiryForm } from '../components/EnquiryForm'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/ScrollReveal'
import { enquiryLink } from '../data/enquiry'
import { pathways } from '../data/involvement'
import { site } from '../data/site'

export default function GetInvolved() {
  const { email, phone, socials } = site.contact
  return (
    <>
      <section className="bg-sage text-forest lg:grid lg:min-h-[min(100svh,60rem)] lg:grid-cols-[7fr_5fr]">
        <div className="flex flex-col justify-end px-(--gutter) pb-12 pt-[calc(var(--header)+3rem)] lg:pb-20 lg:pl-(--bleed) lg:pr-12">
          <h1 className="display text-hero enter max-w-[8.5em]">
            Change begins with people <em>who care.</em>
          </h1>
          <p className="enter mt-8 max-w-[34rem] text-charcoal lg:mt-10" style={{ '--delay': '140ms' } as CSSProperties}>
            There are many ways to become part of our work. Share your time, expertise, creativity or resources and help
            us build a more compassionate future.
          </p>
        </div>
        <Photo id="involvedHero" priority sizes="(min-width: 64rem) 42vw, 100vw" className="settle aspect-square sm:aspect-[3/2] lg:mt-(--header) lg:aspect-auto" />
      </section>

      <section className="section-y">
        <div className="shell">
          <Reveal>
            <h2 className="display text-title text-forest">Find your way in.</h2>
          </Reveal>
          {/* Two columns, the second set lower, so the eye moves between them */}
          <ol className="mt-12 lg:mt-20 lg:grid lg:grid-cols-2 lg:gap-x-[8.333%]">
            {pathways.map(({ title, text, action, type }, i) => (
              <li key={type} className={i % 2 ? 'lg:translate-y-24' : ''}>
                <Reveal className="group relative grid h-full grid-cols-[2.75rem_1fr] items-baseline border-t border-forest/25 pb-10 pt-6 lg:grid-cols-[4.5rem_1fr] lg:pb-20 lg:pt-8">
                  <span className="text-[0.9375rem] font-semibold tabular-nums text-forest" aria-hidden="true">0{i + 1}</span>
                  <div>
                    <h3 className="display text-[clamp(1.875rem,1.4rem+1.7vw,3rem)] leading-[1.06] tracking-[-0.025em] text-forest">{title}</h3>
                    <p className="mt-4 max-w-[29rem]">{text}</p>
                    <Link to={enquiryLink(type)} className="mt-5 inline-flex min-h-11 items-center gap-3 text-base font-semibold text-forest after:absolute after:inset-0">
                      <span className="link">{action}</span>
                      <Arrow to="down" />
                    </Link>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="bg-white">
        <div className="lg:grid lg:grid-cols-[5fr_7fr]">
          <div className="bg-forest px-(--gutter) py-[clamp(4rem,3rem+4vw,7.5rem)] text-ivory lg:pl-(--bleed) lg:pr-[clamp(2rem,4vw,4.5rem)]">
            <div className="lg:sticky lg:top-[calc(var(--header)+3.5rem)]">
              <h2 id="contact-title" className="display text-title">Let’s start a <em className="text-gold">conversation.</em></h2>
              <p className="mt-7 max-w-[30rem] text-ivory/90">
                Tell us how you would like to get involved or send us a general enquiry. We would love to hear from you.
              </p>
              <address className="mt-10 border-t border-ivory/25 pt-6 not-italic">
                <p className="display text-lead">{site.country}</p>
                {email && <p><a className="link link-quiet" href={`mailto:${email}`}>{email}</a></p>}
                {phone && <p><a className="link link-quiet" href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a></p>}
                {socials.map((s) => <p key={s.url}><a className="link link-quiet" href={s.url} rel="me">{s.label}</a></p>)}
              </address>
              <div className="mt-8 border-t border-ivory/25 pt-6">
                <h3 className="font-semibold">If you need urgent help</h3>
                <p className="mt-2 max-w-[30rem] text-[1.0625rem] text-ivory/90">
                  This form is for general enquiries. It is not an emergency or crisis response service. If you or
                  someone else may be in danger, please contact your local emergency services or go to the nearest
                  hospital.
                </p>
              </div>
            </div>
          </div>
          <div className="px-(--gutter) py-[clamp(3.5rem,3rem+4vw,7.5rem)] lg:pl-[clamp(3rem,6vw,7rem)] lg:pr-(--bleed)">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
