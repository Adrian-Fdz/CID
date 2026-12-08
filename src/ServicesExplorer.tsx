import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { catalog } from './servicesCatalog'
import { ActionLink } from './ActionControls'
import { CONTACT } from './contact'
import { useParticleText } from './aromatic/useParticleText'
import './servicesExplorer.css'

function Portfolio() {
  const [front, setFront] = useState(1)
  const copy = useRef<HTMLDivElement>(null)
  useParticleText(copy)
  const cycle = (direction: number) => setFront(i => (i + direction + catalog.length) % catalog.length)
  return <header className="svc-cover"><div className="container svc-cover-grid">
    <div ref={copy} className="svc-intro particle-copy">
      <span className="section-tag"><i />Servicios de CID</span>
      <div className="aroma-text-content"><h1>Lo que revela<br /><em>una muestra.</em></h1>
        <p>Estudiamos aromas, sabores y productos para descubrir qué perciben las personas y qué conviene cambiar en tu fórmula.</p></div>
      <Link className="svc-primary" to="#estudios-consumidores">Explorar los servicios <ArrowDown size={17}/></Link>
    </div>
    <div className="svc-gallery" role="region" aria-label="Fotografías de los servicios">
      <div className="svc-deck">
        {[2, 1, 0].map(depth => {
          const study = catalog[(front + depth) % catalog.length]
          return <figure key={study.id} data-depth={depth} aria-hidden={depth !== 0}>
            <img src={study.photo} alt={depth === 0 ? study.caption : ''} decoding="async" fetchPriority={depth === 0 ? 'high' : 'low'}/>
            <figcaption>{depth === 0
              ? <Link to={'#'+study.id} aria-label={'Ver '+study.title}>{study.label}<ArrowUpRight size={18}/></Link>
              : <span>{study.label}</span>}</figcaption>
          </figure>
        })}
      </div>
      <div className="svc-gallery-tools"><span aria-live="polite">{catalog[front].caption}</span>
        <button aria-label="Fotografía anterior" onClick={() => cycle(-1)}><ArrowLeft/></button>
        <button aria-label="Fotografía siguiente" onClick={() => cycle(1)}><ArrowRight/></button></div>
    </div>
  </div></header>
}

function StudyDetail({ study }: { study: typeof catalog[number] }) {
  return <article className="svc-study" data-study={study.id} aria-labelledby="svc-study-title">
    <div className="svc-story">
      <div className="svc-heading"><p className="svc-label">{study.title}</p><h2 id="svc-study-title">{study.question}</h2></div>
      <div className="svc-answer"><p>{study.approach}</p><h3>La decisión</h3><p>{study.decision}</p></div>
    </div>
    <div className="svc-bench">
      <div>
        <figure className="svc-print"><img src={study.photo} alt={study.caption} loading="lazy"/>
          <figcaption>{study.caption}</figcaption></figure>
        <section className="svc-deliverables" aria-labelledby="svc-deliverables-title">
          <h3 id="svc-deliverables-title">Qué recibes</h3>
          <ul>{study.deliverables.map(text => <li key={text}>{text}</li>)}</ul>
        </section>
      </div>
      <div className="svc-methods"><h3>{study.id === 'estudios-consumidores' ? 'Métodos con consumidores' : 'Cómo trabajamos'}</h3>
        {study.techniques.map(item => <section className="svc-method" key={item.title}>
          <h4>{item.title}</h4>
          <p>{item.detail}</p>
          {item.ideal && <p><strong>Ideal para</strong> {item.ideal.charAt(0).toLowerCase()+item.ideal.slice(1)}.</p>}
          {item.id && <Link className="svc-method-quote" to={'/nosotros?servicio='+item.id+'#contacto'}>Cotizar {item.title} <ArrowUpRight size={15}/></Link>}
        </section>)}
        <Link className="svc-quote" to={study.id === 'estudios-consumidores' ? '/nosotros#contacto' : '/nosotros?servicio='+study.id+'#contacto'}>Consultar este servicio <ArrowUpRight size={17}/></Link>
      </div>
    </div>
  </article>
}

// Cierre propio de Servicios: una ficha de muestra que toma el servicio que se está viendo.
function SampleCTA({ study }: { study: typeof catalog[number] }) {
  const to = study.id === 'estudios-consumidores' ? '/nosotros#contacto' : '/nosotros?servicio='+study.id+'#contacto'
  return <section className="svc-cta" aria-labelledby="svc-cta-title"><div className="container svc-cta-grid">
    <div className="svc-cta-copy">
      <span className="section-tag"><i />Siguiente paso</span>
      <h2 id="svc-cta-title">Trae tu muestra.<br /><em>Nosotros la hacemos hablar.</em></h2>
      <p>Cuéntanos qué quieres decidir y te ayudamos a definir la pregunta, el método y el tamaño del estudio.</p>
      <div className="svc-cta-actions">
        <ActionLink appearance="roll" variant="light" to={to}>Cotizar este servicio</ActionLink>
        <a className="svc-cta-mail" href={'mailto:'+CONTACT.email}>{CONTACT.email}</a>
      </div>
    </div>
    <Link className="svc-ticket" to={to} aria-label={'Abrir una solicitud de '+study.title}>
      <span className="svc-ticket-hole" aria-hidden="true" />
      <span className="svc-ticket-code">MUESTRA · CID-{String(catalog.indexOf(study) + 1).padStart(2, '0')}</span>
      <dl>
        <div><dt>Servicio</dt><dd>{study.title}</dd></div>
        <div><dt>Pregunta</dt><dd>{study.question}</dd></div>
        <div><dt>Entrega</dt><dd>{study.deliverables[0]}</dd></div>
      </dl>
      <span className="svc-ticket-foot">Abrir solicitud <ArrowUpRight size={18} aria-hidden="true" /></span>
      <span className="svc-ticket-scan" aria-hidden="true" />
    </Link>
  </div></section>
}

export default function ServicesExplorer() {
  const { hash } = useLocation()
  const directory = useRef<HTMLElement>(null)
  const study = catalog.find(item => '#'+item.id === hash) ?? (hash === '#capacidades-cid' ? catalog[1] : catalog[0])
  const next = catalog[(catalog.indexOf(study) + 1) % catalog.length]
  useEffect(() => {
    if (!hash || (!catalog.some(item => '#'+item.id === hash) && hash !== '#capacidades-cid')) return
    const frame = requestAnimationFrame(() => {
      if (!directory.current?.contains(document.activeElement)) directory.current?.focus({ preventScroll: true })
      directory.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash])
  return <div className="svc"><Portfolio/>
    <section className="svc-directory" ref={directory} tabIndex={-1} aria-label="Catálogo de servicios">
      <nav className="svc-index" aria-label="Elegir un servicio"><div className="container">
        {catalog.map(item => <Link id={item.id} to={'#'+item.id} key={item.id}
          onClick={() => { if (hash === '#'+item.id) directory.current?.scrollIntoView({ behavior: 'instant' }) }}
          aria-current={study.id === item.id ? 'true' : undefined}>{item.label}<ArrowDown size={15}/></Link>)}
      </div></nav>
      <div className="container"><StudyDetail key={study.id} study={study}/></div>
      <Link className="svc-next" to={'#'+next.id}><div className="container">
        <span>Siguiente servicio</span><strong>{next.title}</strong><ArrowRight aria-hidden="true"/>
      </div></Link>
    </section>
    <SampleCTA study={study}/>
  </div>
}
