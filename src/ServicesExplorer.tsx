import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, ArrowLeftRight, Focus, ScanLine, Layers3 } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { ActionLink } from './ActionControls'
import { useParticleText } from './aromatic/useParticleText'
import { images } from './assets'
import manualPreparation from '../assets/visual/cid-preparacion-muestra-manual.webp'
import { consumerMethods, consumerUses, services } from './homeContent'
import { scrollToAnimated, scrollToPosition } from './SmoothScroll'
import './servicesExplorer.css'

const interactions = [
  { kind: 'zoom', icon: Focus, on: 'Acercar la muestra', off: 'Ver la muestra completa' },
  { kind: 'scan', icon: ScanLine, on: 'Enfocar la evaluación', off: 'Ver el entorno completo' },
  { kind: 'swap', icon: ArrowLeftRight, on: 'Ver el análisis', off: 'Volver a las muestras', alternate: images.analysis, alt: 'Investigadores analizando resultados y muestras' },
  { kind: 'layer', icon: Layers3, on: 'Ver la preparación de cerca', off: 'Volver a la vista general', alternate: manualPreparation, alt: 'Preparación manual de una muestra para una evaluación sensorial' },
]

function MethodRail() {
  const rail = useRef<HTMLUListElement>(null)
  const [ends, setEnds] = useState({ start: true, end: false })
  useEffect(() => {
    const list = rail.current
    if (!list) return
    function update() {
      if (!list) return
      const start = list.scrollLeft < 3
      const end = list.scrollLeft >= list.scrollWidth - list.clientWidth - 3
      setEnds(previous => previous.start === start && previous.end === end ? previous : { start, end })
    }
    const size = new ResizeObserver(update)
    size.observe(list)
    list.addEventListener('scroll', update, { passive: true })
    update()
    return () => { size.disconnect(); list.removeEventListener('scroll', update) }
  }, [])

  function move(direction: number) {
    const list = rail.current
    const card = list?.firstElementChild
    if (!list || !card) return
    const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(list).columnGap)
    list.scrollBy({ left: direction * distance, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return <>
    <div className="sx-rail-head">
      <h3>Métodos con consumidores</h3>
      <div className="sx-rail-controls">
        <button type="button" aria-label="Método anterior" aria-controls="sx-method-rail" disabled={ends.start} onClick={() => move(-1)}><ArrowLeft size={20} aria-hidden="true" /></button>
        <button type="button" aria-label="Método siguiente" aria-controls="sx-method-rail" disabled={ends.end} onClick={() => move(1)}><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
    <ul className="sx-rail" id="sx-method-rail" ref={rail} tabIndex={0} aria-label="Métodos con consumidores" data-lenis-prevent-horizontal>
      {consumerMethods.map(method => <li className="sx-method" key={method.id}>
        <div className="sx-method-image"><img src={method.image} alt={method.alt} loading="lazy" decoding="async" /></div>
        <div className="sx-method-copy">
          <span className="sx-caption">{method.tag}</span>
          <h4>{method.title}</h4>
          <p>{method.detail}</p>
          <dl><dt>Ideal para</dt><dd>{method.ideal}</dd></dl>
          <Link className="sx-link" to={'/nosotros?servicio=' + method.id + '#contacto'}>Cotizar este método <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </li>)}
    </ul>
  </>
}

function Capability({ service, index }: { service: (typeof services)[number]; index: number }) {
  const [engaged, setEngaged] = useState(false)
  const interaction = interactions[index]
  const Icon = interaction.icon
  return <article className={'sx-chapter sx-' + interaction.kind} id={service.id} tabIndex={-1} data-sx-anchor data-engaged={engaged}>
    <figure className="sx-figure" data-sx-arrive>
      <div className="sx-frame" id={'sx-view-' + service.id}>
        <img src={service.image} alt={interaction.alternate && engaged ? '' : service.imageAlt} loading="lazy" decoding="async" />
        {interaction.alternate && <img className="sx-alternate" src={interaction.alternate} alt={engaged ? interaction.alt : ''} aria-hidden={!engaged} loading={engaged ? 'eager' : 'lazy'} decoding="async" />}
      </div>
      <button className="sx-lens" type="button" aria-controls={'sx-view-' + service.id} onClick={() => setEngaged(value => !value)}>
        <Icon size={18} aria-hidden="true" />{engaged ? interaction.off : interaction.on}
      </button>
    </figure>
    <div className="sx-chapter-copy">
      <h3>{service.title}</h3>
      <p>{service.long}</p>
      <ul className="sx-techniques" aria-label="Técnicas">{service.methods.map(method => <li key={method}>{method}</li>)}</ul>
      <dl><dt>Lo que obtienes</dt><dd>{service.outcome}</dd></dl>
      <Link className="sx-link" to={'/nosotros?servicio=' + service.id + '#contacto'}>Cotizar este servicio <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  </article>
}

export default function ServicesExplorer() {
  const root = useRef<HTMLDivElement>(null)
  const heroCopy = useRef<HTMLDivElement>(null)
  useParticleText(heroCopy)
  const { hash } = useLocation()
  useEffect(() => {
    const id = hash.slice(1)
    const target = root.current && Array.from(root.current.querySelectorAll<HTMLElement>('[data-sx-anchor]')).find(el => el.id === id)
    if (!target) return
    const frame = requestAnimationFrame(() => {
      target.focus({ preventScroll: true })
      const top = scrollY + target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop)
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) scrollToPosition(top)
      else scrollToAnimated(top, .65)
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])

  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('sx-arrived')
        observer.unobserve(entry.target)
      }
    }, { threshold: .17 })
    root.current.querySelectorAll('[data-sx-arrive]').forEach(item => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return <div className="sx" ref={root}>
    <section className="sx-hero">
      <div className="container sx-hero-grid">
        <div className="sx-hero-copy particle-copy" ref={heroCopy}>
          <span className="section-tag"><i /> SERVICIOS CID</span>
          <div className="aroma-text-content">
            <h1>¿Qué necesitas <em>entender de tu producto?</em></h1>
            <p>Conectamos lo que las personas perciben con las decisiones que tu negocio necesita tomar.</p>
          </div>
          <Link className="sx-link sx-hero-link" to="#estudios-consumidores">Explorar los servicios <ArrowDown size={18} aria-hidden="true" /></Link>
        </div>
        <div className="sx-hero-photo" data-sx-arrive><img src={images.flavors} alt="Muestras e ingredientes preparados para una evaluación de sabores" fetchPriority="high" /></div>
      </div>
    </section>
    <section className="sx-methods" id="estudios-consumidores" tabIndex={-1} data-sx-anchor aria-labelledby="sx-methods-title">
      <div className="container">
        <header className="sx-method-header">
          <div><span className="section-tag"><i /> NUESTRO SERVICIO ESTRELLA</span><h2 id="sx-methods-title">Estudios con <em>consumidores.</em></h2></div>
          <div><p>Observamos cómo las personas perciben, sienten y recuerdan un aroma, sabor o producto, en el laboratorio y en su rutina.</p>
            <ul className="sx-techniques" aria-label="Cuándo utilizarlo">{consumerUses.map(use => <li key={use}>{use}</li>)}</ul></div>
        </header>
        <MethodRail />
      </div>
    </section>
    <section className="sx-capabilities" id="capacidades-cid" tabIndex={-1} data-sx-anchor aria-labelledby="sx-capabilities-title">
      <header className="container sx-cap-header"><h2 id="sx-capabilities-title">Más formas de entender <em>la percepción.</em></h2>
        <p>De ajustar una fórmula a diseñar un estudio desde cero. Cada reto pide una mirada diferente.</p></header>
      <div className="container">{services.slice(1).map((service, i) => <Capability key={service.id} service={service} index={i} />)}</div>
    </section>
    <section className="sx-outro"><div className="container">
      <h2>La metodología correcta empieza con una <em>buena pregunta.</em></h2>
      <ActionLink appearance="roll" to="/nosotros#contacto">Cuéntanos tu pregunta</ActionLink>
    </div></section>
  </div>
}
