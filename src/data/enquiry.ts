/** Options for the enquiry form. Shared by the browser and the server, so keep it dependency-free. */

export const enquiryTypes = [
  { id: 'general', label: 'General Enquiry', askInterest: false },
  { id: 'volunteering', label: 'Volunteering', askInterest: true },
  { id: 'partnership', label: 'Partnership', askInterest: true },
  { id: 'sponsorship', label: 'Corporate Sponsorship', askInterest: true },
  { id: 'programme-support', label: 'Programme Support', askInterest: true },
  { id: 'creative-collaboration', label: 'Creative Collaboration', askInterest: true },
  { id: 'donation', label: 'Donation Enquiry', askInterest: true },
  { id: 'media', label: 'Media and Press', askInterest: false },
] as const

export const interests = [
  { id: 'mental-health-awareness', label: 'Mental Health Awareness and Advocacy' },
  { id: 'boy-child-development', label: 'Boy-Child Development and Rehabilitation' },
  { id: 'youth-empowerment', label: 'Youth Empowerment and Skills Development' },
  { id: 'safe-spaces', label: 'Safe Spaces and Community Support' },
  { id: 'film-art-storytelling', label: 'Film, Art and Storytelling' },
  { id: 'the-weight-we-carry', label: 'The Weight We Carry' },
  { id: 'threads-of-tomorrow', label: 'Threads of Tomorrow' },
  { id: 'mental-notes-from-the-solar', label: 'Mental Notes from the Solar' },
  { id: 'general-support', label: 'General Foundation Support' },
] as const

export type EnquiryTypeId = (typeof enquiryTypes)[number]['id']
export type InterestId = (typeof interests)[number]['id']

/** Link to the contact form with the right options already chosen. */
export function enquiryLink(type: EnquiryTypeId, interest?: InterestId) {
  return `/get-involved?enquiry=${type}${interest ? `&interest=${interest}` : ''}#contact`
}
