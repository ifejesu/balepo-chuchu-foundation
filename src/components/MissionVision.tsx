import { mission, vision } from '../data/site'
import { Reveal } from './ScrollReveal'
import { Thread } from './Thread'

/** The homepage declaration. */
export function MissionVision() {
  return (
    <section id="purpose" tabIndex={-1} aria-labelledby="purpose-title" className="section-y relative isolate overflow-hidden bg-forest text-ivory">
      <Thread shape="field" reveal className="absolute inset-0 -z-10 h-full w-full text-sage/20" />
      <div className="shell">
        <h2 id="purpose-title" className="label">Our purpose</h2>
        <div className="mt-14 grid gap-y-16 lg:grid-12 lg:mt-24">
          <Reveal className="lg:col-span-6 lg:pr-6">
            <h3 className="label text-gold">Our mission</h3>
            <p className="display mt-6 text-[clamp(1.625rem,1.2rem+1.6vw,2.75rem)] leading-[1.24] tracking-[-0.018em]">{mission}</p>
          </Reveal>
          <Reveal delay={140} className="border-t border-ivory/25 pt-16 lg:col-span-5 lg:col-start-8 lg:mt-44 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <h3 className="label text-gold">Our vision</h3>
            <p className="display mt-6 text-[clamp(1.625rem,1.2rem+1.6vw,2.75rem)] leading-[1.24] tracking-[-0.018em]">{vision}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/** The quieter version on the About page: two ruled lines on sage. */
export function MissionVisionCompact() {
  return (
    <section aria-label="Mission and vision" className="bg-sage text-forest">
      <div className="shell py-[clamp(4rem,3rem+4vw,7rem)]">
        {[
          ['Our mission', mission],
          ['Our vision', vision],
        ].map(([title, text], i) => (
          <Reveal key={title} className={`grid gap-y-4 lg:grid-12 ${i ? 'mt-10 border-t border-forest/25 pt-10 lg:mt-14 lg:pt-14' : ''}`}>
            <h2 className="display text-sub italic lg:col-span-4">{title}</h2>
            <p className="display text-lead lg:col-span-7 lg:col-start-6">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
