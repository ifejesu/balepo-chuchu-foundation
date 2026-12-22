import { useEffect } from 'react'
import { useLocation } from 'react-router'
import type { CSSProperties, ReactNode } from 'react'

/** One observer for the whole page: marks elements as seen the first time they scroll into view. */
export function RevealObserver() {
  const { pathname } = useLocation()
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          // Anything already above the window (after a jump down the page) counts as seen too
          if (!isIntersecting && boundingClientRect.top > 0) continue
          target.setAttribute('data-seen', '')
          observer.unobserve(target)
        }
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.04 },
    )
    document.querySelectorAll('[data-reveal]:not([data-seen])').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [pathname])
  return null
}

type Props = { children: ReactNode; className?: string; delay?: number; kind?: 'text' | 'photo' }

export function Reveal({ children, className, delay = 0, kind = 'text' }: Props) {
  return (
    <div data-reveal={kind} className={className} style={delay ? ({ '--delay': `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </div>
  )
}
