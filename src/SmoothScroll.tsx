import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)
let activeScroll: Lenis | null = null

export function scrollToTop() {
  if (activeScroll) activeScroll.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo({ top: 0, behavior: 'instant' })
}

export function scrollToElement(element: HTMLElement) {
  if (activeScroll) activeScroll.scrollTo(element, { offset: -(parseFloat(getComputedStyle(element).scrollMarginTop) || 90) })
  else element.scrollIntoView({ behavior: 'instant' })
}

export default function SmoothScroll() {
  const { pathname } = useLocation()
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let instance: Lenis | null = null
    const tick = (time: number) => instance?.raf(time * 1000)
    const configure = () => {
      instance?.destroy()
      instance = null
      activeScroll = null
      if (!preference.matches) {
        instance = new Lenis({ lerp: .055, wheelMultiplier: .8, smoothWheel: true, syncTouch: false, anchors: true })
        instance.on('scroll', ScrollTrigger.update)
        activeScroll = instance
      }
    }
    configure()
    gsap.ticker.add(tick)
    preference.addEventListener('change', configure)
    return () => { preference.removeEventListener('change', configure); gsap.ticker.remove(tick); instance?.destroy(); activeScroll = null }
  }, [])

  useEffect(() => { scrollToTop() }, [pathname])
  return null
}
