import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus, Minus } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CidWordmark from './CidWordmark'
import colgate from './assets/client-logos/colgate.png'
import givaudan from './assets/client-logos/givaudan.png'
import iff from './assets/client-logos/iff.png'
import jafra from './assets/client-logos/jafra.png'
import loreal from './assets/client-logos/loreal.png'
import pg from './assets/client-logos/pg.png'
import firmenich from './assets/client-logos/firmenich.png'
import './brand-experiments.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)
const brands = [
  { name: 'Colgate', src: colgate, box: '20 726 1951 539' },
  { name: 'Givaudan', src: givaudan, box: '22 775 1957 450' },
  { name: 'IFF', src: iff, box: '203 203 1594 1594' },
  { name: 'Jafra', src: jafra, box: '197 732 1606 742' },
  { name: 'L’Oréal', src: loreal, box: '180 180 1653 1653' },
  { name: 'P&G', src: pg, box: '261 280 1465 1461' },
  { name: 'Firmenich', src: firmenich, box: '83 739 1821 519' },
]
type Brand = typeof brands[number]
function Logo({ brand }: { brand: Brand }) { return <svg viewBox={brand.box} role="img" aria-label={brand.name} className="bx-logo"><image href={brand.src} width="2000" height="2000" /></svg> }
function pointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const rect = event.currentTarget.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  event.currentTarget.style.setProperty('--px', `${x * 100}%`)
  event.currentTarget.style.setProperty('--py', `${y * 100}%`)
  event.currentTarget.style.setProperty('--dx', `${(x - .5) * 24}px`)
  event.currentTarget.style.setProperty('--dy', `${(y - .5) * 24}px`)
}

