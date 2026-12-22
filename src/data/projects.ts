import type { PhotoId } from './photos'
import type { InterestId } from './enquiry'

export type Project = {
  id: InterestId
  title: string
  /** One line for the homepage. */
  teaser: string
  purpose: string
  audience: string
  impact: string
  photo: PhotoId
  /** Optional, e.g. 'In development'. Shown only once the foundation has confirmed it. */
  status?: string
}

export const projects: Project[] = [
  {
    id: 'the-weight-we-carry',
    title: 'The Weight We Carry',
    teaser: 'The invisible burdens people carry, and the pressure to remain strong.',
    purpose:
      'To explore the emotional burdens people carry unseen, and to challenge the idea that being strong means staying silent.',
    audience: 'People living with social expectations and private struggles, and those close to them.',
    impact: 'Less stigma around speaking up, and more people able to recognise when someone needs support.',
    photo: 'projectWeight',
  },
  {
    id: 'threads-of-tomorrow',
    title: 'Threads of Tomorrow',
    teaser: 'Resilience, opportunity and the potential of young people.',
    purpose:
      'A proposed initiative to tell stories of resilience and opportunity, and to support young people in shaping their future.',
    audience: 'Young people and young adults, particularly in underserved communities.',
    impact: 'Young people with greater confidence in their potential and a clearer view of what is possible.',
    photo: 'projectThreads',
  },
  {
    id: 'mental-notes-from-the-solar',
    title: 'Mental Notes from the Solar',
    teaser: 'Honest reflection and conversation about emotional well-being.',
    purpose:
      'To use creative storytelling to encourage honest reflection and meaningful conversations about emotional well-being.',
    audience: 'Young people, and anyone who finds it hard to put their feelings into words.',
    impact: 'Greater awareness of emotional well-being, and more open conversations about it.',
    photo: 'projectSolar',
  },
]
