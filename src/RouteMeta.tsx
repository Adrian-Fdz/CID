import { useEffect } from 'react'
import { NOT_FOUND_META, ROUTE_META, SITE_URL } from './site'

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.append(element)
  }
  element.content = content
}

function setCanonical(href: string | null) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!href) { link?.remove(); return }
  if (!link) {
    link = document.createElement('link')
    link.rel = 'canonical'
    document.head.append(link)
  }
  link.href = href
}

// Título, descripción, canonical y Open Graph de cada ruta. Las rutas desconocidas (404) se marcan noindex.
export default function RouteMeta({ pathname }: { pathname: string }) {
  useEffect(() => {
    const known = ROUTE_META[pathname]
    const meta = known ?? NOT_FOUND_META
    const url = SITE_URL + (pathname === '/' ? '/' : pathname)
    document.title = meta.title
    setMeta('name', 'description', meta.description)
    setMeta('name', 'robots', known ? 'index, follow' : 'noindex, follow')
    setMeta('property', 'og:title', meta.title)
    setMeta('property', 'og:description', meta.description)
    setMeta('property', 'og:url', url)
    setCanonical(known ? url : null)
  }, [pathname])
  return null
}
