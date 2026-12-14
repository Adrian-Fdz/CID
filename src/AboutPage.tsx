import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Instagram, Linkedin, Mail } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import prep from '../assets/visual/cid-preparacion-fragancias.webp'
import booths from '../assets/visual/cid-cabinas-instalaciones.webp'
import testing from '../assets/visual/cid-evaluacion-suavizante-iphone15.webp'
import textilePrep from '../assets/visual/cid-preparacion-muestra-manual.webp'
import detergentTest from '../assets/visual/cid-clt-detergente-liquido-iphone15.webp'
import laundryAtHome from '../assets/visual/uso-en-casa-iphone16.webp'
import { images } from './assets'
import americasMap from './americas-map.svg'
import { CONTACT } from './contact'
import { useParticleText } from './aromatic/useParticleText'
import './aboutPage.css'

gsap.registerPlugin(ScrollTrigger)

const scenes = [
  { name: 'Preparación', image: prep, caption: 'Preparación de muestras de fragancia', alt: 'Tres personas preparan frascos de fragancia en una mesa de trabajo.' },
  { name: 'Cabinas', image: booths, caption: 'Cabinas para comparar muestras de aroma', alt: 'Fila de cabinas individuales identificadas con códigos de muestra.' },
  { name: 'Evaluación', image: testing, caption: 'Evaluación de suavizante sobre tela', alt: 'Una participante acerca una tela a su nariz durante una prueba de suavizante.' },
]

const perspectives = [
  { title: 'Investigación con consumidores', short: 'Consumidores', image: images.focusGroup, alt: 'Grupo de personas conversando durante una sesión de investigación.', text: 'El equipo de investigación escucha cómo se describe una fragancia en casa: qué significa que la ropa huela a limpio y en qué momento se pierde esa sensación.', link: 'Estudios con consumidores', id: 'estudios-consumidores' },
  { title: 'Preparación y evaluación sensorial', short: 'Laboratorio', image: textilePrep, alt: 'Integrante del equipo preparando una muestra textil en la mesa de trabajo.', text: 'Quienes preparan las muestras controlan la dosis y las condiciones de lavado. El panel compara las telas con referencias comunes para describir la intensidad y el carácter de cada aroma.', link: 'Evaluación sensorial', id: 'evaluacion-sensorial' },
  { title: 'Análisis y consultoría', short: 'Análisis', image: images.analysis, alt: 'Resultados de un estudio revisados sobre una mesa de trabajo.', text: 'Quienes analizan el estudio cruzan lo que detecta el panel con lo que cuenta la gente. Así pueden explicar qué diferencia importa al elegir un suavizante y qué ajuste vale la pena probar.', link: 'Optimización de fórmulas', id: 'optimizacion' },
]

const projectSteps = [
  { name: 'Brief', action: 'Nos cuentas qué producto tienes, quién lo usa y qué decisión necesitas tomar.', output: 'Una pregunta de negocio y un criterio de éxito acordados.' },
  { name: 'Diseño', action: 'Elegimos contigo las muestras, el público y el tipo de prueba.', output: 'Una propuesta con método, alcance, tiempos y cotización.' },
  { name: 'Campo', action: 'Preparamos las muestras y recogemos las respuestas en cabina, en grupo o en casa, según el diseño.', output: 'Observaciones y evaluaciones recogidas bajo el mismo protocolo.' },
  { name: 'Análisis', action: 'Comparamos los resultados y relacionamos los atributos del producto con las preferencias del público.', output: 'Las diferencias que importan y una explicación de su efecto.' },
  { name: 'Entrega', action: 'Revisamos contigo qué respalda la evidencia y qué conviene validar después.', output: 'Hallazgos y una recomendación para la decisión del brief.' },
]

const countries = ['México', 'Estados Unidos', 'Guatemala', 'Colombia', 'Perú', 'Brasil', 'Chile', 'Argentina']

