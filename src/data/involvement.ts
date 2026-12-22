import type { EnquiryTypeId } from './enquiry'

export const pathways: { title: string; text: string; action: string; type: EnquiryTypeId }[] = [
  {
    title: 'Become a Volunteer',
    text: 'Contribute your time, skills and experience to support our initiatives and community activities.',
    action: 'Offer your time',
    type: 'volunteering',
  },
  {
    title: 'Partner With Us',
    text: 'Work with us to develop meaningful programmes and create opportunities for lasting social change.',
    action: 'Discuss a partnership',
    type: 'partnership',
  },
  {
    title: 'Support a Programme',
    text: 'Help advance a specific area of our work through resources, expertise or other forms of support.',
    action: 'Choose a programme',
    type: 'programme-support',
  },
  {
    title: 'Corporate Sponsorship',
    text: 'Explore opportunities for your organisation to support purpose-driven initiatives and social impact projects.',
    action: 'Explore sponsorship',
    type: 'sponsorship',
  },
  {
    title: 'Creative Collaboration',
    text: 'Join us as a filmmaker, photographer, artist, writer or creative professional to tell stories that matter.',
    action: 'Propose a collaboration',
    type: 'creative-collaboration',
  },
  {
    title: 'Donate',
    text: 'Express your interest in financially supporting the foundation and its future initiatives.',
    action: 'Express your interest',
    type: 'donation',
  },
]

/** The shorter list on the homepage. */
export const invitations: { title: string; type: EnquiryTypeId }[] = [
  { title: 'Volunteer', type: 'volunteering' },
  { title: 'Partner With Us', type: 'partnership' },
  { title: 'Support a Programme', type: 'programme-support' },
  { title: 'Collaborate With Us', type: 'creative-collaboration' },
]
