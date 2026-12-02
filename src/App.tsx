import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Instagram, Linkedin, Mail, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { images } from './assets'
import { CONTACT } from './contact'
import CidWordmark from './CidWordmark'
import { ActionLink, ActionContent } from './ActionControls'
import { scrollToElement, scrollToTop } from './SmoothScroll'
import americasMap from './americas-map.svg'
import client01 from './assets/client-logos/client-01.png'
import colgateLogo from './assets/client-logos/colgate.png'
import givaudanLogo from './assets/client-logos/givaudan.png'
import iffLogo from './assets/client-logos/iff.png'
import jafraLogo from './assets/client-logos/jafra.png'
import lorealLogo from './assets/client-logos/loreal.png'
import pgLogo from './assets/client-logos/pg.png'
import client08 from './assets/client-logos/client-08.png'
import firmenichLogo from './assets/client-logos/firmenich.png'
import saborTealLogo from './assets/client-logos/sabor-2026-teal.png'
import client11 from './assets/client-logos/client-11.png'
import client12 from './assets/client-logos/client-12.png'
import saborRedLogo from './assets/client-logos/sabor-2026-red.png'

const BrandLab = lazy(() => import('./BrandExperiments'))
const AromaticHero = lazy(() => import('./aromatic/AromaticHero'))

const services = [
  {
    number: '01',
    title: 'Estudios con consumidores',
    short: 'Descubrimos cómo las personas perciben, recuerdan y prefieren productos, aromas y sabores.',
    detail: 'Entendemos cómo el consumidor final percibe, siente y recuerda un aroma, sabor o producto.',
    image: images.consumers,
    imageAlt: 'Personas evaluando muestras de producto en una conversación guiada',
    methods: ['Focus Groups', 'Estudios 1 a 1', 'Sniff Tests', 'Uso en casa'],
    uses: ['Validación de producto', 'Benchmark competitivo', 'Preferencia', 'Comprensión del consumidor'],
  },
  {
    number: '02',
    id: 'optimizacion',
    title: 'Optimización de perfumes y sabores',
    short: 'Encontramos el equilibrio entre percepción, desempeño sensorial y costo.',
    detail: 'Encontramos el punto óptimo entre percepción, desempeño sensorial y costo.',
    long: 'Cuando un perfume o sabor ya funciona, la pregunta es cuánto de él realmente importa. Evaluamos qué ingredientes y dosis aportan percepción al consumidor y cuáles solo suman costo, para llegar a una fórmula más eficiente sin perder lo que la gente valora.',
    outcome: 'Una fórmula equilibrada entre percepción, desempeño y costo.',
    image: images.perfume,
    imageAlt: 'Tiras olfativas e ingredientes junto a muestras de perfumería',
    methods: ['Reducción de costos', 'Dosificación óptima', 'Validación sensorial', 'Desarrollo conceptual'],
  },
  {
    number: '03',
    id: 'evaluacion-sensorial',
    title: 'Evaluación sensorial',
    short: 'Medimos atributos sensoriales con paneles, protocolos y análisis estadístico.',
    detail: 'Medimos y describimos objetivamente las propiedades sensoriales que determinan la experiencia del producto.',
    long: 'Medimos y describimos de forma objetiva las propiedades sensoriales que definen la experiencia de un producto, como aroma, sabor e intensidad. Con protocolos estandarizados y análisis estadístico, los resultados son comparables y repetibles.',
    outcome: 'Un perfil sensorial claro y datos confiables para decidir.',
    image: images.sensory,
    imageAlt: 'Participantes en una evaluación sensorial controlada',
    methods: ['QDA', 'Pruebas hedónicas', 'Umbral sensorial', 'TDS'],
  },
  {
    number: '04',
    id: 'paneles-expertos',
    title: 'Paneles de expertos',
    short: 'Formamos paneles capaces de reconocer diferencias sensoriales consistentes.',
    detail: 'Seleccionamos, entrenamos y coordinamos paneles capaces de detectar diferencias que un consumidor convencional no puede identificar consistentemente.',
    long: 'Seleccionamos, entrenamos y coordinamos paneles de personas con sensibilidad especial para detectar diferencias que un consumidor convencional no identifica de manera consistente. Pueden trabajar con CID o formarse dentro de tu empresa.',
    outcome: 'Un equipo capaz de evaluar con criterio consistente.',
    image: images.flavors,
    imageAlt: 'Muestras de sabores organizadas para una prueba comparativa',
    methods: ['Selección', 'Entrenamiento', 'Paneles de consumidores', 'Paneles internos'],
  },
  {
    number: '05',
    id: 'proyectos-a-medida',
    title: 'Proyectos a medida',
    short: 'Diseñamos el estudio y las herramientas alrededor de la pregunta.',
    detail: 'Cuando un reto no encaja en una metodología existente, diseñamos el estudio, protocolo y herramientas desde cero.',
    long: 'No todos los retos encajan en una metodología existente. Diseñamos el estudio, el protocolo y las herramientas desde cero, incluyendo equipos especiales y preparación de muestras, alrededor de la pregunta de tu negocio.',
    outcome: 'Un estudio hecho exactamente para tu pregunta.',
    image: images.samplePreparation,
    imageAlt: 'Preparación manual de muestras textiles para una evaluación de suavizante',
    methods: ['Equipos especiales', 'Preparación de muestras', 'Protocolos propios', 'Estudios integrales'],
  },
]

