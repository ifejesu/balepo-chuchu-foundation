import { enquiryTypes, interests } from '../data/enquiry.js'

/** Used by the form for instant feedback and by the server as the real check. */

export type Enquiry = {
  name: string
  email: string
  phone: string
  organisation: string
  type: string
  interest: string
  message: string
  consent: boolean
}
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const emptyEnquiry: Enquiry = {
  name: '', email: '', phone: '', organisation: '', type: 'general', interest: '', message: '', consent: false,
}

export const asksInterest = (type: string) => enquiryTypes.some((t) => t.id === type && t.askInterest)

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {}
  if (e.name.trim().length < 2) errors.name = 'Please enter your full name.'
  else if (e.name.length > 120) errors.name = 'Please shorten your name to 120 characters or fewer.'

  if (!e.email.trim()) errors.email = 'Please enter your email address.'
  else if (e.email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.email.trim()))
    errors.email = 'Please enter a complete email address, such as name@example.com.'

  if (e.phone.trim() && !/^\+?[\d\s().-]{7,24}$/.test(e.phone.trim()))
    errors.phone = 'Please check this phone number, or leave it blank.'

  if (e.organisation.length > 160) errors.organisation = 'Please shorten this to 160 characters or fewer.'
  if (!enquiryTypes.some((t) => t.id === e.type)) errors.type = 'Please choose an enquiry type.'
  if (e.interest && !interests.some((i) => i.id === e.interest)) errors.interest = 'Please choose from the list.'

  if (e.message.trim().length < 10) errors.message = 'Please tell us a little more, in at least 10 characters.'
  else if (e.message.length > 5000) errors.message = 'Please shorten your message to 5,000 characters or fewer.'

  if (!e.consent) errors.consent = 'Please confirm that we may use your details to reply.'
  return errors
}
