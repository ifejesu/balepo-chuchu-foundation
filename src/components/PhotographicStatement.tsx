import { Photo } from './Photo'
import { Reveal } from './ScrollReveal'

export function PhotographicStatement() {
  return (
    <section aria-label="What we believe" className="relative isolate flex min-h-[max(36rem,100svh)] flex-col bg-deep text-white lg:min-h-[max(40rem,108vh)]">
      <Photo id="interlude" sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" className="!absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(9_28_23/0.72)_0%,rgb(9_28_23/0.12)_38%,rgb(9_28_23/0.12)_55%,rgb(9_28_23/0.82)_100%)]" />
      <div className="shell flex flex-1 flex-col justify-between gap-64 py-[clamp(4.5rem,9vw,8rem)]">
        <Reveal>
          <p className="display text-title max-w-[11em]">Everyone deserves to be heard.</p>
        </Reveal>
        <Reveal delay={120} className="lg:self-end lg:text-right">
          <p className="display text-title max-w-[13em] italic">Everyone deserves the opportunity to thrive.</p>
        </Reveal>
      </div>
    </section>
  )
}