const consumerMethods = [
  {
    id: 'sniff-tests',
    title: 'Sniff Tests',
    tag: 'ESPECIALIDAD CID',
    short: 'Cápsulas que se limpian entre muestras para apreciar el aroma al 100%.',
    detail: 'Un método muy especializado: cada participante evalúa el aroma dentro de una cápsula que se limpia entre muestra y muestra, para que no quede ningún otro olor. El resultado es una percepción pura, sin interferencias del ambiente ni de otras muestras.',
    ideal: 'Comparar aromas y medir agrado e intensidad sin interferencias',
    image: images.sniffTest,
    alt: 'Participante evaluando el aroma de una muestra en una cabina olfativa',
    featured: true,
  },
  {
    id: 'focus-groups',
    title: 'Focus Groups',
    tag: 'GRUPAL',
    short: 'Conversaciones guiadas para explorar emociones y preferencias.',
    detail: 'Un moderador guía la conversación con un grupo de consumidores. La dinámica grupal ayuda a descubrir cómo hablan del producto, qué emociones despierta y qué ideas surgen al compartirlo.',
    ideal: 'Explorar conceptos, lenguaje y primeras reacciones',
    image: images.focusGroup,
    alt: 'Grupo de personas evaluando muestras en una conversación guiada',
  },
  {
    id: 'estudios-1-a-1',
    title: 'Estudios 1 a 1',
    tag: 'INDIVIDUAL',
    short: 'Entrevistas en profundidad, sin la influencia del grupo.',
    detail: 'Entrevistas individuales y en profundidad. Sin la influencia del grupo, cada persona expresa con libertad cómo percibe y recuerda el producto.',
    ideal: 'Percepciones personales que el grupo podría sesgar',
    image: images.oneToOne,
    alt: 'Entrevista individual con una participante evaluando una muestra',
  },
  {
    id: 'visitas-a-casa',
    title: 'Visitas a casa',
    tag: 'EN CAMPO',
    short: 'Vamos a donde viven las personas para conversar en su entorno.',
    detail: 'Vamos a los hogares y lugares donde viven las personas para conversar con ellas en su entorno. Observamos el contexto real en que el producto se compra, se guarda y se usa.',
    ideal: 'Entender hábitos, contexto y entorno de uso',
    image: images.homeVisit,
    alt: 'Investigadora conversando con una persona en su hogar',
  },
  {
    id: 'uso-en-casa',
    title: 'Uso en casa',
    tag: 'EXPERIENCIA REAL',
    short: 'El producto se vive en el hogar, dentro de la rutina real.',
    detail: 'El participante lleva el producto a su hogar y lo usa en su rutina durante un periodo definido. Así capturamos la experiencia completa: cómo se siente al usarlo, cómo se recuerda y qué lo hace volver a elegirlo.',
    ideal: 'Validar desempeño y agrado en condiciones reales de uso',
    image: images.homeUse,
    alt: 'Persona lavando ropa en su hogar durante una prueba de uso',
  },
]

const consumerUses = ['Validación de producto', 'Benchmark competitivo', 'Preferencia', 'Comprensión del consumidor']

const otherServices = services.filter(service => service.number !== '01')

const flowExample = '¿Podemos reducir el costo de una fragancia sin que el consumidor lo note?'

