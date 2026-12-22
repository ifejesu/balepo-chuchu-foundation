import type { EnquiryTypeId } from './enquiry'

export const pathways: { title: string; text: string; action: string; type: EnquiryTypeId }[] = [
  {
    title: 'Become a Volunteer',
    text: 'Give your time and skills to our community activities.',
    action: 'Offer your time',
    type: 'volunteering',
  },
  {
    title: 'Partner With Us',
    text: 'Develop programmes with us that create lasting change.',
    action: 'Discuss a partnership',
    type: 'partnership',
  },
  {
    title: 'Support a Programme',
    text: 'Advance one area of our work with resources or expertise.',
    action: 'Choose a programme',
    type: 'programme-support',
  },
  {
    title: 'Corporate Sponsorship',
    text: 'Support purpose-driven projects through your organisation.',
    action: 'Explore sponsorship',
    type: 'sponsorship',
  },
  {
    title: 'Creative Collaboration',
    text: 'Tell stories that matter through film, photography, art or writing.',
    action: 'Propose a collaboration',
    type: 'creative-collaboration',
  },
  {
    title: 'Donate',
    text: 'Ask how you can support the foundation financially.',
    action: 'Enquire about donating',
    type: 'donation',
  },
]

/** The shorter list on the homepage. */
export const invitations: { title: string; type: EnquiryTypeId }[] = [
  { title: 'Volunteer', type: 'volunteering' },
  { title: 'Partner With Us', type: 'partnership' },
  { title: 'Support a Programme', type: 'programme-support' },
  { title: 'Collaborate With Us', type: 'creative-collaboration' },
  { title: 'Enquire About Donating', type: 'donation' },
]
