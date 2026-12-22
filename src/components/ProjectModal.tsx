import { useState } from 'react'
import { enquiryLink } from '../data/enquiry'
import type { Project } from '../data/projects'
import { ButtonLink } from './Actions'
import { CloseButton, Dialog } from './Dialog'
import { Photo } from './Photo'

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  // Keeps the content in place while the panel slides away
  const [shown, setShown] = useState(project)
  if (project && project !== shown) setShown(project)

  return (
    <Dialog
      open={project !== null}
      onClose={onClose}
      labelledBy="project-title"
      className="dialog-panel ml-auto h-dvh w-full overflow-y-auto bg-ivory text-charcoal lg:w-[min(76rem,90vw)] lg:overflow-hidden"
    >
      {shown && (
        <div className="lg:grid lg:h-full lg:grid-cols-[5fr_6fr]">
          <Photo id={shown.photo} priority sizes="(min-width: 64rem) 42vw, 100vw" className="h-[52svh] lg:h-full" />
          <div className="lg:h-full lg:overflow-y-auto lg:overscroll-contain">
            <div className="sticky top-0 z-20 flex justify-end bg-ivory px-(--gutter) py-3 text-forest max-lg:fixed max-lg:right-0 max-lg:top-0 max-lg:px-5 max-lg:py-1.5 lg:px-14 lg:pt-6">
              <CloseButton onClick={onClose} />
            </div>
            <div className="px-(--gutter) pb-16 pt-10 lg:px-14 lg:pt-8">
              {shown.status && <p className="label mb-5 text-forest">{shown.status}</p>}
              <h2 id="project-title" className="display text-title text-forest">{shown.title}</h2>
              <dl className="my-10 max-w-[36rem]">
                {[
                  ['Purpose', shown.purpose],
                  ['Who it’s for', shown.audience],
                  ['Intended impact', shown.impact],
                ].map(([term, detail]) => (
                  <div key={term} className="border-t border-forest/25 py-6">
                    <dt className="font-semibold text-forest">{term}</dt>
                    <dd className="display mt-2 text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] leading-snug text-forest">{detail}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <ButtonLink to={enquiryLink('partnership', shown.id)} tone="forest" onClick={onClose}>
                  Partner on This Project
                </ButtonLink>
              </div>
              <p className="mt-8 text-[0.9375rem]">The photograph is illustrative and is not from the project itself.</p>
            </div>
          </div>
        </div>
      )}
    </Dialog>
  )
}
