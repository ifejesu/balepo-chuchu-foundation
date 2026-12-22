import { founder } from '../data/site'
import { Reveal } from './ScrollReveal'
import { Label } from './SectionHeading'

/** Typography-led for now. Gains a portrait and a message once they are added in src/data/site.ts. */
export function FounderIntroduction() {
  const { nameLines, knownAs, role, portrait, message } = founder
  return (
    <section aria-labelledby="founder-name" className="section-y overflow-hidden">
      <div className="shell text-forest">
        <Label>The founder</Label>
        <div className={portrait ? 'mt-10 grid items-end gap-y-12 lg:grid-12' : 'mt-8 lg:mt-10'}>
          <Reveal className={portrait ? 'lg:col-span-7' : ''}>
            <h2
              id="founder-name"
              className={`display leading-[0.94] tracking-[-0.042em] ${portrait ? 'text-hero' : 'text-[clamp(2.875rem,0.3rem+11.4vw,12.25rem)]'}`}
            >
              {nameLines.map((line, i) => (
                <span key={line} className={`block ${i === 1 && !portrait ? 'lg:pl-[8%]' : ''}`}>
                  {line}
                  {i === nameLines.length - 1 && (
                    <>
                      {' '}
                      <em className="text-[0.5em] tracking-[-0.02em] text-terracotta max-sm:block max-sm:mt-3">({knownAs})</em>
                    </>
                  )}
                </span>
              ))}
            </h2>
            <p className="mt-10 border-t border-forest/25 pt-5 font-semibold lg:mt-14">{role}</p>
          </Reveal>
          {portrait && (
            <img src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} loading="lazy" className="w-full lg:col-span-4 lg:col-start-9" />
          )}
        </div>
        {message.length > 0 && (
          <div className="mt-14 max-w-[46rem] space-y-6 text-charcoal lg:ml-auto">
            {message.map((paragraph) => <p key={paragraph} className="display text-lead">{paragraph}</p>)}
          </div>
        )}
      </div>
    </section>
  )
}
