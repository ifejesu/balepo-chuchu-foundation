const behaviour = (): ScrollBehavior => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: behaviour() })
  document.getElementById('main')?.focus({ preventScroll: true })
}

/** Scrolls to a section and moves keyboard focus there. The offset for the header is set in CSS. */
export function scrollToId(id: string, instant = false) {
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({ behavior: instant ? 'instant' : behaviour() })
  target.focus({ preventScroll: true })
}
