import type { PhotoId } from './photos'
import type { InterestId } from './enquiry'

export type Project = {
  id: InterestId
  title: string
  /** One line for the homepage. */
  teaser: string
  description: string
  purpose: string
  focus: string[]
  photo: PhotoId
  /** Optional, e.g. 'In development'. Shown only once the foundation has confirmed it. */
  status?: string
}

export const projects: Project[] = [
  {
    id: 'the-weight-we-carry',
    title: 'The Weight We Carry',
    teaser: 'Exploring the invisible emotional burdens individuals carry.',
    description:
      'A storytelling and advocacy initiative exploring the invisible emotional burdens individuals carry, including social expectations, personal struggles and the pressure to remain strong.',
    purpose:
      'To give language to what is often carried in silence, and to challenge the idea that being strong means saying nothing.',
    focus: ['Invisible emotional burdens', 'Social expectations', 'Personal struggles', 'The pressure to remain strong'],
    photo: 'projectWeight',
  },
  {
    id: 'threads-of-tomorrow',
    title: 'Threads of Tomorrow',
    teaser: 'Resilience, opportunity and the potential of young people.',
    description:
      'A proposed empowerment and storytelling initiative exploring resilience, opportunity and the potential of young people to shape a better future.',
    purpose:
      'To look at what becomes possible when young people have the opportunity to develop their potential and shape what comes next.',
    focus: ['Resilience', 'Opportunity', 'The potential of young people', 'Shaping a better future'],
    photo: 'projectThreads',
  },
  {
    id: 'mental-notes-from-the-solar',
    title: 'Mental Notes from the Solar',
    teaser: 'Honest reflection and conversation around emotional well-being.',
    description:
      'A creative mental health storytelling project intended to encourage honest reflection, meaningful conversations and awareness around emotional well-being.',
    purpose:
      'To use creative storytelling as an invitation to pause, reflect honestly and talk about emotional well-being.',
    focus: ['Honest reflection', 'Meaningful conversations', 'Awareness around emotional well-being'],
    photo: 'projectSolar',
  },
]
