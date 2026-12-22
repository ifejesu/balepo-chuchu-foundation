import type { PhotoId } from './photos'
import type { InterestId } from './enquiry'

export type Project = {
  id: InterestId
  title: string
  teaser: string
  purpose: string
  audience: string
  impact: string
  photo: PhotoId
  status?: string
}

export const projects: Project[] = [
  {
    id: 'the-weight-we-carry',
    title: 'The Weight We Carry',
    teaser: 'The pressure to stay strong when life gets difficult.',
    purpose: 'Personal stories explore why people hide their struggles from those closest to them.',
    audience: 'People who feel expected to cope alone, and those who care about them.',
    impact: 'Make it easier to ask for help and recognise when someone needs a listening ear.',
    photo: 'projectWeight',
  },
  {
    id: 'threads-of-tomorrow',
    title: 'Threads of Tomorrow',
    teaser: 'How an opportunity can change a young person’s plans.',
    purpose: 'Explore how young people find a way forward after setbacks.',
    audience: 'Young people weighing their next steps in education or work.',
    impact: 'Help young people see new possibilities and choose a practical next step.',
    photo: 'projectThreads',
    status: 'Proposed',
  },
  {
    id: 'mental-notes-from-the-solar',
    title: 'Mental Notes from the Solar',
    teaser: 'Everyday moments that invite us to pause and reflect.',
    purpose: 'Use creative stories to open conversations about everyday emotions.',
    audience: 'Young people and community members who find it hard to describe how they feel.',
    impact: 'Help people name their emotions and talk about them with someone they trust.',
    photo: 'projectSolar',
  },
]
