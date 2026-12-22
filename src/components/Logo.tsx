import { site } from '../data/site'

/** Two figures drawn as one unbroken line: one speaking, one listening. */
export function Mark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 44" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 38C3 20 9 5 20 5c9 0 13 7 13 15 0 8-5 14-11 14-5 0-8-4-8-9 0-8 8-13 17-13 14 0 13 27 30 27"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Temporary wordmark. Set `logo.src` in src/data/site.ts to replace it everywhere. */
export function Logo({ onDark = false, large = false }: { onDark?: boolean; large?: boolean }) {
  const { lineOne, lineTwo, src, srcOnDark } = site.logo
  if (src) return <img src={(onDark && srcOnDark) || src} alt={site.name} className={large ? 'h-20 w-auto' : 'h-11 w-auto'} />
  return (
    <span className="inline-flex items-center gap-3">
      <Mark className={large ? 'w-16' : 'w-10 sm:w-11'} />
      <span className="flex flex-col">
        <span className={`display leading-none tracking-[-0.02em] ${large ? 'text-[2.125rem]' : 'text-[1.375rem] sm:text-2xl'}`} style={{ fontWeight: 480 }}>
          {lineOne}
        </span>
        <span className={`font-semibold uppercase leading-none ${large ? 'mt-2.5 text-[0.8125rem] tracking-[0.44em]' : 'mt-1.5 text-[0.6875rem] tracking-[0.36em]'}`}>
          {lineTwo}
        </span>
      </span>
    </span>
  )
}
