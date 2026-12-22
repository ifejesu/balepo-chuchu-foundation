import type { PhotoId } from './photos'
import type { InterestId } from './enquiry'

export type Pillar = {
  id: InterestId
  title: string
  summary: string
  focus: string[]
  photo: PhotoId
}

export const pillars: Pillar[] = [
  {
    id: 'mental-health-awareness',
    title: 'Mental Health Awareness and Advocacy',
    summary:
      'Promoting open conversations about mental health and emotional well-being, particularly among young people.',
    focus: [
      'Mental health education and awareness campaigns.',
      'Challenging stigma surrounding emotional struggles.',
      'Community conversations and outreach.',
      'Suicide prevention awareness and referral to qualified support services.',
      'Educational content, workshops and public engagement.',
    ],
    photo: 'pillarAwareness',
  },
  {
    id: 'boy-child-development',
    title: 'Boy-Child Development and Rehabilitation',
    summary:
      'Creating supportive environments where boys and young men can develop emotional intelligence, positive values and a stronger sense of purpose.',
    focus: [
      'Mentorship and positive role models.',
      'Emotional intelligence and healthy masculinity.',
      'Character development and life skills.',
      'Guidance for at-risk boys and young men.',
      'Educational and social reintegration through appropriate partnerships.',
    ],
    photo: 'pillarBoys',
  },
  {
    id: 'youth-empowerment',
    title: 'Youth Empowerment and Skills Development',
    summary:
      'Helping young people build the knowledge, confidence and practical skills required for personal and economic independence.',
    focus: [
      'Creative and digital skills training.',
      'Photography and filmmaking workshops.',
      'Career mentorship and professional development.',
      'Entrepreneurship education.',
      'Youth leadership and capacity building.',
    ],
    photo: 'pillarSkills',
  },
  {
    id: 'safe-spaces',
    title: 'Safe Spaces and Community Support',
    summary:
      'Creating welcoming, nonjudgmental environments where individuals can share experiences and access appropriate support.',
    focus: [
      'Guided listening sessions.',
      'Peer support and community conversations.',
      'Emotional well-being workshops.',
      'Community outreach.',
      'Referrals to qualified professionals where necessary.',
    ],
    photo: 'pillarSpaces',
  },
  {
    id: 'film-art-storytelling',
    title: 'Film, Art and Storytelling for Social Change',
    summary:
      'Using the power of visual storytelling to amplify unheard voices, encourage empathy and inspire action.',
    focus: [
      'Mental health documentaries.',
      'Social impact short films.',
      'Photography exhibitions.',
      'Community storytelling projects.',
      'Awareness campaigns and educational media.',
    ],
    photo: 'pillarFilm',
  },
]
