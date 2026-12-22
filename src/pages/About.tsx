import type { CSSProperties } from 'react'
import { FounderIntroduction } from '../components/FounderIntroduction'
import { ClosingCTA } from '../components/GetInvolvedCTA'
import { MissionVisionCompact } from '../components/MissionVision'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/ScrollReveal'
import { SectionHeading } from '../components/SectionHeading'
import { Thread } from '../components/Thread'
import { accountability, communities, objectives, story, values } from '../data/about'

export default function About() {
  return (
    <>
      {/* Hero: headline first, then a photograph that runs off the right-hand edge */}
      <section className="pt-[calc(var(--header)+clamp(2.5rem,6vw,5.5rem))]">
        <div className="shell">
          <h1 className="display text-hero enter text-forest">
            A world where
            <br className="hidden sm:block" /> no one feels{' '}
            <em className="relative inline-block text-terracotta">
              invisible.
              <Thread shape="underline" className="absolute -bottom-[0.14em] left-0 h-[0.18em] w-full text-gold" />
            </em>
          </h1>
          <div className="mt-12 grid gap-y-10 lg:grid-12 lg:mt-20">
            <p className="enter max-w-[34rem] lg:col-span-3 lg:self-end lg:pb-2" style={{ '--delay': '140ms' } as CSSProperties}>
              We believe everyone deserves the opportunity to be understood, supported and empowered to build a
              healthier, more fulfilling life.
            </p>
            <div className="enter -mr-(--bleed) ml-[10%] lg:col-span-9 lg:ml-0" style={{ '--delay': '240ms' } as CSSProperties}>
              <Photo id="aboutHero" priority sizes="(min-width: 64rem) 78vw, 92vw" className="settle aspect-[4/5] sm:aspect-[3/2] lg:aspect-[16/9] lg:max-h-[84vh] lg:w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="section-y">
        <div className="shell grid gap-y-10 lg:grid-12">
          <h2 className="label text-forest lg:col-span-3 lg:pt-3">Our story</h2>
          <div className="lg:col-span-9">
            <Reveal>
              <p className="display text-[clamp(1.75rem,1.2rem+2.1vw,3.125rem)] leading-[1.2] tracking-[-0.022em] text-forest">{story.lead}</p>
            </Reveal>
            <Reveal className="mt-12 gap-x-12 space-y-6 lg:mt-20 lg:ml-auto lg:w-2/3 lg:space-y-7">
              {story.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p className="display text-sub border-t border-forest/25 pt-9 italic text-forest">{story.belief}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <MissionVisionCompact />

      {/* Values: a typographic index */}
      <section className="section-y">
        <div className="shell">
          <Reveal>
            <SectionHeading label="Our core values" className="text-forest">What <em>guides</em> us.</SectionHeading>
          </Reveal>
          <ol className="mt-14 lg:mt-20">
            {values.map(({ name, text }, i) => (
              <li key={name} className="group border-t border-forest/25 last:border-b">
                <Reveal className="grid grid-cols-[2.75rem_1fr] items-baseline gap-y-2 py-7 lg:grid-12 lg:py-7">
                  <span className="text-[0.9375rem] font-semibold tabular-nums text-forest lg:col-span-1" aria-hidden="true">0{i + 1}</span>
                  <h3 className="display text-[clamp(2.125rem,1.2rem+3.4vw,4.75rem)] leading-none tracking-[-0.03em] text-forest transition-transform duration-500 ease-soft lg:col-span-6 lg:group-hover:translate-x-4">
                    {name}
                  </h3>
                  <p className="col-start-2 max-w-[30rem] lg:col-span-4 lg:col-start-9">{text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-forest text-ivory lg:grid lg:grid-cols-[7fr_5fr]">
        <div className="px-(--gutter) py-[clamp(4.5rem,3rem+6vw,9rem)] lg:pl-(--bleed) lg:pr-[clamp(3rem,6vw,7rem)]">
          <Reveal>
            <SectionHeading label="Who we serve">For those whose stories are <em>often overlooked.</em></SectionHeading>
            <p className="mt-7 max-w-[34rem] text-ivory/90">The communities we intend to work with and for include:</p>
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-8">
              {communities.map((c) => (
                <li key={c} className="display border-t border-ivory/25 py-4.5 text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] leading-snug last:border-b">{c}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Photo id="serve" sizes="(min-width: 64rem) 42vw, 100vw" className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:min-h-full" />
      </section>

      <FounderIntroduction />

      {/* Looking ahead */}
      <section className="section-y bg-white">
        <div className="shell grid gap-y-14 lg:grid-12">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-[calc(var(--header)+3rem)]">
              <SectionHeading label="Looking ahead" className="text-forest">
                The change we’re <em>working towards.</em>
              </SectionHeading>
              <p className="mt-8 max-w-[28rem]">{accountability}</p>
            </Reveal>
          </div>
          <ul className="lg:col-span-6 lg:col-start-7">
            {objectives.map((o) => (
              <li key={o} className="border-t border-forest/25 last:border-b">
                <Reveal>
                  <p className="display py-6 text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-[1.24] tracking-[-0.015em] text-forest lg:py-8">{o}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCTA />
    </>
  )
}