const flowSteps = [
  {
    number: '01',
    title: 'Definir',
    action: 'Aterrizamos contigo la decisión que hay detrás de la pregunta y qué tendría que ser cierto para tomarla.',
    result: 'El planteamiento del estudio: objetivo, público y criterio de éxito.',
    example: 'Definimos cuánta diferencia sensorial es aceptable y en qué consumidores importa.',
  },
  {
    number: '02',
    title: 'Investigar',
    action: 'Conocemos el producto, la categoría y a las personas que lo usan, y diseñamos el estudio a la medida.',
    result: 'Un diseño de estudio claro: método, muestra y protocolo.',
    example: 'Comparamos la fórmula actual contra la optimizada con consumidores reales.',
  },
  {
    number: '03',
    title: 'Evaluar',
    action: 'Llevamos las muestras a las personas con el método adecuado: sniff test, focus group, uso en casa o paneles.',
    result: 'Datos de percepción recogidos con protocolos controlados.',
    example: 'Un sniff test mide si las personas distinguen una fórmula de la otra.',
  },
  {
    number: '04',
    title: 'Analizar',
    action: 'Cruzamos lo que dicen las personas con lo que muestran los datos para separar lo que importa de lo que no.',
    result: 'Hallazgos claros: qué pesa en la preferencia y por qué.',
    example: 'Vemos que el cambio no altera la preferencia en el segmento principal.',
  },
  {
    number: '05',
    title: 'Recomendar',
    action: 'Traducimos los hallazgos en una recomendación concreta para tu siguiente decisión.',
    result: 'Una recomendación accionable, respaldada por datos.',
    example: 'Adoptar la fórmula optimizada con el ahorro de costo respaldado por la percepción del consumidor.',
  },
]

function DecisionFlow() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
      })
    }, { rootMargin: '-42% 0px -48% 0px' })
    stepRefs.current.forEach((element) => element && observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return <section className="section flow-section">
    <div className="container flow-grid">
      <div className="flow-intro">
        <SectionTag>NUESTRA FORMA DE TRABAJAR</SectionTag>
        <h2>De una pregunta de negocio a una <em>decisión clara.</em></h2>
        <p>Partimos del reto, elegimos la metodología adecuada y transformamos los hallazgos en una recomendación concreta. Esto es lo que pasa en cada paso.</p>
        <div className="flow-example">
          <span>EJEMPLO ILUSTRATIVO</span>
          <p>{flowExample}</p>
          <div className="flow-example-progress" aria-hidden="true"><i style={{ width: `${((active + 1) / flowSteps.length) * 100}%` }} /></div>
          <small>Paso {flowSteps[active].number} de {String(flowSteps.length).padStart(2, '0')} · {flowSteps[active].title}</small>
        </div>
        <ButtonLink to="/nosotros#contacto">Cuéntanos tu pregunta</ButtonLink>
      </div>
      <ol className="flow-steps">
        {flowSteps.map((step, index) => <li className={`flow-step ${index === active ? 'is-active' : ''} ${index < active ? 'is-done' : ''}`} data-index={index} key={step.number} ref={(element) => { stepRefs.current[index] = element }}>
          <div className="flow-step-head"><span className="flow-step-number">{step.number}</span><h3>{step.title}</h3></div>
          <p className="flow-step-action">{step.action}</p>
          <dl>
            <div><dt>Lo que recibes</dt><dd>{step.result}</dd></div>
            <div className="is-example"><dt>En el ejemplo</dt><dd>{step.example}</dd></div>
          </dl>
        </li>)}
      </ol>
    </div>
  </section>
}


type ClientLogo = { id: string, name: string, src: string, viewBox: string, tone?: 'badge-teal' | 'badge-red' }