function Laboratory() {
  const [active, setActive] = useState(0)
  const shot = scenes[active]
  const copy = useRef<HTMLDivElement>(null)
  useParticleText(copy)
  return <header className="ab-lab">
    <div className="ab-film" id="ab-scene">
      <img key={shot.image} src={shot.image} alt={shot.alt} fetchPriority="high"/>
    </div>
    <div className="container ab-lab-inner">
      <div className="ab-cover-copy particle-copy" ref={copy}>
        <span className="ab-kicker">Investigación sensorial desde Ciudad de México</span>
        <div className="aroma-text-content"><h1>El oficio de <br/>entender <em>los sentidos.</em></h1>
          <p>Estudiamos cómo se viven los aromas, sabores y productos para ayudar a las marcas a decidir qué mejorar.</p>
        </div>
        <Link className="ab-cover-link" to="#origen">Conoce nuestra historia <ArrowDown size={17}/></Link>
      </div>
      <div className="ab-contact-sheet">
        <p aria-live="polite">{shot.caption}</p>
        <div className="ab-frames" role="group" aria-label="Escenas del laboratorio">{scenes.map((scene, i) =>
          <button key={scene.name} type="button" aria-pressed={i === active} aria-controls="ab-scene" onClick={() => setActive(i)}>
            <img alt="" src={scene.image} decoding="async"/><span>{scene.name}</span>
          </button>)}</div>
      </div>
    </div>
  </header>
}

// Cada palabra va en su propio span para que el scroll la encienda una por una.
function Words({ text }: { text: string }) {
  return <>{text.split(' ').map((word, i) => <span key={i}><span className="ab-word">{word}</span> </span>)}</>
}

function Origins() {
  return <section className="ab-origin" id="origen" tabIndex={-1} aria-labelledby="ab-origin-title"><div className="container">
    <h2 id="ab-origin-title" className="ab-manifesto">
      <Words text="Primero fue la perfumería. Después, una pregunta: ¿qué reconoce una persona en una fórmula cuando la usa"/><em><Words text="en su propia casa?"/></em>
    </h2>
    <div className="ab-founder">
      <figure className="ab-founder-print" data-ab-scale>
        <div className="ab-frame"><img src={images.perfume} loading="lazy" alt="Materias primas, frascos y tiras olfativas sobre una mesa de perfumería."/></div>
        <figcaption>La mesa del perfumista <span>Materias primas y tiras olfativas</span></figcaption>
      </figure>
      <div className="ab-founder-copy">
        <h3>José Luis <em>Cid</em></h3>
        <p className="ab-founder-role">Fundador y perfumista senior</p>
        <p>Lleva más de 50 años trabajando con aromas y sabores. De ese oficio nació la pregunta que sigue guiando a CID.</p>
        <p>CID nació en los años noventa en Ciudad de México. Hoy, el equipo reúne el oficio del perfumista, la observación del consumidor y el análisis sensorial para responderla.</p>
      </div>
    </div>
  </div></section>
}

function Perspectives() {
  const [open, setOpen] = useState(0)
  return <section className="ab-team" aria-labelledby="ab-team-title"><div className="container">
    <header className="ab-row-head">
      <h2 id="ab-team-title">Una misma tela.<br/><em>Tres miradas.</em></h2>
      <p>Si una marca cambia la fragancia de su suavizante, distintas personas de CID acompañan la misma muestra desde el laboratorio hasta la interpretación de los resultados.</p>
    </header>
    <div className="ab-accordion">{perspectives.map((role, i) =>
      <article key={role.id} className="ab-slice" data-open={i === open} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)}>
        <img src={role.image} alt={role.alt} loading="lazy" decoding="async"/>
        <button type="button" className="ab-slice-tab" aria-expanded={i === open} aria-controls={'ab-slice-'+i} onClick={() => setOpen(i)}>{role.short}</button>
        <div className="ab-slice-body" id={'ab-slice-'+i}>
          <h3>{role.title}</h3><p>{role.text}</p>
          <Link to={'/servicios#'+role.id} tabIndex={i === open ? 0 : -1}>{role.link} <ArrowUpRight size={16}/></Link>
        </div>
      </article>)}
    </div>
  </div></section>
}

