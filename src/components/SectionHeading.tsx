import type { ReactNode } from 'react'

export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`label ${className}`}>{children}</p>
}

export function SectionHeading({ label, children, className = '' }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {label && <Label className="mb-6 lg:mb-8">{label}</Label>}
      <h2 className="display text-title">{children}</h2>
    </div>
  )
}
