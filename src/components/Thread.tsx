/** The brand motif: one continuous hand-drawn line. Used sparingly. */
const shapes = {
  /** Underlines a phrase */
  underline: {
    box: '0 0 400 22',
    d: 'M3 14C60 5 128 4 196 9c40 3 62 9 48 11-15 2-22-9 6-13 46-7 98-3 147 5',
    width: 2.4,
  },
  /** Very large, behind a section */
  field: {
    box: '0 0 1600 760',
    d: 'M-40 640C140 660 300 560 380 380 450 220 590 90 740 130c140 38 170 230 60 320-96 78-240 10-214-116C620 170 860 90 1040 190c170 95 140 330-10 356-120 20-190-100-120-196C1010 214 1300 240 1660 90',
    width: 1.4,
  },
}

export function Thread({ shape, className = '', reveal = false }: { shape: keyof typeof shapes; className?: string; reveal?: boolean }) {
  const { box, d, width } = shapes[shape]
  return (
    <svg
      viewBox={box}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio={shape === 'field' ? 'xMidYMid slice' : 'none'}
      className={`thread pointer-events-none ${className}`}
      data-reveal={reveal ? 'line' : undefined}
    >
      <path d={d} pathLength={1} stroke="currentColor" strokeWidth={width} strokeLinecap="round" />
    </svg>
  )
}
