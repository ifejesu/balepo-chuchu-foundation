import { useState } from 'react'
import { enquiryLink } from '../data/enquiry'
import { pillars } from '../data/pillars'
import { TextLink } from './Actions'
import { Photo } from './Photo'
import { Reveal } from './ScrollReveal'
import { SectionHeading } from './SectionHeading'

export function PillarsAccordion() {
  const [active, setActive] = useState(0)
  // Photographs join the desktop panel once they are needed, then stay for the crossfade
  const [loaded, setLoaded] = useState<number[]>([0])
  const prepare = (i: number) => setLoaded((l) => (l.includes(i) ? l : [...l, i]))

  return (
    <section id="our-work" tabIndex={-1} className="section-y">
      <div className="shell">
        <Reveal className="grid items-end gap-y-8 text-forest lg:grid-12">
          <SectionHeading label="Our work" className="lg:col-span-7">
            Five pillars.
            <br />
            <em>One shared purpose.</em>
          </SectionHeading>
          <p className="max-w-[30rem] text-charcoal lg:col-span-4 lg:col-start-9 lg:pb-2">
            Our work brings together emotional well-being, practical opportunities, community support and creative
            expression.
          </p>
        </Reveal>

        <div className="mt-14 lg:grid-12 lg:mt-24">
          <ul className="lg:col-span-7 lg:pr-[4%]">
            {pillars.map((pillar, i) => {
              const open = i === active
              return (
                <li key={pillar.id} className="border-t border-forest/25 last:border-b">
                  <h3>
                    <button
                      type="button"
                      id={`pillar-${i}`}
                      aria-expanded={open}
                      aria-controls={`pillar-panel-${i}`}
                      onPointerEnter={() => prepare(i)}
                      onClick={() => {
                        prepare(i)
                        setActive(open ? -1 : i)
                      }}
                      className="group grid w-full grid-cols-[2.75rem_1fr_auto] items-baseline gap-x-2 py-6 text-left text-forest sm:grid-cols-[4.5rem_1fr_auto] lg:py-8"
                    >
                      <span className={`text-[0.9375rem] font-semibold tabular-nums transition-colors duration-300 ${open ? 'text-error' : ''}`}>
                        0{i + 1}
                      </span>
                      <span
                        className={`display text-[clamp(1.5rem,1.2rem+1.15vw,2.25rem)] leading-[1.14] tracking-[-0.02em] transition-transform duration-400 ease-soft ${
                          open ? '' : 'lg:group-hover:translate-x-2'
                        }`}
                      >
                        {pillar.title}
                      </span>
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" className="ml-3 size-5 self-center">
                        <path d="M2 10h16" />
                        <path d="M10 2v16" className={`origin-center transition-transform duration-400 ease-soft ${open ? 'scale-y-0' : ''}`} />
                      </svg>
                    </button>
                  </h3>
                  <div id={`pillar-panel-${i}`} role="region" aria-labelledby={`pillar-${i}`} className="fold" data-open={open}>
                    <div>
                      <div className="pb-10 sm:pl-[5rem] lg:pb-12">
                        <Photo
                          id={pillar.photo}
                          sizes="(min-width: 64rem) 1px, 92vw"
                          className="mb-8 aspect-[4/3] sm:-ml-[5rem] lg:hidden"
                        />
                        <p className="max-w-[36rem]">{pillar.summary}</p>
                        <h4 className="mt-8 font-semibold text-forest">Areas of focus</h4>
                        <ul className="mt-3 max-w-[36rem] text-[1.0625rem] leading-normal">
                          {pillar.focus.map((item) => (
                            <li key={item} className="relative py-1.5 pl-7 before:absolute before:left-0 before:top-[1.15em] before:h-px before:w-3.5 before:bg-terracotta">
                              {item}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 text-forest">
                          <TextLink to={enquiryLink('programme-support', pillar.id)}>
                            Support This Work<span className="sr-only">: {pillar.title}</span>
                          </TextLink>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="hidden lg:col-span-5 lg:block" aria-hidden="true">
            <div className="sticky top-[calc(var(--header)+1.5rem)] mr-[calc(var(--bleed)*-1)] h-[min(calc(100vh-var(--header)-3rem),54rem)] overflow-hidden bg-sage">
              {pillars.map((pillar, i) =>
                loaded.includes(i) ? (
                  <Photo
                    key={pillar.id}
                    id={pillar.photo}
                    decorative
                    sizes="(min-width: 64rem) 48vw, 1px"
                    className={`!absolute inset-0 transition-opacity duration-700 ease-soft ${
                      i === active || (active === -1 && i === loaded.at(-1)) ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                ) : null,
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
