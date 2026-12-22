import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Arrow } from './Arrow'

const tones = {
  ivory: 'bg-ivory text-forest hover:bg-sage',
  forest: 'bg-forest text-ivory hover:bg-deep',
}

export const buttonClass = (tone: keyof typeof tones) =>
  `group inline-flex min-h-13 items-center justify-center gap-3 rounded-[3px] px-7 py-3.5 text-base font-semibold leading-tight transition-colors duration-300 ${tones[tone]}`

export function ButtonLink({ to, tone, children, onClick }: { to: string; tone: keyof typeof tones; children: ReactNode; onClick?: () => void }) {
  return (
    <Link to={to} className={buttonClass(tone)} onClick={onClick}>
      {children}
      <Arrow to="up" />
    </Link>
  )
}

export function TextLink({ to, children, arrow = 'right' }: { to: string; children: ReactNode; arrow?: 'right' | 'down' }) {
  return (
    <Link to={to} className="group inline-flex min-h-11 items-center gap-3 text-base font-semibold">
      <span className="link">{children}</span>
      <Arrow to={arrow} />
    </Link>
  )
}
