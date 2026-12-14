import ServicesExplorer from './ServicesExplorer'
import NotFoundPage from './NotFoundPage'
import PrivacyPage from './PrivacyPage'
import RouteMeta from './RouteMeta'
import HomeFaq from './HomeFaq'
import ClientGallery from './ClientGallery'
import DecisionFlow from './DecisionFlow'
import ConsumerJourney from './ConsumerJourney'
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { images } from './assets'
import { CONTACT } from './contact'
import CidWordmark from './CidWordmark'
import { ActionLink, ActionContent } from './ActionControls'
import AromaticHero from './aromatic/AromaticHero'
import KeyFigures from './KeyFigures'
import AboutPage from './AboutPage'
import { scrollToTop } from './SmoothScroll'
import { services, consumerMethods } from './homeContent'

const HorizontalServices = lazy(() => import('./servicios-horizontal/HorizontalServices'))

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

function PageLoadIntro({ enabled, onActiveChange }: { enabled: boolean, onActiveChange?: (active: boolean) => void }) {
  const [visible, setVisible] = useState(() => enabled && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    onActiveChange?.(visible && enabled)
    return () => onActiveChange?.(false)
  }, [visible, enabled, onActiveChange])

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), 2500)
    return () => window.clearTimeout(timer)
  }, [visible])

  if (!visible || !enabled) return null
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
  return <footer className="footer">
    <div className="container footer-top">
      <div><Brand /><p>Investigación que convierte percepción en decisiones de negocio.</p></div>
      <div className="footer-links"><Link to="/">Inicio</Link><Link to="/servicios">Servicios</Link><Link to="/nosotros">Nosotros</Link><Link to="/nosotros#contacto">Contacto</Link></div>
      <div className="footer-contact"><span>{CONTACT.city.toUpperCase()}</span><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} CID Consultores · <Link to="/privacidad">Aviso de privacidad</Link></span><span>Personas. Insights. Oportunidades.</span></div>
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

function HomePage() {
  return <>
    <AromaticHero eyebrow="PRUEBAS SENSORIALES Y ESTUDIOS CON CONSUMIDORES"
      description="Probamos aromas, sabores y otros productos con consumidores y paneles entrenados para ayudarte a elegir qué lanzar o qué mejorar." />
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
    <Suspense fallback={<div className="home-services-placeholder" />}><HorizontalServices /></Suspense>
    <ConsumerJourney />
    <ClientGallery />
    <KeyFigures />
    <DecisionFlow />
    <HomeFaq />
    <ClosingCTA />
  </>
}

const serviceGroups = [
  { label: 'Estudios con consumidores', items: consumerMethods.map(({ id, title }) => ({ id, title })) },
  { label: 'Otros servicios', items: otherServices.map(({ id, title }) => ({ id, title })) },
]

// Datos que llenan el indicador de la ficha; coinciden con los obligatorios del formulario.
const REQUIRED_FIELDS = ['nombre', 'empresa', 'email', 'servicio', 'industria', 'mensaje']
const INDUSTRIES = ['Perfumería / Fragancias', 'Sabores / Alimentos', 'Cuidado personal', 'Productos del hogar', 'Bebidas', 'Otra']
const TIMINGS = ['Lo antes posible', 'En 1 a 3 meses', 'Más adelante', 'Solo estoy explorando']