function Values() {
  return <section id="valores" tabIndex={-1} className="ab-values" aria-labelledby="ab-values-title"><div className="container">
    <div className="ab-bento">
      <header className="ab-tile ab-tile-head">
        <h2 id="ab-values-title">¿Distinto <em>para quién?</em></h2>
        <p>Un perfumista puede distinguir dos fragancias. Quien lava la ropa nos ayuda a entender si esa diferencia importa. En CID escuchamos a ambos.</p>
      </header>
      <figure className="ab-tile ab-tile-photo ab-tile-tall" data-ab-scale>
        <img src={detergentTest} alt="Una participante acerca una muestra de detergente a la nariz." loading="lazy" decoding="async"/>
        <figcaption>Evaluación de aroma</figcaption>
      </figure>
      <div className="ab-tile ab-tile-value"><strong>Escucha</strong><p>Preguntamos qué significa «oler a limpio» para quien usa el producto.</p></div>
      <div className="ab-tile ab-tile-value"><strong>Rigor</strong><p>Comparamos las fragancias a la misma dosis y sobre la misma tela.</p></div>
      <figure className="ab-tile ab-tile-photo ab-tile-wide" data-ab-scale>
        <img src={laundryAtHome} alt="Una mujer saca una prenda de la lavadora en casa." loading="lazy" decoding="async"/>
        <figcaption>Uso en casa</figcaption>
      </figure>
      <div className="ab-tile ab-tile-value ab-tile-dark ab-tile-wide"><strong>Claridad</strong><p>Explicamos qué cambio vale la pena conservar y qué falta por comprobar.</p></div>
    </div>
  </div></section>
}

function Method() {
  return <section className="ab-method" aria-labelledby="ab-method-title"><div className="container ab-method-layout">
    <header className="ab-method-head">
      <h2 id="ab-method-title">Del brief a <em>la entrega.</em></h2>
      <p>Antes de cotizar, ponemos en común qué necesitas decidir. Así sabes qué vamos a investigar, cómo participas y con qué te quedas.</p>
      <div className="ab-method-rail" aria-hidden="true"><i/></div>
    </header>
    <ol className="ab-steps">{projectSteps.map(step => <li key={step.name} className="ab-step">
      <h3>{step.name}</h3><p>{step.action}</p>
      <dl><dt>Te llevas</dt><dd>{step.output}</dd></dl>
    </li>)}</ol>
  </div></section>
}

function Region() {
  const row = countries.map(country => <span key={country}>{country}<i aria-hidden="true"/></span>)
  return <section className="ab-region" aria-labelledby="ab-region-title">
    <img className="ab-region-map" src={americasMap} width="800" height="680" alt="" loading="lazy"/>
    <div className="container ab-region-copy">
      <h2 id="ab-region-title">Desde México,<br/><em>en ocho países.</em></h2>
      <p>Las alianzas y los proyectos en América ampliaron nuestra forma de escuchar. El mismo producto puede ocupar un lugar distinto en la rutina de cada mercado.</p>
    </div>
    <p className="sr-only">Países: {countries.join(', ')}.</p>
    <div className="ab-marquee" aria-hidden="true"><div className="ab-marquee-track"><div>{row}</div><div>{row}</div></div></div>
  </section>
}

