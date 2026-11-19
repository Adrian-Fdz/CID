import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import './interaction-polish.css'

type ActionAppearance = 'satellite' | 'glide' | 'editorial' | 'roll'

export function ActionContent({ children, appearance = 'glide' }: { children: ReactNode, appearance?: ActionAppearance }) {
  if (appearance === 'roll') return <span className="roll-viewport"><span className="roll-text">{children}</span><span className="roll-text" aria-hidden="true">{children}</span></span>
  if (appearance !== 'satellite') return <><span className="glide-label">{children}</span><span className="glide-track" aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.7} /><ArrowUpRight size={20} strokeWidth={1.7} /></span></>
  return <><span className="action-body"><span className="action-caption">{children}</span><span className="action-sheen" aria-hidden="true" /></span><span className="action-orbit" aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.7} /></span></>
}

export function ActionLink({ to, children, variant = 'teal', appearance = 'glide', className = '' }: { to: string, children: ReactNode, variant?: 'teal' | 'outline' | 'light' | 'navy', appearance?: ActionAppearance, className?: string }) {
  return <Link to={to} className={`button button-${variant} ${appearance === 'roll' ? 'action-roll' : `action-control action-${appearance}`} ${className}`}><ActionContent appearance={appearance}>{children}</ActionContent></Link>
}

export function ButtonMotion() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const running = new Map<HTMLElement, gsap.core.Timeline>()
    const findControl = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return null
      const element = target.closest<HTMLElement>('button, a.button, a.text-link, a.nav-mobile-cta')
      return element?.matches(':disabled, [aria-disabled="true"]') ? null : element
    }
    const track = (event: PointerEvent) => {
      const control = findControl(event.target)
      if (!control || event.pointerType !== 'mouse' || preference.matches) return
      const rect = control.getBoundingClientRect()
      control.style.setProperty('--control-x', `${event.clientX - rect.left}px`)
      control.style.setProperty('--control-y', `${event.clientY - rect.top}px`)
      control.style.setProperty('--control-dx', `${((event.clientX - rect.left) / rect.width - .5) * 6}px`)
    }
    const press = (target: EventTarget | null) => {
      const control = findControl(target)
      if (!control || preference.matches) return
      running.get(control)?.kill()
      const spring = { scale: 1 }
      const animation = gsap.timeline({ onUpdate: () => { control.style.scale = String(spring.scale) }, onComplete: () => { control.style.removeProperty('scale'); running.delete(control) } })
      animation.to(spring, { scale: .96, duration: .12, ease: 'power2.out' }).to(spring, { scale: 1, duration: .55, ease: 'elastic.out(1,.65)' })
      running.set(control, animation)
    }
    const pointerDown = (event: PointerEvent) => { if (event.button === 0) press(event.target) }
    const keyDown = (event: KeyboardEvent) => { if (!event.repeat && (event.key === 'Enter' || (event.key === ' ' && event.target instanceof HTMLButtonElement))) press(event.target) }
    const leave = (event: PointerEvent) => {
      const control = findControl(event.target)
      if (control && !(event.relatedTarget instanceof Node && control.contains(event.relatedTarget))) control.style.setProperty('--control-dx', '0px')
    }
    document.addEventListener('pointermove', track, { passive: true })
    document.addEventListener('pointerdown', pointerDown, { passive: true })
    document.addEventListener('pointerout', leave, { passive: true })
    document.addEventListener('keydown', keyDown)
    return () => {
      document.removeEventListener('pointermove', track)
      document.removeEventListener('pointerdown', pointerDown)
      document.removeEventListener('pointerout', leave)
      document.removeEventListener('keydown', keyDown)
      running.forEach((animation, control) => { animation.kill(); control.style.removeProperty('scale') })
    }
  }, [])
  return null
}
