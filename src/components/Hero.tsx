import type { CSSProperties } from 'react'
import { ButtonLink, TextLink } from './Actions'
import { Photo } from './Photo'
import { Label } from './SectionHeading'
import { Thread } from './Thread'

const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[max(43rem,100svh)] lg:min-h-[max(38rem,100svh)] flex-col justify-end overflow-hidden bg-deep text-white">
      <Photo id="hero" priority sizes="(min-width: 64rem) max(100vw, 130vh), max(100vw, 85vh)" className="settle !absolute inset-x-0 top-0 -z-20 h-[64%] lg:h-full" />
      {/* Readability only: darkest where the words sit, clear over the subject */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(9_44_36)_0%,rgb(9_44_36)_37%,rgb(9_44_36/0.72)_56%,rgb(9_44_36/0)_74%,rgb(9_28_23/0.45)_100%)] lg:bg-[linear-gradient(78deg,rgb(9_28_23/0.88)_0%,rgb(9_28_23/0.62)_34%,rgb(9_28_23/0.1)_64%),linear-gradient(to_bottom,rgb(9_28_23/0.45)_0%,transparent_22%)]" />

      <div className="shell pb-[clamp(2rem,5.5vh,4.5rem)] pt-32">
        <div className="enter" style={delay(80)}>
          <Label>Balepo Chuchu Foundation</Label>
        </div>
        <h1 className="display text-hero mt-6 tracking-[-0.022em] [word-spacing:0.05em] lg:mt-7">
          <span className="enter block" style={delay(160)}>Every Mind Matters.</span>{' '}
          <span className="enter block" style={delay(260)}>Every Story Deserves</span>{' '}
          <span className="enter block w-fit" style={delay(360)}>
            <em className="relative">
              to Be Heard.
              <Thread shape="underline" className="absolute -bottom-[0.2em] left-0 h-[0.2em] w-full text-gold" />
            </em>
          </span>
        </h1>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-10 lg:mt-12">
          <div className="enter" style={delay(480)}>
            <p className="max-w-[35rem] text-white/90">
              Building healthier minds, empowering young people and creating meaningful change through compassion,
              community and storytelling.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-3">
              <ButtonLink to="/#our-work" tone="ivory">Explore Our Work</ButtonLink>
              <TextLink to="/about#purpose">Discover Our Mission</TextLink>
            </div>
          </div>
          <div className="enter hidden items-center gap-4 text-[0.9375rem] font-semibold lg:flex" style={delay(700)} aria-hidden="true">
            Scroll
            <span className="block h-16 w-px origin-top bg-white/70" />
          </div>
        </div>
      </div>
    </section>
  )
}
