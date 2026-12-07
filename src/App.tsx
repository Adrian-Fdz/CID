import ServicesExplorer from './ServicesExplorer'
import NotFoundPage from './NotFoundPage'
import ClientGallery from './ClientGallery'
import DecisionFlow from './DecisionFlow'
import ConsumerJourney from './ConsumerJourney'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Instagram, Linkedin, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { images } from './assets'
import { CONTACT } from './contact'
import CidWordmark from './CidWordmark'
import { ActionLink, ActionContent } from './ActionControls'
import AromaticHero from './aromatic/AromaticHero'
import KeyFigures from './KeyFigures'
import { useParticleText } from './aromatic/useParticleText'
import { scrollToElement, scrollToTop } from './SmoothScroll'
import americasMap from './americas-map.svg'
import { services, consumerMethods } from './homeContent'

const BrandLab = lazy(() => import('./BrandExperiments'))
const HorizontalServices = lazy(() => import('./servicios-horizontal/HorizontalServices'))
const InicioPrueba = lazy(() => import('./inicio-prueba/InicioPrueba'))

const otherServices = services.filter(service => service.number !== '01')

function ScrollReveals({ pathname }: { pathname: string }) {
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motionPreference.matches || !('IntersectionObserver' in window)) return
    const selector = [
      '.hero-copy > *', '.hero-visual', '.about-hero-inner > *',
      '.intro-photo', '.intro-copy', '.section-heading', '.service-preview-card',
      '.clients-head > *', '.brand-marquee',
      '.closing-inner', '.consumer-head > *', '.consumer-card', '.consumer-row', '.consumer-cta', '.page-hero-grid > *', '.services-intro', '.service-row',
      '.history-item', '.belief-heading', '.belief-story', '.founder-image', '.founder-copy', '.presence-heading', '.presence-layout > *',
      '.contact-copy', '.contact-form',
    ].join(',')
    const targets = Array.from(document.querySelectorAll<HTMLElement>(selector))
    targets.forEach((element) => {
      const siblings = element.parentElement?.children
      if (siblings && (element.matches('.hero-copy > *, .about-hero-inner > *, .service-preview-card, .consumer-card, .history-item'))) {
        const index = Array.from(siblings).indexOf(element)
        element.style.setProperty('--reveal-delay', `${Math.min(index * 45, 160)}ms`)
      }
      element.classList.add('reveal-on-scroll')
    })
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.02, rootMargin: '0px 0px 10% 0px' })
    targets.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])
  return null
}

function PageLoadIntro({ onActiveChange }: { onActiveChange?: (active: boolean) => void }) {
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    onActiveChange?.(visible)
    return () => onActiveChange?.(false)
  }, [visible, onActiveChange])

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), 2500)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (!visible) return null
  return <div className="site-intro" aria-hidden="true">
    <div className="site-intro-content">
      <span className="site-intro-kicker">PERSONAS · INSIGHTS · OPORTUNIDADES</span>
      <span className="site-intro-wordmark"><CidWordmark /></span>
      <span className="site-intro-line"><span /></span>
    </div>
  </div>
}

function Brand() {
  return <Link to="/" className="brand" aria-label="CID Consultores, ir a inicio">
    <CidWordmark />
  </Link>
}

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/servicios', label: 'Servicios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/prueba', label: 'Prueba' },
  { to: '/nosotros#contacto', label: 'Contacto', hash: true },
]

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])

  // Menú móvil abierto: bloquea el scroll de la página y se cierra con Escape.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { root.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  const close = () => setOpen(false)
  return <header className={open ? 'site-header menu-open' : 'site-header'}>
    <div className="container nav-inner">
      <Brand />
      <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Navegación principal" data-lenis-prevent onClick={close}>
        {NAV_ITEMS.map((item, index) => {
          const content = <><span className="nav-index">{String(index + 1).padStart(2, '0')}</span><span className="nav-label">{item.label}</span></>
          const style = { '--i': index } as React.CSSProperties
          return item.hash
            ? <Link key={item.to} to={item.to} style={style}>{content}</Link>
            : <NavLink key={item.to} to={item.to} end={item.end} style={style}>{content}</NavLink>
        })}
        <Link className="nav-mobile-cta" to="/nosotros#contacto" style={{ '--i': NAV_ITEMS.length } as React.CSSProperties}>Hablar con un consultor <ArrowRight size={16} /></Link>
        <p className="nav-mobile-note" style={{ '--i': NAV_ITEMS.length + 1 } as React.CSSProperties}>Personas · Insights · Oportunidades</p>
      </nav>
      <ActionLink appearance="satellite" variant="navy" className="nav-cta" to="/nosotros#contacto">Hablar con un consultor</ActionLink>
      <button className="menu-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}><Menu className="icon-menu" /><X className="icon-close" /></button>
    </div>
  </header>
}