const clientRows: ClientLogo[][] = [
  [
    { id: '01', name: 'Logotipo de cliente CID', src: client01, viewBox: '179 199 1698 1637' },
    { id: 'colgate', name: 'Colgate', src: colgateLogo, viewBox: '20 726 1951 539' },
    { id: 'givaudan', name: 'Givaudan', src: givaudanLogo, viewBox: '22 775 1957 450' },
    { id: 'iff', name: 'IFF', src: iffLogo, viewBox: '203 203 1594 1594' },
    { id: 'jafra', name: 'Jafra', src: jafraLogo, viewBox: '197 732 1606 742' },
    { id: 'loreal', name: 'L’Oréal', src: lorealLogo, viewBox: '180 180 1653 1653' },
    { id: 'pg', name: 'P&G', src: pgLogo, viewBox: '261 280 1465 1461' },
  ],
  [
    { id: '08', name: 'Emblema de cliente CID', src: client08, viewBox: '177 355 1640 1213' },
    { id: 'firmenich', name: 'Firmenich', src: firmenichLogo, viewBox: '83 739 1821 519' },
    { id: 'sabor-teal', name: 'Sabor del Año 2026', src: saborTealLogo, viewBox: '270 166 1448 1666', tone: 'badge-teal' },
    { id: '11', name: 'Logotipo geométrico de cliente CID', src: client11, viewBox: '279 273 1424 1430' },
    { id: '12', name: 'Emblema de cliente CID con toro', src: client12, viewBox: '250 238 1552 1533' },
    { id: 'sabor-red', name: 'Sabor del Año 2026', src: saborRedLogo, viewBox: '202 88 1584 1826', tone: 'badge-red' },
  ],
]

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

function BrandMarquee({ brands, direction }: { brands: ClientLogo[], direction: 'left' | 'right' }) {
  return <div className={`brand-marquee brand-marquee-${direction}`} aria-label={brands.map(brand => brand.name).join(', ')}>
    <div className="brand-marquee-track">
      {[0, 1].map((copy) => <div className="brand-marquee-group" aria-hidden={copy === 1} key={copy}>
        {brands.map((brand) => <span className={`client-logo ${brand.tone ? 'is-badge' : ''}`} key={`${copy}-${brand.id}`}>
            <svg viewBox={brand.viewBox} role="img" aria-label={brand.name} preserveAspectRatio="xMidYMid meet">
              <image href={brand.src} width="2000" height="2000" />
            </svg>
          </span>)}
      </div>)}
    </div>
  </div>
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

function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => { setOpen(false) }, [pathname])
  return <header className="site-header">
    <div className="container nav-inner">
      <Brand />
      <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Navegación principal">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/servicios">Servicios</NavLink>
        <NavLink to="/nosotros">Nosotros</NavLink>
        <NavLink to="/prueba">Prueba</NavLink>
        <Link to="/nosotros#contacto" onClick={() => setOpen(false)}>Contacto</Link>
        <Link className="nav-mobile-cta" to="/nosotros#contacto">Hablar con un consultor <ArrowRight size={16} /></Link>
      </nav>
      <ActionLink appearance="satellite" variant="navy" className="nav-cta" to="/nosotros#contacto">Hablar con un consultor</ActionLink>
      <button className="menu-toggle" type="button" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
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
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} CID Consultores</span><span>Personas. Insights. Oportunidades.</span></div>
  </footer>
}

function SectionTag({ children }: { children: string }) { return <span className="section-tag"><i />{children}</span> }

function ButtonLink({ to, children, variant = 'teal' }: { to: string, children: React.ReactNode, variant?: 'teal' | 'outline' | 'light' }) {
  return <ActionLink to={to} variant={variant}>{children}</ActionLink>
}

function ImagePanel({ src, alt, className = '' }: { src: string, alt: string, className?: string }) {
  return <div className={`image-panel ${className}`}><img src={src} alt={alt} loading="lazy" /></div>
}

function ClosingCTA() {
  return <section className="closing-cta">
    <div className="closing-orbit orbit-one" /><div className="closing-orbit orbit-two" />
    <div className="container closing-inner"><span className="mini-label">CONVERSEMOS</span><h2>Cada producto genera una percepción.<br /><em>Hagamos que trabaje a tu favor.</em></h2><ActionLink to="/nosotros#contacto" variant="light" appearance="editorial">Cuéntanos sobre tu proyecto</ActionLink></div>
  </section>
}

