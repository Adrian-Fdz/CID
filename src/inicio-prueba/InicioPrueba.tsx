import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ActionLink } from '../ActionControls'
import { clientRows, consumerMethods, flowExample, flowSteps, services } from '../homeContent'
import { scrollToPosition } from '../SmoothScroll'
import sniff from '../../assets/visual/sniff-test-capsulas.webp'
import focus from '../../assets/visual/focus-groups.webp'
import interview from '../../assets/visual/estudios-uno-a-uno.webp'
import visit from '../../assets/visual/visitas-a-casa.webp'
import useAtHome from '../../assets/visual/uso-en-casa.webp'
import lab from '../../assets/visual/cid-preparacion-fragancias.webp'
import tailored from '../../assets/visual/cid-preparacion-muestra-manual.webp'
import './inicio-prueba.css'

const methodImages: Record<string, string> = {
  'sniff-tests': sniff,
  'focus-groups': focus,
  'estudios-1-a-1': interview,
  'visitas-a-casa': visit,
  'uso-en-casa': useAtHome,
}

const chapters = [
  ['mirada', 'Experiencia sensorial'],
  ['consumidores', 'Consumidores'],
  ['capacidades', 'Servicios'],
  ['metodologia', 'Metodología'],
  ['clientes', 'Clientes'],
]

function Intro() {
  return <section className="ip-intro ip-wrap" id="inicio-mirada" aria-labelledby="ip-intro-title">
    <div className="ip-intro-copy" data-ip-entry="editorial">
      <span className="ip-kicker">Experiencia sensorial</span>
      <h2 id="ip-intro-title">Percibir cambia <em>cómo elegimos.</em></h2>
      <p>Combinamos investigación, ciencia sensorial y experiencia para entender qué atributos impulsan la percepción y la preferencia del consumidor.</p>
      <Link className="ip-link" to="/nosotros">Conoce a CID <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
    <figure className="ip-intro-figure">
      <div className="ip-intro-image"><img src={lab} alt="Preparación de muestras de fragancia en CID" loading="lazy" decoding="async" /></div>
      <div className="ip-intro-orbit" aria-hidden="true" />
      <figcaption><span /> Preparación de muestras de fragancia</figcaption>
    </figure>
  </section>
}

const desktopGallery = '(min-width: 1000px) and (min-height: 690px) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

