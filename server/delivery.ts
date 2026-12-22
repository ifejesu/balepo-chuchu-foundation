/**
 * Email delivery, isolated here so the provider can be swapped without touching anything else.
 * Currently Resend (https://resend.com), called directly so there is no SDK to maintain.
 */
type Email = { subject: string; text: string; replyTo: string }

const settings = () => ({
  key: process.env.RESEND_API_KEY,
  to: process.env.ENQUIRY_TO_EMAIL,
  from: process.env.ENQUIRY_FROM_EMAIL,
})

export const deliveryConfigured = () => Object.values(settings()).every(Boolean)

export async function deliver(email: Email) {
  const { key, to, from } = settings()
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from, to: [to], reply_to: email.replyTo, subject: email.subject, text: email.text }),
    signal: AbortSignal.timeout(8000),
  })
  if (!response.ok) throw new Error(`Resend answered ${response.status}: ${await response.text()}`)
}
