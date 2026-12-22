const turns = { up: 'rotate(-45deg)', right: 'none', down: 'rotate(90deg)' }

export function Arrow({ to = 'right', className = '' }: { to?: keyof typeof turns; className?: string }) {
  return (
    <span aria-hidden="true" className={`arrow arrow-${to} inline-flex shrink-0 ${className}`}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-[1.05em]" style={{ transform: turns[to] }}>
        <path d="M2.5 10h14.5M11.5 4.5 17 10l-5.500 5.500" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}
