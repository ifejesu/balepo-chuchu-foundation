import { enquiryTypes, interests } from '../src/data/enquiry.js'
import { asksInterest, validateEnquiry, type Enquiry } from '../src/lib/validateEnquiry.js'
import { deliver, deliveryConfigured } from './delivery.js'

const reply = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

const text = (value: unknown) => (typeof value === 'string' ? value : '')

/** Host-agnostic handler: takes a web Request and returns a web Response. */
export async function handleEnquiry(request: Request): Promise<Response> {
  if (request.method !== 'POST') return reply(405, { error: 'method' })

  const raw = await request.text()
  if (raw.length > 20_000) return reply(413, { error: 'too_large' })

  let body: Record<string, unknown>
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') throw new Error()
    body = parsed as Record<string, unknown>
  } catch {
    return reply(400, { error: 'invalid' })
  }

  // Spam checks: a field people never see, and a minimum time to fill in the form.
  // Rejections are reported honestly, in case a person trips one by accident.
  if (text(body.website) || !(Number(body.elapsed) >= 2500)) return reply(400, { error: 'spam' })

  const enquiry: Enquiry = {
    name: text(body.name),
    email: text(body.email),
    phone: text(body.phone),
    organisation: text(body.organisation),
    type: text(body.type),
    interest: asksInterest(text(body.type)) ? text(body.interest) : '',
    message: text(body.message),
    consent: body.consent === true,
  }
  const errors = validateEnquiry(enquiry)
  if (Object.keys(errors).length) return reply(422, { error: 'validation', errors })

  if (!deliveryConfigured()) return reply(503, { error: 'not_configured' })

  const type = enquiryTypes.find((t) => t.id === enquiry.type)!.label
  const interest = interests.find((i) => i.id === enquiry.interest)?.label
  const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim()
  try {
    await deliver({
      replyTo: enquiry.email.trim(),
      subject: `${type}: ${oneLine(enquiry.name)}`,
      text: [
        `Enquiry type: ${type}`,
        interest ? `Interest: ${interest}` : null,
        `Name: ${oneLine(enquiry.name)}`,
        `Email: ${enquiry.email.trim()}`,
        enquiry.phone.trim() ? `Phone: ${enquiry.phone.trim()}` : null,
        enquiry.organisation.trim() ? `Organisation: ${oneLine(enquiry.organisation)}` : null,
        '',
        enquiry.message.trim(),
      ].filter((line) => line !== null).join('\n'),
    })
  } catch (error) {
    console.error('Enquiry delivery failed:', error)
    return reply(502, { error: 'delivery' })
  }
  return reply(200, { ok: true })
}
