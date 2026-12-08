import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollToPlugin)

let scrollTween: gsap.core.Tween | undefined

export function scrollToPosition(top: number) {
  scrollTween?.kill()
  window.scrollTo({ top, behavior: 'instant' })
}

// Only animate deliberate jumps to a section. Wheel and touch use native scrolling.
export function scrollToAnimated(top: number, duration: number, onComplete?: () => void) {
  scrollTween?.kill()
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo({ top, behavior: 'instant' })
    onComplete?.()
    return
  }
  scrollTween = gsap.to(window, {
    scrollTo: { y: top, autoKill: true },
    duration, ease: 'power3.inOut', onComplete,
  })
}

export function scrollToTop() {
  scrollToPosition(0)
}

export function scrollToElement(element: HTMLElement) {
  const offset = parseFloat(getComputedStyle(element).scrollMarginTop) || 90
  scrollToAnimated(window.scrollY + element.getBoundingClientRect().top - offset, .65)
}
