import type { EnquiryTypeId } from './enquiry'

export const pathways: { title: string; text: string; action: string; type: EnquiryTypeId }[] = [
  {
    title: 'Become a Volunteer',
    text: 'Give your time at a workshop or community event.',
    action: 'Offer your time',
    type: 'volunteering',
  },
  {
    title: 'Partner With Us',
    text: 'Plan a joint initiative with the foundation.',
    action: 'Discuss a partnership',
    type: 'partnership',
  },
  {
    title: 'Support a Programme',
    text: 'Offer equipment, expertise or space for a programme.',
    action: 'Choose a programme',
    type: 'programme-support',
  },
  {
    title: 'Corporate Sponsorship',
    text: 'Fund a project through your organisation.',
    action: 'Explore sponsorship',
    type: 'sponsorship',
  },
  {
    title: 'Creative Collaboration',
    text: 'Contribute film, photography, art or writing.',
    action: 'Propose a collaboration',
    type: 'creative-collaboration',
  },
  {
    title: 'Donate',
    text: 'Ask how to make a financial contribution.',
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