function Footer() {
  const { pathname } = useLocation()
  const showPreviewLink = pathname === '/nosotros' || pathname === '/servicios' || pathname === '/inicio-prueba'
  return <footer className="footer">
    <div className="container footer-top">
      <div><Brand /><p>Investigación que convierte percepción en decisiones de negocio.</p></div>
      <div className="footer-links"><Link to="/">Inicio</Link><Link to="/servicios">Servicios</Link><Link to="/nosotros">Nosotros</Link><Link to="/nosotros#contacto">Contacto</Link>{showPreviewLink && <Link to="/inicio-prueba">Inicio Prueba</Link>}</div>
      <div className="footer-contact"><span>{CONTACT.city.toUpperCase()}</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} CID Consultores</span><span>Personas. Insights. Oportunidades.</span></div>
  </footer>
}

function SectionTag({ children }: { children: string }) { return <span className="section-tag"><i />{children}</span> }

function ImagePanel({ src, alt, className = '' }: { src: string, alt: string, className?: string }) {
  return <div className={`image-panel ${className}`}><img src={src} alt={alt} loading="lazy" /></div>
}

function ClosingCTA() {
  return <section className="closing-cta">
    <div className="closing-orbit orbit-one" /><div className="closing-orbit orbit-two" />
    <div className="container closing-inner"><span className="mini-label">CONVERSEMOS</span><h2>Cada producto genera una percepción.<br /><em>Hagamos que trabaje a tu favor.</em></h2><ActionLink to="/nosotros#contacto" variant="light" appearance="editorial">Cuéntanos sobre tu proyecto</ActionLink></div>
  </section>
}