function ConsumerStudies({ variant }: { variant: 'showcase' | 'detail' }) {
  const detailed = variant === 'detail'
  return <section className={`section consumer-studies is-${variant}`} id="estudios-consumidores">
    <div className="container">
      <div className="consumer-head">
        <div>
          <SectionTag>NUESTRO SERVICIO ESTRELLA</SectionTag>
          <h2>Estudios con <em>consumidores.</em></h2>
          <p>Entendemos cómo el consumidor final percibe, siente y recuerda un aroma, sabor o producto, con métodos altamente especializados que llevamos a donde las personas realmente viven la experiencia.</p>
        </div>
        {detailed
          ? <div className="consumer-uses">
            <h4>CUÁNDO UTILIZARLO</h4>
            <ul>{consumerUses.map(use => <li key={use}><Check size={14} />{use}</li>)}</ul>
          </div>
          : <Link className="text-link consumer-more" to="/servicios">Ver cómo lo hacemos <ArrowUpRight size={18} /></Link>}
      </div>
      {detailed
        ? <div className="consumer-rows">
          {consumerMethods.map((method, index) => <article className="consumer-row" key={method.title}>
            <div className="consumer-row-image"><img src={method.image} alt={method.alt} loading="lazy" /></div>
            <div className="consumer-row-body">
              <span>{String(index + 1).padStart(2, '0')} / {method.tag}</span>
              <h3>{method.title}</h3>
              <p>{method.detail}</p>
              <div className="consumer-ideal"><h4>IDEAL PARA</h4><p>{method.ideal}</p></div>
              <Link className="text-link row-cta" to={`/nosotros?servicio=${method.id}#contacto`}>Cotizar este servicio <ArrowUpRight size={18} /></Link>
            </div>
          </article>)}
        </div>
        : <div className="consumer-grid">
          {consumerMethods.map(method => <article className={`consumer-card ${method.featured ? 'is-featured' : ''}`} key={method.title}>
            <div className="consumer-card-image"><img src={method.image} alt={method.alt} loading="lazy" /></div>
            <div className="consumer-card-body"><span>{method.tag}</span><h3>{method.title}</h3><p>{method.short}</p></div>
          </article>)}
        </div>}
      {detailed && <div className="consumer-cta"><ButtonLink to="/nosotros#contacto" variant="light">Cotizar un estudio con consumidores</ButtonLink></div>}
    </div>
  </section>
}

function HomePage() {
  return <>
    <section className="home-hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <SectionTag>INVESTIGACIÓN QUE IMPULSA DECISIONES</SectionTag>
          <h1>Transformamos<br />percepción en<br /><em>estrategia.</em></h1>
          <p>Investigación de mercado, consumer insights y evaluación sensorial para convertir lo que las personas perciben, sienten y prefieren en decisiones de negocio.</p>
          <div className="hero-actions"><ActionLink appearance="roll" to="/servicios">Conocer servicios</ActionLink></div>
        </div>
        <div className="hero-visual"><img src={images.hero} alt="Investigadora evaluando una muestra aromática en una composición editorial" fetchPriority="high" /><div className="hero-visual-label label-top">CONSUMIDORES<br />PERCEPCIÓN<br />AROMAS<br />SABORES</div><div className="hero-visual-label label-bottom">EXPLORAR <span>→</span> MEDIR <span>→</span> ENTENDER <span>→</span> DECIDIR</div></div>
      </div>
    </section>
    <section className="section intro-section"><div className="container intro-grid"><div className="intro-photo"><ImagePanel src={images.sensory} alt="Participantes evaluando muestras sensoriales" /><div className="photo-index">01 / EXPERTISE SENSORIAL</div></div><div className="intro-copy"><SectionTag>EXPERTISE SENSORIAL</SectionTag><h2>Entender al consumidor va más allá de preguntar si algo <em>le gusta.</em></h2><p>Combinamos investigación, ciencia sensorial y experiencia para entender qué atributos realmente impulsan la percepción y preferencia del consumidor.</p><Link className="text-link" to="/nosotros">Conoce a CID <ArrowUpRight size={18} /></Link></div></div></section>
    <ConsumerStudies variant="showcase" />
    <section className="section services-preview"><div className="container"><div className="section-heading"><SectionTag>NUESTROS SERVICIOS</SectionTag><h2>Soluciones diseñadas<br /><em>alrededor de cada reto.</em></h2></div><div className="service-preview-grid">{[services[1], services[2], services[4]].map((service) => <Link to="/servicios" className="service-preview-card" key={service.number}><div className="service-preview-image"><img src={service.image} alt={service.imageAlt} loading="lazy" /></div><div className="service-preview-content"><span>{service.number} / CAPACIDAD</span><ArrowUpRight size={21} strokeWidth={1.4} /><h3>{service.title}</h3><p>{service.short}</p></div></Link>)}</div><Link className="text-link preview-more" to="/servicios">Ver todos los servicios <ArrowUpRight size={18} /></Link></div></section>
    <DecisionFlow />
    <section className="clients-section">
      <div className="container clients-head">
        <div>
          <SectionTag>UNA TRAYECTORIA CON MARCAS DE DISTINTAS INDUSTRIAS</SectionTag>
          <h2>Marcas que han <em>confiado en CID.</em></h2>
        </div>
        <div className="clients-proof">
          <p>Desde fragancias y sabores hasta cuidado personal y hogar, hemos acompañado a equipos de marca a tomar decisiones con evidencia sensorial y del consumidor.</p>
          <dl>
            <div><dt>30+</dt><dd>años de experiencia</dd></div>
            <div><dt>08</dt><dd>países en nuestra trayectoria</dd></div>
            <div><dt>05</dt><dd>industrias atendidas</dd></div>
          </dl>
        </div>
      </div>
      <div className="client-marquees"><BrandMarquee brands={clientRows[0]} direction="left" /><BrandMarquee brands={clientRows[1]} direction="right" /></div>
    </section>
    <ClosingCTA />
  </>
}

