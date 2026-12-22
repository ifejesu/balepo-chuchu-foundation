import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { enquiryTypes, interests } from '../data/enquiry'
import { privacyNotice } from '../data/privacy'
import { asksInterest, emptyEnquiry, validateEnquiry, type Enquiry, type EnquiryErrors } from '../lib/validateEnquiry'
import { buttonClass } from './Actions'
import { Arrow } from './Arrow'
import { CloseButton, Dialog } from './Dialog'

type Failure = 'not_configured' | 'spam' | 'network' | 'delivery'
type Status = 'idle' | 'sending' | 'sent' | Failure

const failures: Record<Failure, string> = {
  not_configured:
    'Our enquiry form is not connected yet, so your message has not been sent. What you wrote is still here if you would like to copy it and try again another day.',
  spam: 'We could not verify this submission, so your message has not been sent. Please wait a few seconds and try again.',
  network: 'We could not reach our server, so your message has not been sent. Please check your connection and try again.',
  delivery: 'Something went wrong on our side and your message has not been sent. Please try again in a few minutes.',
}

const order: (keyof Enquiry)[] = ['name', 'email', 'phone', 'organisation', 'type', 'interest', 'message', 'consent']

export function EnquiryForm() {
  const { search, key } = useLocation()
  const [values, setValues] = useState<Enquiry>(emptyEnquiry)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const form = useRef<HTMLFormElement>(null)
  const confirmation = useRef<HTMLHeadingElement>(null)
  const startedAt = useRef(0)

  // ?enquiry=partnership&interest=the-weight-we-carry chooses those options, on every visit to the link
  useEffect(() => {
    const params = new URLSearchParams(search)
    const type = enquiryTypes.find((t) => t.id === params.get('enquiry'))?.id
    const interest = interests.find((i) => i.id === params.get('interest'))?.id
    setValues((v) => ({ ...v, type: type ?? (interest ? 'programme-support' : 'general'), interest: interest ?? '' }))
    setErrors({})
    setStatus((s) => (s === 'sending' ? s : 'idle'))
  }, [search, key])

  useEffect(() => {
    if (status === 'sent') confirmation.current?.focus()
  }, [status])

  const set = <K extends keyof Enquiry>(field: K, value: Enquiry[K]) => {
    startedAt.current ||= Date.now()
    setValues((v) => ({ ...v, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const showErrors = (found: EnquiryErrors) => {
    setErrors(found)
    const first = order.find((f) => found[f])
    if (first) form.current?.querySelector<HTMLElement>(`#enquiry-${first}`)?.focus()
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const found = validateEnquiry(values)
    if (Object.keys(found).length) return showErrors(found)

    const website = new FormData(event.currentTarget).get('website')
    setStatus('sending')
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...values, website, elapsed: Date.now() - startedAt.current }),
      })
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string; errors?: EnquiryErrors } | null
      if (response.ok && result?.ok) {
        setValues(emptyEnquiry)
        startedAt.current = 0
        return setStatus('sent')
      }
      if (result?.errors) {
        setStatus('idle')
        return showErrors(result.errors)
      }
      // No JSON at all means the site is hosted without the function
      if (!result || result.error === 'not_configured') return setStatus('not_configured')
      setStatus(result.error === 'spam' ? 'spam' : 'delivery')
    } catch {
      setStatus('network')
    }
  }

  if (status === 'sent')
    return (
      <div role="status" className="flex min-h-80 flex-col items-start justify-center text-forest">
        <h3 ref={confirmation} tabIndex={-1} className="display text-title">Thank you. <em>Your message has been sent.</em></h3>
        <p className="mt-6 max-w-[32rem] text-charcoal">We will reply to the email address you gave us.</p>
        <button type="button" onClick={() => setStatus('idle')} className="link mt-8 min-h-11 font-semibold">Send another enquiry</button>
      </div>
    )

  const failure = status in failures ? failures[status as Failure] : null
  const input = (field: keyof Enquiry, optional = false) => ({
    id: `enquiry-${field}`,
    name: field,
    required: !optional,
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `enquiry-${field}-error` : undefined,
  })
  const text = (field: 'name' | 'email' | 'phone' | 'organisation' | 'message') => ({
    value: values[field],
    onChange: (e: { target: { value: string } }) => set(field, e.target.value),
    className: 'field',
  })

  return (
    <form ref={form} onSubmit={submit} noValidate aria-labelledby="enquiry-title" className="relative">
      <h3 id="enquiry-title" className="display text-sub mb-8 text-forest">
        {values.type === 'general' ? 'Send us a message' : enquiryTypes.find((t) => t.id === values.type)?.label}
      </h3>
      {values.type === 'donation' && (
        <p className="-mt-3 mb-9 max-w-[36rem]">
          Ask us how to donate. No payment is taken here. Please leave bank and card details out of your message.
        </p>
      )}
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
        <Field field="name" label="Full name" error={errors.name}>
          <input {...input('name')} {...text('name')} type="text" autoComplete="name" />
        </Field>
        <Field field="email" label="Email address" error={errors.email}>
          <input {...input('email')} {...text('email')} type="email" autoComplete="email" inputMode="email" />
        </Field>
        <Field field="phone" label="Phone number" optional error={errors.phone}>
          <input {...input('phone', true)} {...text('phone')} type="tel" autoComplete="tel" />
        </Field>
        <Field field="organisation" label="Organisation" optional error={errors.organisation}>
          <input {...input('organisation', true)} {...text('organisation')} type="text" autoComplete="organization" />
        </Field>

        <div className="md:col-span-2">
          <Field field="type" label="Enquiry type" error={errors.type}>
            <Select {...input('type')} value={values.type} onChange={(v) => set('type', v)}>
              {enquiryTypes.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
            </Select>
          </Field>
          <div className="fold" data-open={asksInterest(values.type)}>
            <div>
              <div className="pt-8">
                <Field field="interest" label="Programme or project of interest" optional error={errors.interest}>
                  <Select {...input('interest', true)} value={values.interest} onChange={(v) => set('interest', v)}>
                    <option value="">No preference</option>
                    {interests.map((i) => <option key={i.id} value={i.id}>{i.label}</option>)}
                  </Select>
                </Field>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <Field field="message" label="Message" error={errors.message} hint="Please leave out health information and other sensitive personal details.">
            <textarea
              {...input('message')}
              {...text('message')}
              rows={5}
              aria-describedby={`enquiry-message-hint${errors.message ? ' enquiry-message-error' : ''}`}
              className="field resize-y"
            />
          </Field>
        </div>
      </div>

      {/* People never see or reach this; automated submissions tend to fill it in */}
      <div aria-hidden="true" className="absolute -left-[200vw] top-0">
        <label>Leave this empty <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="mt-9">
        <div className="flex items-start gap-4">
          <input
            {...input('consent')}
            type="checkbox"
            checked={values.consent}
            onChange={(e) => set('consent', e.target.checked)}
            className="mt-0.5 size-6 shrink-0 accent-forest"
          />
          <div className="text-[1.0625rem] leading-relaxed">
            <label htmlFor="enquiry-consent">I agree that the foundation may use these details to reply to my enquiry.</label>{' '}
            <button type="button" aria-haspopup="dialog" onClick={() => setPrivacyOpen(true)} className="link font-semibold text-forest">
              Read the privacy notice
            </button>
          </div>
        </div>
        <FieldError field="consent" error={errors.consent} />
      </div>

      <div className="mt-10">
        <button type="submit" aria-disabled={status === 'sending'} className={`${buttonClass('forest')} w-full sm:w-auto aria-disabled:cursor-progress aria-disabled:opacity-80`}>
          {status === 'sending' ? 'Sending your message' : values.type === 'donation' ? 'Send Donation Enquiry' : 'Send Enquiry'}
          {status !== 'sending' && <Arrow />}
        </button>
        <div role="alert">
          {failure && <p className="mt-7 max-w-[38rem] border-t border-error pt-5 font-medium text-error">{failure}</p>}
        </div>
      </div>

      <Dialog
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        labelledBy="privacy-title"
        className="dialog-note m-auto max-h-[88dvh] w-[min(42rem,calc(100vw-2rem))] overflow-y-auto bg-ivory text-charcoal"
      >
        <div className="p-7 sm:p-12">
          <div className="flex items-start justify-between gap-6 text-forest">
            <h2 id="privacy-title" className="display text-sub">Privacy notice</h2>
            <CloseButton onClick={() => setPrivacyOpen(false)} className="-mt-1.5" />
          </div>
          <dl className="mt-8 space-y-6">
            {privacyNotice.map(({ heading, text }) => (
              <div key={heading} className="border-t border-forest/25 pt-5">
                <dt className="font-semibold text-forest">{heading}</dt>
                <dd className="mt-1">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Dialog>
    </form>
  )
}

function FieldError({ field, error }: { field: string; error?: string }) {
  return error ? <p id={`enquiry-${field}-error`} className="mt-2 text-[0.9375rem] font-medium text-error">{error}</p> : null
}

function Field(props: { field: keyof Enquiry; label: string; optional?: boolean; hint?: string; error?: string; children: ReactNode }) {
  const { field, label, optional, hint, error, children } = props
  return (
    <div>
      <label htmlFor={`enquiry-${field}`} className="text-base font-semibold text-forest">
        {label}
        {optional && <span className="font-normal text-charcoal/80"> (optional)</span>}
      </label>
      {children}
      {hint && <p id={`enquiry-${field}-hint`} className="mt-2 text-[0.9375rem] text-charcoal/85">{hint}</p>}
      <FieldError field={field} error={error} />
    </div>
  )
}

type SelectProps = { value: string; onChange: (value: string) => void; children: ReactNode; id: string; name: string; required: boolean }

function Select({ onChange, children, ...rest }: SelectProps) {
  return (
    <div className="relative">
      <select {...rest} onChange={(e) => onChange(e.target.value)} className="field appearance-none truncate pr-10">
        {children}
      </select>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 size-5 -translate-y-1/2 text-forest">
        <path d="m4 7.500 6 6 6-6" />
      </svg>
    </div>
  )
}