function ParticleCopy({ className, children }: { className?: string, children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useParticleText(ref)
  return <div className={`particle-copy ${className ?? ''}`} ref={ref}>{children}</div>
}

function HomePage() {
  return <>
    <AromaticHero description="Probamos aromas, sabores y otros productos con consumidores y paneles entrenados para ayudarte a elegir qué lanzar o qué mejorar." />
    <ClientGallery />
    <section className="section intro-section home-expertise" aria-labelledby="home-expertise-title">
      <div className="container intro-grid">
        <div className="intro-copy">
          <SectionTag>QUÉ HACE CID</SectionTag>
          <h2 id="home-expertise-title">Comparamos fórmulas para saber <em>cuál prefieren y por qué.</em></h2>
          <p>Medimos atributos como el aroma, el sabor y su intensidad. Así sabes qué cambiar, qué conservar y si una nueva fórmula mantiene la preferencia.</p>
          <Link className="text-link" to="/servicios">Ver qué pruebas hacemos <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="intro-photo"><ImagePanel src={images.sensory} alt="Participantes comparando muestras en una evaluación sensorial" /></div>
      </div>
    </section>
    <KeyFigures />
    <Suspense fallback={<div style={{ minHeight: '100svh', background: '#0b1e3d' }} />}><HorizontalServices /></Suspense>
    <ConsumerJourney />
    <DecisionFlow />
    <ClosingCTA />
  </>
}

const history = [
  ['Años 90', 'Fundación en Ciudad de México.'],
  ['Evolución', 'De estudios con consumidores a consultoría sensorial.'],
  ['Expansión', 'Alianzas y proyectos en América Latina.'],
  ['Hoy', '30+ años, presencia en 8 países y proyectos a la medida.'],
]

const beliefStories = [
  { number: '01', title: 'Escuchar el contexto', text: 'La percepción ocurre en la vida real. El lenguaje y las experiencias de las personas ayudan a formular mejores preguntas.', image: images.consumers, alt: 'Personas compartiendo su experiencia con productos' },
  { number: '02', title: 'Medir lo sensorial', text: 'Aromas, sabores y atributos se observan con protocolos que permiten comparar experiencias de forma consistente.', image: images.sensory, alt: 'Participantes evaluando muestras sensoriales' },
  { number: '03', title: 'Traducir los hallazgos', text: 'La lectura conjunta de personas y datos convierte resultados en criterios útiles para decidir sobre un producto.', image: images.analysis, alt: 'Investigadores analizando resultados y muestras' },
]

const presenceCountries = ['México', 'Estados Unidos', 'Guatemala', 'Colombia', 'Perú', 'Brasil', 'Chile', 'Argentina']

const serviceGroups = [
  { label: 'Estudios con consumidores', items: consumerMethods.map(({ id, title }) => ({ id, title })) },
  { label: 'Otros servicios', items: otherServices.map(({ id, title }) => ({ id, title })) },
]

function ContactForm() {
  const { search } = useLocation()
  const requested = new URLSearchParams(search).get('servicio')
  const initialService = serviceGroups.flatMap(group => group.items).find(item => item.id === requested)?.title ?? ''
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const openedAt = useRef(Date.now())

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), t: openedAt.current }),
      })
      if (!response.ok) throw new Error(String(response.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return <form className="contact-form" onSubmit={handleSubmit}>
    <div className="form-two">
      <label>Nombre<input name="nombre" placeholder="Tu nombre" autoComplete="name" maxLength={120} required /></label>
      <label>Empresa<input name="empresa" placeholder="Nombre de tu empresa" autoComplete="organization" maxLength={160} required /></label>
    </div>
    <div className="form-two">
      <label>Email<input name="email" type="email" placeholder="correo@empresa.com" autoComplete="email" maxLength={200} required /></label>
      <label>Teléfono o WhatsApp<input name="telefono" type="tel" placeholder="+52 55 0000 0000" autoComplete="tel" maxLength={40} /></label>
    </div>
    <div className="form-two">
      <label>Servicio de interés<span className="select-wrap"><select name="servicio" defaultValue={initialService} key={initialService} required><option value="" disabled>Selecciona una opción</option>{serviceGroups.map(group => <optgroup label={group.label} key={group.label}>{group.items.map(item => <option key={item.id}>{item.title}</option>)}</optgroup>)}<option>No lo sé aún</option></select><ChevronDown size={17} /></span></label>
      <label>Industria<span className="select-wrap"><select name="industria" defaultValue="" required><option value="" disabled>Selecciona una opción</option><option>Perfumería / Fragancias</option><option>Sabores / Alimentos</option><option>Cuidado personal</option><option>Productos del hogar</option><option>Bebidas</option><option>Otra</option></select><ChevronDown size={17} /></span></label>
    </div>
    <label>¿Qué necesitas entender o evaluar?<textarea name="mensaje" rows={4} maxLength={4000} placeholder="Producto, objetivo del estudio, número aproximado de muestras, ciudades o países..." required /></label>
    <div className="form-two">
      <label>¿Para cuándo lo necesitas?<span className="select-wrap"><select name="plazo" defaultValue=""><option value="">Sin definir</option><option>Lo antes posible</option><option>En 1 a 3 meses</option><option>Más adelante</option><option>Solo estoy explorando</option></select><ChevronDown size={17} /></span></label>
      <label>¿Cómo prefieres que te contactemos?<span className="select-wrap"><select name="contacto" defaultValue="Email"><option>Email</option><option>Teléfono</option><option>WhatsApp</option></select><ChevronDown size={17} /></span></label>
    </div>
    <div className="form-trap" aria-hidden="true"><label>No llenar este campo<input name="web" tabIndex={-1} autoComplete="off" /></label></div>
    <button className="button button-teal action-control action-glide" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}><ActionContent>{status === 'sending' ? 'Enviando...' : 'Enviar consulta'}</ActionContent></button>
    {status === 'sent' && <p className="form-feedback" role="status">Gracias, recibimos tu consulta. Te contactaremos pronto.</p>}
    {status === 'error' && <p className="form-feedback is-error" role="alert">No pudimos enviar tu consulta. Intenta de nuevo o escríbenos a <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>}
  </form>
}

