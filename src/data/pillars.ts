import type { PhotoId } from './photos'
import type { InterestId } from './enquiry'

export type Pillar = {
  id: InterestId
  title: string
  summary: string
  photo: PhotoId
}

export const pillars: Pillar[] = [
  {
    id: 'mental-health-awareness',
    title: 'Mental Health Awareness and Advocacy',
    summary:
      'We use workshops and community conversations to help young people talk openly about mental health.',
    photo: 'pillarAwareness',
  },
  {
    id: 'boy-child-development',
    title: 'Boy-Child Development and Rehabilitation',
    summary:
      'Mentoring and life skills sessions help boys and young men express emotions and build healthy relationships.',
    photo: 'pillarBoys',
  },
  {
    id: 'youth-empowerment',
    title: 'Youth Empowerment and Skills Development',
    summary:
      'Photography workshops, digital skills training and career mentoring help young people explore ways to earn a living.',
    photo: 'pillarSkills',
  },
  {
    id: 'safe-spaces',
    title: 'Safe Spaces and Community Support',
    summary:
      'Guided listening sessions and peer conversations give people space to share experiences and find qualified support.',
    photo: 'pillarSpaces',
  },
  {
    id: 'film-art-storytelling',
    title: 'Film, Art and Storytelling for Social Change',
    summary:
      'Short films, photo exhibitions and community storytelling bring overlooked experiences to a wider audience.',
    photo: 'pillarFilm',
  },
]
