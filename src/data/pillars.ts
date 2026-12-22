import type { PhotoId } from './photos'
import type { InterestId } from './enquiry'

export type Pillar = {
  id: InterestId
  title: string
  summary: string
  /** Three at most, shown as one line of text. */
  activities: string[]
  photo: PhotoId
}

export const pillars: Pillar[] = [
  {
    id: 'mental-health-awareness',
    title: 'Mental Health Awareness and Advocacy',
    summary:
      'Promoting open conversations about mental health and emotional well-being, particularly among young people.',
    activities: ['Awareness campaigns', 'Community conversations', 'Referral to qualified support services'],
    photo: 'pillarAwareness',
  },
  {
    id: 'boy-child-development',
    title: 'Boy-Child Development and Rehabilitation',
    summary:
      'Creating supportive environments where boys and young men can develop emotional intelligence, positive values and a stronger sense of purpose.',
    activities: ['Mentorship', 'Life skills', 'Educational and social reintegration'],
    photo: 'pillarBoys',
  },
  {
    id: 'youth-empowerment',
    title: 'Youth Empowerment and Skills Development',
    summary:
      'Helping young people build the knowledge, confidence and practical skills they need for personal and economic independence.',
    activities: ['Creative and digital skills training', 'Career mentorship', 'Entrepreneurship education'],
    photo: 'pillarSkills',
  },
  {
    id: 'safe-spaces',
    title: 'Safe Spaces and Community Support',
    summary:
      'Creating welcoming, nonjudgmental environments where individuals can share experiences and access appropriate support.',
    activities: ['Guided listening sessions', 'Peer support', 'Well-being workshops'],
    photo: 'pillarSpaces',
  },
  {
    id: 'film-art-storytelling',
    title: 'Film, Art and Storytelling for Social Change',
    summary:
      'Using the power of visual storytelling to amplify unheard voices, encourage empathy and inspire action.',
    activities: ['Documentaries and short films', 'Photography exhibitions', 'Community storytelling'],
    photo: 'pillarFilm',
  },
]
