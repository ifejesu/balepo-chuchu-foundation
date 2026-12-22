import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { metaFor } from '../data/seo'

/** Keeps the document head right as people move between pages. The first load is written at build time. */
export function SEO() {
  const { pathname } = useLocation()
  useEffect(() => {
    const { title, description } = metaFor(pathname)
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(pathname, canonical.href).href
  }, [pathname])
  return null
}
