import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ActionLink } from '../ActionControls'
import { scrollToAnimated } from '../SmoothScroll'
import { services } from '../homeContent'
import './horizontal-services.css'

gsap.registerPlugin(ScrollTrigger)

const animatedLayout = '(min-width: 801px) and (prefers-reduced-motion: no-preference)'

// Recorrido horizontal de servicios: la sección se fija y el scroll vertical mueve las tarjetas de lado a lado
// hasta llegar al final; entonces el scroll vuelve a ser vertical. Con movimiento reducido es un carril deslizable normal.
export default function HorizontalServices() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [animated, setAnimated] = useState(() => matchMedia(animatedLayout).matches)
  const total = services.length

  useEffect(() => {
    const mode = matchMedia(animatedLayout)
    const update = () => setAnimated(mode.matches)
    mode.addEventListener('change', update)
    update()
    return () => mode.removeEventListener('change', update)
  }, [])

  useLayoutEffect(() => {
    const section = root.current
    const rail = track.current
    if (!section || !rail) return
    if (!animated) return

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, rail.scrollWidth - window.innerWidth)
      const move = gsap.to(rail, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          // Con la sección fija, la rueda usa el scroll nativo (sin la inercia del resto del sitio).
          onUpdate: self => section.style.setProperty('--hs-progress', self.progress.toFixed(4)),
        },
      })

      section.querySelectorAll<HTMLElement>('.hs-panel').forEach(panel => {
        const index = Number(panel.dataset.index)
        const image = panel.querySelector('.hs-image img')
        if (image) gsap.fromTo(image, { xPercent: -5 }, { xPercent: 5, ease: 'none', scrollTrigger: { trigger: panel, containerAnimation: move, start: 'left right', end: 'right left', scrub: true } })
        const reveal = panel.querySelectorAll('.hs-reveal')
        // El primer panel ya está en pantalla cuando la sección entra: se revela por scroll vertical, no por el carril horizontal.
        const revealTrigger = index === 0
          ? { trigger: section, start: 'top 80%', toggleActions: 'play none none reverse' }
          : { trigger: panel, containerAnimation: move, start: 'left 82%', toggleActions: 'play none none reverse' }
        gsap.fromTo(reveal, { y: 36, opacity: 0 }, { y: 0, opacity: 1, ease: 'power3.out', stagger: 0.07, duration: 0.8, scrollTrigger: revealTrigger })
        ScrollTrigger.create({
          trigger: panel,
          containerAnimation: move,
          start: 'left 62%',
          end: 'right 38%',
          onToggle: self => { if (self.isActive && !Number.isNaN(index)) setActive(index) },
        })
      })
    }, section)

    // Lock suave: el scroll nunca se bloquea. Solo cuando el usuario deja de hacer scroll dentro de la sección,
    // se acomoda al panel más cercano (la apertura al inicio, cada servicio centrado y el cierre al final).
    const trigger = ScrollTrigger.getAll().find(item => item.trigger === section && item.pin)
    const stops = () => {
      const max = Math.max(0, rail.scrollWidth - window.innerWidth)
      if (!max) return [0]
      return gsap.utils.toArray<HTMLElement>('.hs-panel', rail).map((panel, i, all) =>
        i === 0 ? 0 : i === all.length - 1 ? 1 : gsap.utils.clamp(0, 1, (panel.offsetLeft + panel.offsetWidth / 2 - window.innerWidth / 2) / max))
    }
    let settling = false
    const settle = () => {
      if (!trigger || settling) return
      const y = window.scrollY
      if (y <= trigger.start + 1 || y >= trigger.end - 1) return
      const span = trigger.end - trigger.start
      // Elige el panel hacia donde iba el scroll si ya recorrió al menos una cuarta parte del camino; si no, regresa.
      const list = stops()
      const p = trigger.progress
      const after = list.findIndex(value => value > p)
      const prev = after <= 0 ? list.length - 1 : after - 1
      const next = after < 0 ? prev : after
      const gap = list[next] - list[prev] || 1
      const travelled = (p - list[prev]) / gap
      const forward = trigger.direction > 0
      const chosen = forward ? (travelled > 0.25 ? next : prev) : (travelled < 0.75 ? prev : next)
      const target = trigger.start + list[chosen] * span
      if (Math.abs(target - y) < 3) return
      settling = true
      scrollToAnimated(target, 0.5, () => { settling = false })
      window.setTimeout(() => { settling = false }, 700)
    }
    ScrollTrigger.addEventListener('scrollEnd', settle)
    return () => {
      ScrollTrigger.removeEventListener('scrollEnd', settle)
      ctx.revert()
    }
  }, [animated])

  if (!animated) return <section className="hs-compact" aria-labelledby="services-quick-title">
    <div className="container">
      <h2 id="services-quick-title">Qué podemos <em>evaluar contigo.</em></h2>
      <ul>
        {services.map(service => <li key={service.number}>
          <Link to={'/servicios#' + (service.id ?? 'estudios-consumidores')}>
            <span><strong>{service.title}</strong><small>{service.short}</small></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </li>)}
      </ul>
    </div>
  </section>

  return <section className="hs" ref={root} aria-label="Servicios de CID">
    <div className="hs-grid" aria-hidden="true" />
    <div className="hs-glow" aria-hidden="true" />
    <div className="hs-track" ref={track}>
      <div className="hs-panel hs-intro" data-index="0">
        <span className="hs-tag hs-reveal"><i />SERVICIOS</span>
        <h2 className="hs-reveal">Cinco formas de entender <em>la percepción.</em></h2>
        <p className="hs-reveal">Unimos la investigación con el criterio sensorial para responder a cada reto con la profundidad que necesita.</p>
        <Link className="hs-link hs-catalog hs-reveal" to="/servicios">Ver todos los servicios <ArrowUpRight size={17} aria-hidden="true" /></Link>
        <span className="hs-hint hs-reveal" aria-hidden="true">Sigue bajando para recorrerlos <b /></span>
      </div>

      {services.map((service, i) => {
        const index = i + 1
        const text = ('long' in service && service.long) ? service.long : service.detail
        const to = 'id' in service && service.id ? `/nosotros?servicio=${service.id}#contacto` : '/nosotros#contacto'
        return <article className="hs-panel hs-service" data-index={index} key={service.number}>
          <div className="hs-image hs-reveal">
            <img src={service.image} alt={service.imageAlt} loading="lazy" />
            <span className="hs-corner hs-corner-a" /><span className="hs-corner hs-corner-b" />
            <span className="hs-hud">MUESTRA · {service.number}</span>
          </div>
          <div className="hs-body">
            <span className="hs-number hs-reveal" aria-hidden="true">{service.number}</span>
            <span className="hs-tag hs-reveal"><i />SERVICIO {service.number}{service.number === '01' ? ' · ESTRELLA' : ''}</span>
            <h3 className="hs-reveal">{service.title}</h3>
            <p className="hs-reveal">{text}</p>
            <div className="hs-chips hs-reveal">{service.methods.map(method => <span key={method}><Check size={13} />{method}</span>)}</div>
            {'uses' in service && service.uses
              ? <div className="hs-outcome hs-reveal"><h4>SIRVE PARA</h4><p>{service.uses.join(' · ')}</p></div>
              : 'outcome' in service && service.outcome
                ? <div className="hs-outcome hs-reveal"><h4>LO QUE OBTIENES</h4><p>{service.outcome}</p></div>
                : null}
            <Link className="hs-link hs-reveal" to={service.number === '01' ? '/servicios#estudios-consumidores' : to}>{service.number === '01' ? 'Ver el detalle del servicio' : 'Cotizar este servicio'} <ArrowUpRight size={18} /></Link>
          </div>
        </article>
      })}

      <div className="hs-panel hs-end" data-index={total}>
        <span className="hs-tag hs-reveal"><i />SIGUIENTE PASO</span>
        <h2 className="hs-reveal">La metodología correcta empieza con <em>una buena pregunta.</em></h2>
        <div className="hs-reveal"><ActionLink appearance="roll" variant="light" to="/nosotros#contacto">Hablar con CID</ActionLink></div>
      </div>
    </div>

    <div className="hs-rail" aria-hidden="true">
      <span className="hs-count"><b>{String(Math.max(1, Math.min(active, total))).padStart(2, '0')}</b> / {String(total).padStart(2, '0')}</span>
      <div className="hs-line"><i /></div>
    </div>
  </section>
}