function AboutPage() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash !== '#contacto') return
    const timer = window.setTimeout(() => { const target = document.getElementById('contacto'); if (target) scrollToElement(target) }, 100)
    return () => window.clearTimeout(timer)
  }, [hash])
  return <>
    <section className="page-hero about-hero"><ParticleCopy className="container about-hero-inner"><SectionTag>CID CONSULTORES</SectionTag><div className="aroma-text-content"><h1>Más de 30 años<br /><em>entendiendo percepción.</em></h1><p>CID nació en Ciudad de México con una especialización inusual: entender cómo las personas perciben aromas, sabores y productos, y convertir ese conocimiento en decisiones útiles para las marcas.</p></div><div className="about-hero-photo"><img src={images.consumers} alt="Grupo de consumidores conversando sobre productos" /></div></ParticleCopy></section>
    <section className="section history-section"><div className="container"><div className="section-heading"><SectionTag>UNA HISTORIA DE ESPECIALIZACIÓN</SectionTag><h2>Experiencia que evoluciona<br /><em>con cada pregunta.</em></h2></div><div className="history-grid">{history.map(([period, text], i) => <div className="history-item" key={period}><span>{String(i + 1).padStart(2, '0')}</span><h3>{period}</h3><p>{text}</p></div>)}</div></div></section>
    <section className="section belief-section"><div className="container"><div className="belief-heading"><SectionTag>UNA FORMA DE MIRAR</SectionTag><h2>La percepción se entiende desde <em>más de un ángulo.</em></h2><p>En CID conectamos la voz del consumidor, la evaluación sensorial y el análisis para comprender qué hay detrás de una preferencia.</p></div><div className="belief-grid">{beliefStories.map((story) => <article className="belief-story" key={story.number}><div className="belief-photo"><img src={story.image} alt={story.alt} loading="lazy" /></div><div className="belief-story-heading"><span>{story.number}</span><h3>{story.title}</h3></div><p>{story.text}</p></article>)}</div></div></section>
    <section className="section founder-section"><div className="container founder-grid"><div className="founder-image"><img src={images.perfume} alt="Manos evaluando materias primas y tiras olfativas" loading="lazy" /><span>IMAGEN CONCEPTUAL / OFICIO SENSORIAL</span></div><div className="founder-copy"><SectionTag>LA VISIÓN DETRÁS DE CID</SectionTag><h2>Una vida dedicada a entender <em>los sentidos.</em></h2><h3>José Luis</h3><span className="founder-role">FUNDADOR Y PERFUMISTA SENIOR</span><p>Con más de 50 años de experiencia en perfumería y sabores, José Luis ha construido una trayectoria alrededor de la evaluación sensorial, las materias primas y el entendimiento del consumidor.</p><p>Su visión dio origen a CID: combinar rigor científico, experiencia sensorial y criterio estratégico.</p></div></div></section>
    <section className="section presence-section"><div className="container"><div className="presence-heading"><SectionTag>PRESENCIA</SectionTag><h2>Conocimiento local.<br /><em>Perspectiva regional.</em></h2><p>Una mirada nacida en Ciudad de México y enriquecida por proyectos en distintos mercados de América.</p></div><div className="presence-layout"><div className="presence-map"><img src={americasMap} alt="Mapa de América con México, Estados Unidos, Guatemala, Colombia, Perú, Brasil, Chile y Argentina destacados" loading="lazy" /><span>ORIGEN EN CIUDAD DE MÉXICO</span></div><div className="presence-list"><strong>08</strong><span>PAÍSES EN NUESTRA TRAYECTORIA</span><div className="country-list">{presenceCountries.map((country, index) => <div key={country}><small>{String(index + 1).padStart(2, '0')}</small><span>{country}</span></div>)}</div></div></div></div></section>
    <section className="section contact-section" id="contacto"><div className="container contact-grid"><div className="contact-copy"><SectionTag>CONTACTO</SectionTag><h2>Hablemos de tu <em>próximo proyecto.</em></h2><p>Cuéntanos qué necesitas entender. Te ayudaremos a definir la mejor forma de investigarlo.</p><div className="contact-channels"><span>TAMBIÉN PUEDES ESCRIBIRNOS</span><a href={`mailto:${CONTACT.email}`}><Mail size={18} />{CONTACT.email}</a><a href={CONTACT.phoneHref}><Phone size={18} />{CONTACT.phone}</a><a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a><a href={CONTACT.instagram} target="_blank" rel="noreferrer"><Instagram size={18} />{CONTACT.instagramHandle}</a><a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} />{CONTACT.linkedinLabel}</a><p>{CONTACT.city}</p></div></div><ContactForm /></div></section>
  </>
}

