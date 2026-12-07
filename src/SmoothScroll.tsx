import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)
let activeScroll: Lenis | null = null

export function scrollToPosition(top: number) {
  if (activeScroll) activeScroll.scrollTo(top, { immediate: true, force: true })
  else window.scrollTo({ top, behavior: 'instant' })
}

// Activa o desactiva la inercia de la rueda (Lenis) sin detener el scroll: desactivada, la rueda usa el scroll nativo.
// Sirve para secciones fijas donde la inercia estorba. Recuerda el estado si Lenis se reconfigura.
let wheelSmoothing = true
export function setSmoothWheel(enabled: boolean) {
  wheelSmoothing = enabled
  if (activeScroll) activeScroll.options.smoothWheel = enabled
}

// Desplazamiento animado con duración fija; si el usuario vuelve a hacer scroll, toma el control.
export function scrollToAnimated(top: number, duration: number, onComplete?: () => void) {
  if (activeScroll) activeScroll.scrollTo(top, { duration, easing: (t: number) => gsap.parseEase('power3.inOut')(t), force: true, onComplete })
  else { window.scrollTo({ top, behavior: 'smooth' }); window.setTimeout(() => onComplete?.(), duration * 1000) }
}

export function scrollToTop() {
  scrollToPosition(0)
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
        instance.options.smoothWheel = wheelSmoothing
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