function ConsumerGallery() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLUListElement>(null)
  const indicator = useRef<HTMLSpanElement>(null)
  const [position, setPosition] = useState({ first: 0, last: 0, start: true, end: false })

  useEffect(() => {
    const wrapper = section.current
    const panel = stage.current
    const track = rail.current
    if (!wrapper || !panel || !track) return
    const mode = matchMedia(desktopGallery)
    let frame = 0
    let travel = 0
    let stride = 1
    let pinTop = 0

    const updateState = () => {
      const left = track.scrollLeft
      if (indicator.current && track.clientWidth) {
        indicator.current.style.transform = `translateX(${100 * left / track.clientWidth}%)`
      }
      const first = Math.max(0, Math.floor((left + 18) / stride))
      const last = Math.min(consumerMethods.length - 1, Math.floor((left + track.clientWidth - 18) / stride))
      const next = { first, last, start: left <= 2, end: left >= travel - 2 }
      setPosition(previous => previous.first === next.first && previous.last === next.last
        && previous.start === next.start && previous.end === next.end ? previous : next)
    }

    const update = () => {
      frame = 0
      if (mode.matches) {
        const left = Math.max(0, Math.min(travel, pinTop - wrapper.getBoundingClientRect().top))
        if (Math.abs(track.scrollLeft - left) > 0.5) track.scrollLeft = left
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const measure = () => {
      travel = Math.max(0, track.scrollWidth - track.clientWidth)
      if (indicator.current && track.scrollWidth) {
        indicator.current.style.width = `${100 * track.clientWidth / track.scrollWidth}%`
      }
      stride = (track.firstElementChild?.getBoundingClientRect().width ?? 0) + parseFloat(getComputedStyle(track).columnGap)
      pinTop = parseFloat(getComputedStyle(panel).top)
      wrapper.style.setProperty('--ip-pin-height', `${panel.offsetHeight}px`)
      wrapper.style.setProperty('--ip-travel', `${travel}px`)
      updateState()
      schedule()
    }
    const resize = new ResizeObserver(measure)
    resize.observe(panel)
    resize.observe(track)
    mode.addEventListener('change', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    track.addEventListener('scroll', updateState, { passive: true })
    measure()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      mode.removeEventListener('change', measure)
      window.removeEventListener('scroll', schedule)
      track.removeEventListener('scroll', updateState)
    }
  }, [])

  function move(direction: number) {
    const wrapper = section.current
    const panel = stage.current
    const track = rail.current
    if (!wrapper || !panel || !track) return
    const card = track.firstElementChild
    if (!card) return
    const gap = parseFloat(getComputedStyle(track).columnGap)
    const width = card.getBoundingClientRect().width + gap
    const target = Math.max(0, Math.min(track.scrollWidth - track.clientWidth, direction > 0
      ? (Math.floor((track.scrollLeft + 2) / width) + 1) * width
      : (Math.ceil((track.scrollLeft - 2) / width) - 1) * width))
    if (matchMedia(desktopGallery).matches) {
      const top = window.scrollY + wrapper.getBoundingClientRect().top - parseFloat(getComputedStyle(panel).top)
      scrollToPosition(top + target)
      track.scrollLeft = target
    } else {
      track.scrollTo({ left: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }

  return <section className="ip-gallery" id="inicio-consumidores" ref={section} aria-labelledby="ip-gallery-title">
    <div className="ip-gallery-stage" ref={stage}>
      <div className="ip-wrap ip-gallery-head">
        <div data-ip-entry="editorial"><span className="ip-kicker">Investigación con personas</span><h2 id="ip-gallery-title">Estudios con <em>consumidores.</em></h2></div>
        <p>Evaluamos cómo se percibe, siente y recuerda un aroma, sabor o producto en el laboratorio y en la vida cotidiana.</p>
      </div>
      <ul className="ip-wrap ip-gallery-rail" ref={rail} id="ip-metodos" data-lenis-prevent-horizontal aria-label="Métodos de investigación" tabIndex={0}>
        {consumerMethods.map(method => <li className="ip-method-card" key={method.id}>
          <div className="ip-method-photo"><img src={methodImages[method.id]} alt={method.alt} loading="lazy" decoding="async" /></div>
          <div className="ip-method-copy">
            <span className="ip-kicker">{method.tag}</span>
            <h3>{method.title}</h3><p>{method.short}</p>
          </div>
        </li>)}
      </ul>
      <div className="ip-wrap ip-gallery-progress" aria-hidden="true"><span ref={indicator} /></div>
      <div className="ip-wrap ip-gallery-controls">
        <Link className="ip-link" to="/servicios">Explorar los métodos <ArrowRight size={17} aria-hidden="true" /></Link>
        <div className="ip-gallery-navigation">
          <span className="ip-gallery-status" aria-hidden="true">{position.first + 1}{position.last > position.first && `–${position.last + 1}`} / {consumerMethods.length}</span>
          <button type="button" aria-label="Método anterior" aria-controls="ip-metodos" disabled={position.start} onClick={() => move(-1)}><ArrowLeft size={19} aria-hidden="true" /></button>
          <button type="button" aria-label="Siguiente método" aria-controls="ip-metodos" disabled={position.end} onClick={() => move(1)}><ArrowRight size={19} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  </section>
}

function Services() {
  function tiltPhoto(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - .5
    const y = (event.clientY - rect.top) / rect.height - .5
    card.style.setProperty('--ip-tilt-x', `${(-y * 6).toFixed(2)}deg`)
    card.style.setProperty('--ip-tilt-y', `${(x * 6).toFixed(2)}deg`)
  }
  function resetTilt(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty('--ip-tilt-x')
    event.currentTarget.style.removeProperty('--ip-tilt-y')
  }
  return <section className="ip-services ip-wrap" id="inicio-capacidades" aria-labelledby="ip-services-title">
    <div className="ip-section-heading">
      <div data-ip-entry="editorial"><span className="ip-kicker">Nuestros servicios</span><h2 id="ip-services-title">Una solución para <em>cada reto.</em></h2></div>
      <Link className="ip-link" to="/servicios">Ver todos los servicios <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
    <div className="ip-service-grid">
      {services.slice(1).map(service => <article className="ip-service" key={service.id} data-ip-entry="card" onPointerMove={tiltPhoto} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
        <div className="ip-service-image"><img src={service.id === 'proyectos-a-medida' ? tailored : service.image} alt={service.id === 'proyectos-a-medida' ? 'Preparación manual de una muestra para evaluación sensorial' : service.imageAlt} loading="lazy" decoding="async" /></div>
        <div className="ip-service-copy">
          <h3>{service.title}</h3><p>{service.short}</p>
          <Link className="ip-service-link" to={`/nosotros?servicio=${service.id}#contacto`} aria-label={`Consultar sobre ${service.title.toLowerCase()}`}>Consultar <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </article>)}
    </div>
  </section>
}

function Methodology() {
  const list = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const steps = list.current
    if (!steps) return
    let frame = 0
    const update = () => {
      frame = 0
      const readingLine = Math.min(190, innerHeight * .35)
      let index = 0
      while (index + 1 < steps.children.length
        && steps.children[index + 1].getBoundingClientRect().top <= readingLine) index++
      setActive(index)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return <section className="ip-process" id="inicio-metodologia" aria-labelledby="ip-process-title">
    <div className="ip-wrap ip-process-grid">
      <div className="ip-process-intro">
        <span className="ip-kicker">Nuestra forma de trabajar</span>
        <h2 id="ip-process-title">De una pregunta a <em>una decisión.</em></h2>
        <div className="ip-process-plate" style={{ '--ip-fill': active / (flowSteps.length - 1) } as CSSProperties}>
          <div className="ip-process-rings" aria-hidden="true">
            {flowSteps.map((step, index) => <i key={step.number} data-reached={index <= active} style={{ inset: `${index * 8}%` }} />)}
          </div>
          <div className="ip-example"><span className="ip-kicker">Ejemplo ilustrativo</span><p>{flowExample}</p></div>
          <nav className="ip-process-nav" aria-label="Pasos de la metodología">
            {flowSteps.map((step, index) => <a key={step.number} href={`#inicio-paso-${step.number}`} aria-label={`Paso ${index + 1}: ${step.title}`} aria-current={index === active ? 'step' : undefined}>{step.number}</a>)}
          </nav>
        </div>
      </div>
      <ol className="ip-process-steps" ref={list}>
        {flowSteps.map((step, index) => <li className="ip-process-step" data-ip-entry="step" data-current={index === active} id={`inicio-paso-${step.number}`} key={step.number}>
          <div className="ip-step-heading"><span>{step.number}</span><h3>{step.title}</h3></div>
          <p>{step.action}</p>
          <dl><div><dt>Lo que recibes</dt><dd>{step.result}</dd></div><div><dt>En el ejemplo</dt><dd>{step.example}</dd></div></dl>
        </li>)}
      </ol>
    </div>
  </section>
}

const figures = [
  { value: '30+', marks: 30, label: 'años de experiencia' },
  { value: '08', marks: 8, label: 'países en nuestra trayectoria' },
  { value: '05', marks: 5, label: 'industrias atendidas' },
]

function Clients() {
  return <section className="ip-clients ip-wrap" id="inicio-clientes" aria-labelledby="ip-clients-title">
    <div className="ip-section-heading">
      <div data-ip-entry="editorial"><span className="ip-kicker">Trayectoria de CID</span><h2 id="ip-clients-title">Marcas que han <em>confiado en CID.</em></h2></div>
      <p>Desde fragancias y sabores hasta cuidado personal y hogar, acompañamos a equipos de marca a decidir con evidencia sensorial y del consumidor.</p>
    </div>
    <dl className="ip-figures" data-ip-entry="figures">
      {figures.map(figure => <div key={figure.label}>
        <dt>{figure.value}</dt><dd>{figure.label}
          <span className="ip-tally" aria-hidden="true">{Array.from({ length: figure.marks }, (_, i) => <i key={i} />)}</span>
        </dd>
      </div>)}
    </dl>
    <ul className="ip-logos" aria-label="Marcas que han trabajado con CID">
      {clientRows.flat().map(brand => <li key={brand.id}><svg viewBox={brand.viewBox} role="img" aria-label={brand.name}><image href={brand.src} width="2000" height="2000" /></svg></li>)}
    </ul>
  </section>
}

export default function InicioPrueba() {
  const content = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const title = document.title
    document.title = 'Inicio Prueba | CID Consultores'
    return () => { document.title = title }
  }, [])

  useEffect(() => {
    const root = content.current
    if (!root || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement
        if (entry.isIntersecting || entry.boundingClientRect.bottom <= 0) {
          element.dataset.entered = 'true'
          observer.unobserve(element)
        } else {
          element.dataset.entered = 'false'
        }
      }
    }, { rootMargin: '0px 0px -3% 0px' })
    root.querySelectorAll('[data-ip-entry]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const root = content.current
    if (!root) return
    const media = gsap.matchMedia()
    media.add('(min-width: 801px) and (prefers-reduced-motion: no-preference)', () => {
      // Use the same viewport scroller as Lenis, even inside the clipped page shell.
      const drift = gsap.fromTo('.ip-intro-image img', { yPercent: -4, scale: 1.1 }, {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: '.ip-intro-figure', start: 'top bottom', end: 'bottom top', scrub: true },
      })
      const orbit = gsap.fromTo('.ip-closing', { '--ip-orbit-shift': '-4%' }, {
        '--ip-orbit-shift': '4%', ease: 'none',
        scrollTrigger: { trigger: '.ip-closing', start: 'top bottom', end: 'bottom center', scrub: true },
      })
      const resize = new ResizeObserver(() => {
        drift.scrollTrigger?.refresh()
        orbit.scrollTrigger?.refresh()
      })
      resize.observe(root)
      return () => resize.disconnect()
    }, root)
    return () => media.revert()
  }, [])

  return <div className="inicio-prueba" ref={content}>
    <nav className="ip-wrap ip-chapters" aria-label="Contenido de Inicio Prueba">
      {chapters.map(([id, label]) => <a href={`#inicio-${id}`} key={id}>{label} <ArrowDown size={13} aria-hidden="true" /></a>)}
    </nav>
    <Intro />
    <ConsumerGallery />
    <Services />
    <Methodology />
    <Clients />
    <section className="ip-closing" aria-labelledby="ip-closing-title">
      <div className="ip-wrap" data-ip-entry="editorial">
        <span className="ip-kicker">Conversemos</span>
        <h2 id="ip-closing-title">Cada producto genera una percepción.<br /><em>Hagamos que trabaje a tu favor.</em></h2>
        <ActionLink to="/nosotros#contacto" appearance="roll">Cuéntanos sobre tu proyecto</ActionLink>
      </div>
    </section>
  </div>
}