export default function BrandExperiments({ embedded = false }: { embedded?: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  const journey = useRef<HTMLDivElement>(null)
  const [orbitActive, setOrbitActive] = useState<number | null>(null)
  const [archiveActive, setArchiveActive] = useState(0)
  const [shutter, setShutter] = useState(0)

  useEffect(() => { const title = document.title; document.title = 'Nuevas pruebas de marcas | CID'; return () => { document.title = title } }, [])
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('.bx-reveal').forEach(element => gsap.from(element, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true } }))
      gsap.from('.bx-archive-row', { x: -45, opacity: 0, stagger: .09, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.bx-archive-list', start: 'top 85%', once: true } })
      gsap.fromTo('.bx-orbit-scene', { scale: .84 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.bx-orbit-scene', start: 'top bottom', end: 'center 55%', scrub: .7 } })
    })
    media.add('(min-width: 900px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)', () => {
      const track = root.current?.querySelector<HTMLElement>('.bx-journey-track')
      const viewport = journey.current
      if (!track || !viewport) return
      const distance = () => track.scrollWidth - viewport.clientWidth
      const timeline = gsap.timeline({ scrollTrigger: { trigger: viewport, start: 'top 80px', end: () => `+=${distance()}`, pin: true, scrub: .8, invalidateOnRefresh: true } })
      timeline.to(track, { x: () => -distance(), ease: 'none' }, 0)
      timeline.fromTo('.bx-journey-progress i', { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0)
    })
    let disposed = false
    document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh() })
    return () => { disposed = true; media.revert() }
  }, { scope: root })

  const moveArchive = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--cursor-x', `${Math.min(Math.max(event.clientX - rect.left, 155), rect.width - 155)}px`)
    event.currentTarget.style.setProperty('--cursor-y', `${Math.min(Math.max(event.clientY - rect.top, 90), rect.height - 90)}px`)
  }

  return <div className="brand-experiments" ref={root}>
    {!embedded && <nav className="bx-nav"><Link to="/" aria-label="Volver a CID"><CidWordmark /></Link><span>Pruebas de marcas</span><Link to="/">Volver al sitio <ArrowUpRight size={16} /></Link></nav>}
    <main className="bx-main">
      <section className="bx-option bx-constellation" id="constelacion"><div className="bx-wrap"><div className="bx-label"><h2>Constelación</h2><p>Una red viva. Cada marca encuentra su lugar.</p></div><div className="bx-center-heading bx-reveal"><p>Marcas que han confiado en CID</p><h3>La confianza<br /><em>nos conecta.</em></h3></div><div className="bx-orbit-scene" onPointerMove={pointer}><div className="bx-orbit-parallax"><div className="bx-orbit-line" /><div className="bx-orbit-line inner" /><div className="bx-orbit-center"><span>CID</span><p aria-live="polite">{orbitActive === null ? 'En buena compañía.' : brands[orbitActive].name}</p></div><div className="bx-orbit-rotation">{brands.map((brand, index) => { const angle = index * Math.PI * 2 / brands.length; return <div className="bx-satellite" key={brand.name} style={{ left: `${50 + Math.cos(angle) * 39}%`, top: `${50 + Math.sin(angle) * 37}%` } as CSSProperties}><button type="button" className={orbitActive === index ? 'is-active' : ''} aria-label={`Explorar ${brand.name} en la constelación`} onPointerEnter={() => setOrbitActive(index)} onPointerLeave={() => setOrbitActive(null)} onFocus={() => setOrbitActive(index)} onBlur={() => setOrbitActive(null)} onClick={() => setOrbitActive(index)}><Logo brand={brand} /><span>{brand.name}</span></button></div> })}</div></div></div><p className="bx-instruction">Acércate a una marca. El movimiento se detiene para explorarla.</p></div></section>

      <section className="bx-option bx-archive" id="archivo"><div className="bx-wrap"><div className="bx-label"><h2>Archivo editorial</h2><p>Tipografía, recorrido y una identidad que sigue al cursor.</p></div><div className="bx-archive-heading bx-reveal"><h3>Nombres que forman<br /><em>parte de nuestra historia.</em></h3><p>Marcas que han confiado en CID.<br />Pasa el cursor o toca un nombre.</p></div><div className="bx-archive-list" onPointerMove={moveArchive}>{brands.map((brand, index) => <button type="button" className={`bx-archive-row ${archiveActive === index ? 'is-active' : ''}`} key={brand.name} onPointerEnter={() => setArchiveActive(index)} onFocus={() => setArchiveActive(index)} onClick={() => setArchiveActive(index)} aria-pressed={archiveActive === index}><span className="bx-archive-name">{brand.name}</span><span className="bx-archive-inline"><Logo brand={brand} /></span><ArrowUpRight size={26} /></button>)}<div className="bx-cursor-preview" aria-hidden="true"><div key={archiveActive}><Logo brand={brands[archiveActive]} /><span>Una trayectoria compartida.</span></div></div></div></div></section>

      <section className="bx-option bx-shutters" id="persianas"><div className="bx-wrap"><div className="bx-label"><h2>Persianas</h2><p>Un gesto abre el espacio para cada marca.</p></div><div className="bx-shutter-heading bx-reveal"><p>Marcas que han confiado en CID</p><h3>Una misma confianza.<br /><em>Distintas perspectivas.</em></h3></div><div className="bx-shutter-gallery">{brands.slice(0, 6).map((brand, index) => <article className={`bx-shutter-panel ${shutter === index ? 'is-open' : ''}`} key={brand.name} onPointerEnter={event => { if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 741px) and (hover: hover)').matches) setShutter(index) }} onPointerMove={pointer}><button type="button" aria-expanded={shutter === index} aria-controls={`shutter-${index}`} onClick={() => setShutter(index)}><span>{brand.name}</span>{shutter === index ? <Minus size={18} /> : <Plus size={18} />}</button><div className="bx-shutter-content" id={`shutter-${index}`} hidden={shutter !== index}><div><Logo brand={brand} /></div><p>Parte de la trayectoria de CID.</p></div><span className="bx-shutter-line" /></article>)}</div></div></section>

      <section className="bx-option bx-journey" id="paseo"><div className="bx-wrap"><div className="bx-label"><h2>Paseo horizontal</h2><p>El scroll cambia de dirección. La mirada sigue avanzando.</p></div><div className="bx-reveal"><p className="bx-eyebrow">Marcas que han confiado en CID</p><h3>La trayectoria se descubre<br /><em>paso a paso.</em></h3></div></div><div className="bx-journey-viewport" ref={journey}><div className="bx-journey-track">{brands.map((brand, index) => <article className={`bx-journey-panel tone-${index % 3}`} key={brand.name} onPointerMove={pointer}><div className="bx-journey-art"><div className="bx-journey-outline" /><Logo brand={brand} /></div><div className="bx-journey-caption"><span>{brand.name}</span><ArrowUpRight size={22} /></div></article>)}</div><div className="bx-journey-progress"><i /></div></div><div className="bx-wrap bx-journey-bottom"><span>Continúa bajando para recorrer las marcas.</span><div className="bx-journey-controls"><button type="button" aria-label="Retroceder en el paseo" onClick={() => journey.current?.scrollBy({ left: -journey.current.clientWidth * .8, behavior: 'smooth' })}><ArrowLeft size={18} /></button><button type="button" aria-label="Avanzar en el paseo" onClick={() => journey.current?.scrollBy({ left: journey.current.clientWidth * .8, behavior: 'smooth' })}><ArrowRight size={18} /></button></div></div></section>
      <footer className="bx-footer"><div className="bx-wrap"><span>Cuatro nuevas perspectivas.</span><Link to="/">Volver a CID <ArrowUpRight size={16} /></Link></div></footer>
    </main>
  </div>
}