function AnimatedPages() {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [phase, setPhase] = useState<'idle' | 'leaving' | 'entering'>('idle')

  useEffect(() => {
    if (location.pathname === displayLocation.pathname) {
      if (location.key !== displayLocation.key) setDisplayLocation(location)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayLocation(location)
      setPhase('idle')
      return
    }
    setPhase('leaving')
    const timer = window.setTimeout(() => {
      setDisplayLocation(location)
      setPhase('entering')
    }, 220)
    return () => window.clearTimeout(timer)
  }, [location, displayLocation.pathname, displayLocation.key])

  useEffect(() => {
    if (phase !== 'entering') return
    const timer = window.setTimeout(() => setPhase('idle'), 480)
    return () => window.clearTimeout(timer)
  }, [phase])

  useLayoutEffect(() => {
    scrollToTop()
  }, [displayLocation.pathname])



  return <>
    <ScrollReveals pathname={displayLocation.pathname} />
    <main className={`page-stage ${phase === 'idle' ? '' : `is-${phase}`}`} data-route={displayLocation.pathname}>
      <Routes location={displayLocation}>
        <Route path="/" element={<HomePage />} />
        <Route path="/inicio-prueba" element={<><AromaticHero /><Suspense fallback={null}><InicioPrueba /></Suspense></>} />
        <Route path="/servicios" element={<ServicesExplorer />} />
        <Route path="/nosotros" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  </>
}

// Tiempos del header. Entra completo y sin fondo; si hay intro, la cuenta empieza cuando termina.
const HEADER_VISIBLE_MS = 3000
const HEADER_LEAVE_MS = 450

// Estado del header en todo el sitio: abierto al entrar a cada pagina, compacto tras unos segundos
// y abierto con fondo mientras el cursor (o el foco) esta sobre la franja.
function useHeaderState(shell: React.RefObject<HTMLDivElement | null>, pathname: string, introActive: boolean) {
  const [settled, setSettled] = useState(false)
  const [hover, setHover] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    if (introActive) return
    setSettled(false)
    const timer = window.setTimeout(() => setSettled(true), HEADER_VISIBLE_MS)
    return () => window.clearTimeout(timer)
  }, [pathname, introActive])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const header = shell.current?.querySelector<HTMLElement>('.site-header')
    if (!header) return
    let leave = 0
    const enter = () => { window.clearTimeout(leave); setHover(true) }
    const out = () => { window.clearTimeout(leave); leave = window.setTimeout(() => setHover(false), HEADER_LEAVE_MS) }
    const focusOut = (event: FocusEvent) => { if (!(event.relatedTarget instanceof Node && header.contains(event.relatedTarget))) out() }
    header.addEventListener('pointerenter', enter)
    header.addEventListener('pointerleave', out)
    header.addEventListener('focusin', enter)
    header.addEventListener('focusout', focusOut)
    return () => {
      window.clearTimeout(leave)
      header.removeEventListener('pointerenter', enter)
      header.removeEventListener('pointerleave', out)
      header.removeEventListener('focusin', enter)
      header.removeEventListener('focusout', focusOut)
    }
  }, [shell])

  return `${scrolled ? 'is-scrolled' : ''} ${hover ? 'is-hover' : ''} ${(settled || scrolled) && !hover ? 'is-compact' : ''}`
}

export default function App() {
  const { pathname } = useLocation()
  const shell = useRef<HTMLDivElement>(null)
  const [introActive, setIntroActive] = useState(false)
  const prueba = pathname === '/prueba'
  const headerState = useHeaderState(shell, pathname, introActive && !prueba)
  const pageClass = prueba ? 'prueba-page' : pathname === '/inicio-prueba' ? 'inicio-prueba-page' : ''
  return <div className={`site-shell ${pageClass} ${headerState}`} ref={shell}>
    {!prueba && <PageLoadIntro onActiveChange={setIntroActive} />}
    <Header />
    {prueba
      ? <><AromaticHero /><Suspense fallback={null}><BrandLab embedded /></Suspense></>
      : <><AnimatedPages /><Footer /></>}
  </div>
}
