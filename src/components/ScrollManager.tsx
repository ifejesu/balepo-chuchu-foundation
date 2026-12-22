import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'
import { scrollToId, scrollToTop } from '../lib/scroll'

/** Scroll position and focus after client-side navigation. Back and forward are left to the browser. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const previous = useRef<{ pathname: string; key: string }>(null)

  useEffect(() => {
    const from = previous.current
    previous.current = { pathname, key }
    if (!from || from.key === key || type === 'POP') return
    const samePage = from.pathname === pathname
    if (hash) scrollToId(hash.slice(1), !samePage)
    else if (samePage) scrollToTop()
    else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key, type])
  return null
}
