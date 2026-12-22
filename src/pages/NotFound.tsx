import { ButtonLink } from '../components/Actions'

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col items-start justify-end pb-24 pt-40 text-forest">
      <h1 className="display text-hero max-w-[11em]">This page <em>isn’t here.</em></h1>
      <p className="mb-9 mt-7 max-w-[32rem] text-charcoal">The address may have changed, or the link may be incomplete. The homepage is a good place to pick up again.</p>
      <ButtonLink to="/" tone="forest">Go to the homepage</ButtonLink>
    </section>
  )
}