// Movimiento de la página: el título del método se queda fijo mientras pasan los pasos, y las fotos marcadas
// crecen al entrar y se apagan al salir. Con movimiento reducido o en pantallas chicas todo queda estático.
function useAboutMotion(root: React.RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const page = root.current
    if (!page) return
    const mm = gsap.matchMedia()
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 901px)' }, context => {
      const { motion, wide } = context.conditions as { motion: boolean, wide: boolean }
      if (!motion) return

      const manifesto = page.querySelector<HTMLElement>('.ab-manifesto')
      if (manifesto) {
        const words = manifesto.querySelectorAll('.ab-word')
        gsap.fromTo(words, { opacity: 0.12, y: 14 }, { opacity: 1, y: 0, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: manifesto, start: 'top 82%', end: 'bottom 42%', scrub: 0.5 } })
        gsap.fromTo(manifesto, { '--ab-underline': 0 }, { '--ab-underline': 1, ease: 'none', scrollTrigger: { trigger: manifesto, start: 'bottom 60%', end: 'bottom 38%', scrub: 0.5 } })
      }

      gsap.utils.toArray<HTMLElement>('[data-ab-scale]', page).forEach(el => {
        gsap.fromTo(el, { scale: 0.8 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: 0.6 } })
        gsap.fromTo(el, { opacity: 1 }, { opacity: 0.2, ease: 'none', immediateRender: false, scrollTrigger: { trigger: el, start: 'bottom 35%', end: 'bottom top', scrub: 0.6 } })
      })

      const sheet = page.querySelector<HTMLElement>('.ab-sheet')
      if (sheet) gsap.fromTo(sheet, { y: 110, rotate: 2.5, scale: 0.94 }, { y: 0, rotate: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top 30%', scrub: 0.6 } })
      gsap.utils.toArray<HTMLElement>('.ab-next li', page).forEach((item, i) => {
        gsap.fromTo(item, { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.7, delay: i * 0.12, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none reverse' } })
      })

      const head = page.querySelector<HTMLElement>('.ab-method-head')
      const list = page.querySelector<HTMLElement>('.ab-steps')
      const rail = page.querySelector<HTMLElement>('.ab-method-rail i')
      if (!wide || !head || !list) return
      ScrollTrigger.create({
        trigger: list,
        start: 'top 120px',
        end: () => `+=${Math.max(0, list.offsetHeight - head.offsetHeight)}`,
        pin: head,
        pinSpacing: false,
        invalidateOnRefresh: true,
        onUpdate: self => { if (rail) rail.style.transform = `scaleY(${self.progress.toFixed(4)})` },
      })
      gsap.utils.toArray<HTMLElement>('.ab-step', list).forEach(step => {
        ScrollTrigger.create({ trigger: step, start: 'top 62%', end: 'bottom 38%', toggleClass: { targets: step, className: 'is-active' } })
      })
    })
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => { window.removeEventListener('load', refresh); mm.revert() }
  }, [root])
}

export default function AboutPage({ children }: { children: ReactNode }) {
  const { hash, key } = useLocation()
  const root = useRef<HTMLDivElement>(null)
  useAboutMotion(root)
  // Un halo suave sigue al cursor dentro de la sección de contacto.
  const glow = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--glow-x', `${event.clientX - box.left}px`)
    event.currentTarget.style.setProperty('--glow-y', `${event.clientY - box.top}px`)
  }
  useEffect(() => {
    if (hash !== '#origen' && hash !== '#contacto' && hash !== '#valores') return
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1))
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, key])
  return <div className="ab" ref={root}><Laboratory/><Origins/><Perspectives/><Values/><Method/><Region/>
    <section className="ab-contact" id="contacto" tabIndex={-1} aria-labelledby="ab-contact-title" onPointerMove={glow}><div className="container ab-contact-grid">
      <div><h2 id="ab-contact-title">¿Qué necesitas<br/><em>descubrir?</em></h2>
        <p>Cuéntanos qué producto estás evaluando y qué decisión tienes por delante. Te ayudaremos a elegir cómo investigarlo.</p>
        <address className="ab-channels">
          <a href={'mailto:'+CONTACT.email}><Mail/>{CONTACT.email}</a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer"><Instagram/>{CONTACT.instagramHandle}</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Linkedin/>{CONTACT.linkedinLabel}</a>
        </address>
        <ol className="ab-next" aria-label="Qué pasa después de enviar">
          <li><b>Leemos tu solicitud</b> y vemos qué decisión tienes por delante.</li>
          <li><b>Te contactamos</b> para afinar la pregunta, el público y las muestras.</li>
          <li><b>Recibes una propuesta</b> con método, alcance, tiempos y cotización.</li>
        </ol>
        <Link className="ab-contact-alt" to="/servicios">¿Aún no sabes qué prueba necesitas? Ver servicios <ArrowUpRight size={17}/></Link>
      </div><div className="ab-sheet">{children}</div>
    </div></section>
  </div>
}