function ContactForm() {
  const { search } = useLocation()
  const requested = new URLSearchParams(search).get('servicio')
  const initialService = serviceGroups.flatMap(group => group.items).find(item => item.id === requested)?.title ?? ''
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const openedAt = useRef(Date.now())
  const [filled, setFilled] = useState<Record<string, boolean>>({})
  const [folio] = useState(() => {
    const now = new Date()
    return 'CID-' + String(now.getFullYear()).slice(2) + String(now.getMonth() + 1).padStart(2, '0') + '-' + Math.random().toString(16).slice(2, 6).toUpperCase()
  })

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
      setFilled({})
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const done = REQUIRED_FIELDS.filter(key => filled[key]).length
  const ready = done === REQUIRED_FIELDS.length
  const track = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget
    const data = new FormData(form)
    const email = form.elements.namedItem('email') as HTMLInputElement | null
    setFilled(Object.fromEntries(REQUIRED_FIELDS.map(key => [key, key === 'email' ? Boolean(email?.value && email.validity.valid) : String(data.get(key) ?? '').trim() !== ''])))
  }

  if (status === 'sent') return <div className="contact-form cf cf-sent" role="status">
    <div className="cf-strip"><span>Solicitud de estudio</span><span>{folio}</span></div>
    <div className="cf-sent-body">
      <span className="cf-stamp" aria-hidden="true">Recibida</span>
      <h3>Gracias, ya tenemos tu muestra.</h3>
      <p>Leemos tu solicitud y te contactamos por el medio que elegiste para afinar la pregunta antes de proponer un método.</p>
      <button type="button" className="cf-again" onClick={() => { setStatus('idle'); setFilled({}) }}>Enviar otra solicitud</button>
    </div>
  </div>

  return <form className="contact-form cf" onSubmit={handleSubmit} onInput={track} onChange={track} data-ready={ready}>
    <div className="cf-strip"><span>Solicitud de estudio</span><span>{folio}</span></div>

    <fieldset className="cf-group">
      <legend>Quién eres</legend>
      <div className="form-two">
        <label className="cf-field"><span>Nombre</span><input name="nombre" placeholder="Tu nombre" autoComplete="name" maxLength={120} required /><i aria-hidden="true" /></label>
        <label className="cf-field"><span>Empresa</span><input name="empresa" placeholder="Nombre de tu empresa" autoComplete="organization" maxLength={160} required /><i aria-hidden="true" /></label>
      </div>
      <div className="form-two">
        <label className="cf-field"><span>Email</span><input name="email" type="email" placeholder="correo@empresa.com" autoComplete="email" maxLength={200} required /><i aria-hidden="true" /></label>
        <label className="cf-field"><span>Teléfono o WhatsApp <small>opcional</small></span><input name="telefono" type="tel" placeholder="+52 55 0000 0000" autoComplete="tel" maxLength={40} /><i aria-hidden="true" /></label>
      </div>
    </fieldset>

    <fieldset className="cf-group">
      <legend>Qué quieres decidir</legend>
      <label className="cf-field"><span>Servicio de interés</span><span className="select-wrap"><select name="servicio" defaultValue={initialService} key={initialService} required><option value="" disabled>Selecciona una opción</option>{serviceGroups.map(group => <optgroup label={group.label} key={group.label}>{group.items.map(item => <option key={item.id}>{item.title}</option>)}</optgroup>)}<option>No lo sé aún</option></select><ChevronDown size={17} /></span><i aria-hidden="true" /></label>
      <div className="cf-choice" role="radiogroup" aria-label="Industria">
        <span className="cf-choice-label">Industria</span>
        <div>{INDUSTRIES.map((option, i) => <label key={option}><input type="radio" name="industria" value={option} required={i === 0} /><span>{option}</span></label>)}</div>
      </div>
      <label className="cf-field"><span>¿Qué necesitas entender o evaluar?</span><textarea name="mensaje" rows={4} maxLength={4000} placeholder="Producto, objetivo del estudio, número aproximado de muestras, ciudades o países..." required /><i aria-hidden="true" /></label>
    </fieldset>

    <fieldset className="cf-group">
      <legend>Cómo seguimos</legend>
      <div className="cf-choice" role="radiogroup" aria-label="¿Para cuándo lo necesitas?">
        <span className="cf-choice-label">¿Para cuándo lo necesitas?</span>
        <div>{TIMINGS.map(option => <label key={option}><input type="radio" name="plazo" value={option} /><span>{option}</span></label>)}</div>
      </div>
      <div className="cf-choice cf-choice-segment" role="radiogroup" aria-label="¿Cómo prefieres que te contactemos?">
        <span className="cf-choice-label">¿Cómo prefieres que te contactemos?</span>
        <div>{['Email', 'Teléfono', 'WhatsApp'].map(option => <label key={option}><input type="radio" name="contacto" value={option} defaultChecked={option === 'Email'} /><span>{option}</span></label>)}</div>
      </div>
    </fieldset>

    <div className="form-trap" aria-hidden="true"><label>No llenar este campo<input name="web" tabIndex={-1} autoComplete="off" /></label></div>

    <div className="cf-footer">
      <div className="cf-vial" aria-live="polite">
        <div className="cf-tube" aria-hidden="true"><i style={{ '--cf-fill': done / REQUIRED_FIELDS.length } as React.CSSProperties} /></div>
        <span>{ready ? 'Muestra lista para enviar' : `Datos clave ${done} de ${REQUIRED_FIELDS.length}`}</span>
      </div>
      <button className="button button-teal action-control action-glide" type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'}><ActionContent>{status === 'sending' ? 'Enviando...' : 'Enviar solicitud'}</ActionContent></button>
    </div>
    <p className="form-legal">Al enviar aceptas nuestro <Link to="/privacidad">Aviso de privacidad</Link>.</p>
    {status === 'error' && <p className="form-feedback is-error" role="alert">No pudimos enviar tu consulta. Intenta de nuevo o escríbenos a <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>}
  </form>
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
    <RouteMeta pathname={displayLocation.pathname} />
    <main className={`page-stage ${phase === 'idle' ? '' : `is-${phase}`}`} data-route={displayLocation.pathname}>
      <Routes location={displayLocation}>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicios" element={<ServicesExplorer />} />
        <Route path="/nosotros" element={<AboutPage><ContactForm /></AboutPage>} />
        <Route path="/privacidad" element={<PrivacyPage />} />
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
  const headerState = useHeaderState(shell, pathname, introActive)
  const navTheme = pathname === '/' ? 'inicio' : pathname.replace(/\/$/, '') === '/nosotros' ? 'laboratorio' : undefined
  return <div className={`site-shell ${headerState}`} data-nav-theme={navTheme} ref={shell}>
    <PageLoadIntro enabled={pathname !== '/'} onActiveChange={setIntroActive} />
    <Header />
    <AnimatedPages />
    <Footer />
  </div>
}
