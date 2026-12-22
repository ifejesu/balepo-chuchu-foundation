import { TextLink } from './Actions'
import { Photo } from './Photo'
import { Reveal } from './ScrollReveal'
import { SectionHeading } from './SectionHeading'

export function FoundationIntroduction() {
  return (
    <section className="section-y !pb-0">
      <div className="shell lg:grid-12 lg:grid-rows-[auto_auto]">
        <Reveal className="lg:col-start-6 lg:col-end-13 lg:row-start-1 lg:pl-6">
          <SectionHeading label="Who we are" className="text-forest">
            Meaningful change begins when people <em className="text-terracotta">feel seen.</em>
          </SectionHeading>
        </Reveal>

        <Reveal kind="photo" className="mr-[14%] mt-12 sm:mr-[28%] lg:col-start-1 lg:col-end-6 lg:row-span-2 lg:row-start-1 lg:mr-0 lg:mt-0">
          <Photo id="introPortrait" sizes="(min-width: 64rem) 42vw, 86vw" className="aspect-[4/5] lg:aspect-[2/3] lg:-ml-[calc(var(--bleed)*0.55)]" />
        </Reveal>

        <div className="lg:col-start-6 lg:col-end-13 lg:row-start-2 lg:mt-14 lg:grid lg:grid-cols-7 lg:gap-x-8">
          <Reveal className="relative mt-12 lg:col-start-2 lg:col-end-7 lg:mt-0 xl:col-end-7">
            <p>
              The Balepo Chuchu Foundation is a Nigerian social impact organisation committed to promoting mental health
              awareness, strengthening emotional well-being and creating opportunities for young people to thrive.
            </p>
            <p className="mt-5">
              Through advocacy, education, creative storytelling and community engagement, we seek to challenge stigma,
              address overlooked emotional struggles and build a more compassionate society.
            </p>
            <div className="mt-7 text-forest">
              <TextLink to="/about">Get to Know Us</TextLink>
            </div>
          </Reveal>
          <Reveal
            kind="photo"
            delay={120}
            className="relative ml-[24%] mt-14 sm:ml-[42%] lg:col-span-6 lg:col-start-1 lg:-ml-[24%] lg:mr-[14%] lg:mt-12"
          >
            <Photo id="introMoment" sizes="(min-width: 64rem) 40vw, 76vw" className="aspect-[3/2] outline-[clamp(0.625rem,1vw,1rem)] outline-ivory" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