function ServicesPage() {
  return <>
    <section className="page-hero services-hero"><div className="container page-hero-grid"><div><SectionTag>CAPACIDADES</SectionTag><h1>Investigación diseñada para responder <em>preguntas reales.</em></h1><p>No partimos de una metodología. Partimos de la pregunta que tu negocio necesita resolver.</p></div><div className="page-hero-image"><img src={images.flavors} alt="Muestras comparativas de sabores y aromas" /></div></div></section>
    <ConsumerStudies variant="detail" />
    <section className="services-index section"><div className="container"><div className="services-intro"><div><SectionTag>OTROS SERVICIOS QUE OFRECEMOS</SectionTag><h2>Más formas de entender <em>la percepción.</em></h2></div><p>Unimos la investigación con el criterio sensorial para responder a cada reto con la profundidad que necesita.</p></div><div className="other-services">{otherServices.map((service) => <article className="other-service" key={service.number}><div className="other-service-image"><img src={service.image} alt={service.imageAlt} loading="lazy" /></div><div className="other-service-body"><span className="other-service-number">{service.number} / SERVICIO</span><h3>{service.title}</h3><p>{service.long}</p><div className="method-chips">{service.methods.map(method => <span key={method}><Check size={13} />{method}</span>)}</div><div className="other-service-outcome"><h4>LO QUE OBTIENES</h4><p>{service.outcome}</p></div><Link className="text-link row-cta" to={`/nosotros?servicio=${service.id}#contacto`}>Cotizar este servicio <ArrowUpRight size={18} /></Link></div></article>)}</div></div></section>
    <section className="tailored-note"><div className="container tailored-grid"><span>0 FÓRMULAS GENÉRICAS</span><h2>La metodología correcta empieza con una buena pregunta.</h2><ButtonLink to="/nosotros#contacto" variant="outline">Hablar con CID</ButtonLink></div></section>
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
    <section className="page-hero about-hero"><div className="container about-hero-inner"><SectionTag>CID CONSULTORES</SectionTag><h1>Más de 30 años<br /><em>entendiendo percepción.</em></h1><p>CID nació en Ciudad de México con una especialización inusual: entender cómo las personas perciben aromas, sabores y productos, y convertir ese conocimiento en decisiones útiles para las marcas.</p><div className="about-hero-photo"><img src={images.consumers} alt="Grupo de consumidores conversando sobre productos" /></div></div></section>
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
    <main className={`page-stage ${phase === 'idle' ? '' : `is-${phase}`}`}>
      <Routes location={displayLocation}>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicios" element={<ServicesPage />} />
        <Route path="/nosotros" element={<AboutPage />} />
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

  return `${scrolled ? 'is-scrolled' : ''} ${hover ? 'is-hover' : ''} ${settled && !hover ? 'is-compact' : ''}`
}

export default function App() {
  const { pathname } = useLocation()
  const shell = useRef<HTMLDivElement>(null)
  const [introActive, setIntroActive] = useState(false)
  const prueba = pathname === '/prueba'
  const headerState = useHeaderState(shell, pathname, introActive && !prueba)
  return <div className={`site-shell ${prueba ? 'prueba-page' : ''} ${headerState}`} ref={shell}>
    {!prueba && <PageLoadIntro onActiveChange={setIntroActive} />}
    <Header />
    {prueba
      ? <Suspense fallback={<div style={{ minHeight: 'clamp(680px, 100svh, 900px)', background: '#f9f6ef' }} />}><AromaticHero /><BrandLab embedded /></Suspense>
      : <><AnimatedPages /><Footer /></>}
  </div>
}
