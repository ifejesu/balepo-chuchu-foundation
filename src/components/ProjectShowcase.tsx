import { useState } from 'react'
import { projects, type Project } from '../data/projects'
import { Arrow } from './Arrow'
import { Photo } from './Photo'
import { ProjectModal } from './ProjectModal'
import { Reveal } from './ScrollReveal'
import { SectionHeading } from './SectionHeading'

function OpenButton({ project, onOpen, className }: { project: Project; onOpen: (p: Project) => void; className: string }) {
  return (
    <h3 className={`display ${className}`}>
      {/* The button's hit area stretches over the whole feature */}
      <button type="button" aria-haspopup="dialog" onClick={() => onOpen(project)} className="text-left after:absolute after:inset-0 after:z-10 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-current">
        {project.title}
      </button>
    </h3>
  )
}

function Secondary({ project, onOpen, frame, sizes }: { project: Project; onOpen: (p: Project) => void; frame: string; sizes: string }) {
  return (
    <article className="group relative text-forest">
      <Reveal kind="photo">
        <Photo id={project.photo} decorative sizes={sizes} className={`photo-zoom ${frame}`} />
      </Reveal>
      <div className="mt-6 flex items-start justify-between gap-6">
        <OpenButton project={project} onOpen={onOpen} className="text-[clamp(1.875rem,1.4rem+1.9vw,3.125rem)] leading-[1.05] tracking-[-0.025em]" />
        <Arrow to="up" className="mt-2 text-[1.5rem] lg:mt-3 lg:text-[1.75rem]" />
      </div>
      <p className="mt-3 max-w-[27rem] text-charcoal">{project.teaser}</p>
    </article>
  )
}

export function ProjectShowcase() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [featured, second, third] = projects as [Project, Project, Project]

  return (
    <section id="projects" tabIndex={-1} className="section-y bg-sage">
      <div className="shell">
        <Reveal className="grid items-end gap-y-8 text-forest lg:grid-12">
          <SectionHeading label="Signature projects" className="lg:col-span-7">
            Stories that <em>start conversations.</em>
          </SectionHeading>
          <p className="max-w-[36rem] text-charcoal lg:col-span-5 lg:col-start-8 lg:pb-2">
            Through creative storytelling and community-led initiatives, we explore the experiences that often go
            unspoken and the possibilities that emerge when people are given a voice.
          </p>
        </Reveal>
      </div>

      {/* Lead feature, set like a title card */}
      <article className="group relative mt-14 text-white lg:mt-20">
        <Reveal kind="photo">
          <Photo id={featured.photo} decorative sizes="(min-width: 40rem) 100vw, 150vw" className="photo-zoom aspect-[3/4] sm:aspect-[3/2] lg:aspect-[2/1] lg:max-h-[92vh] lg:w-full" />
        </Reveal>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(9_28_23/0.86)_0%,rgb(9_28_23/0.35)_38%,transparent_68%)]" />
        <div className="shell absolute inset-x-0 bottom-0 pb-8 lg:pb-14">
          <div className="flex items-end justify-between gap-6">
            <OpenButton project={featured} onOpen={setSelected} className="text-[clamp(3rem,0.9rem+8vw,8.5rem)] leading-[0.93] tracking-[-0.038em]" />
            <Arrow to="up" className="mb-2 text-[1.75rem] lg:mb-5 lg:text-[3rem]" />
          </div>
          <p className="mt-4 max-w-[32rem] text-white/90 lg:mt-6">{featured.teaser}</p>
        </div>
      </article>

      <div className="shell mt-16 grid gap-y-16 lg:grid-12 lg:mt-24">
        <div className="mr-[8%] sm:mr-[30%] lg:col-span-5 lg:mr-0">
          <Secondary project={second} onOpen={setSelected} frame="aspect-[4/5]" sizes="(min-width: 64rem) 40vw, 90vw" />
        </div>
        <div className="ml-[8%] sm:ml-[20%] lg:col-span-6 lg:col-start-7 lg:ml-0 lg:mt-40">
          <Secondary project={third} onOpen={setSelected} frame="aspect-[5/4]" sizes="(min-width: 64rem) 48vw, 90vw" />
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
