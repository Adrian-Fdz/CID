import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Instagram, Linkedin, Mail } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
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

const scenes = [
  { name: 'Preparación', image: prep, caption: 'Preparación de muestras de fragancia', alt: 'Tres personas preparan frascos de fragancia en una mesa de trabajo.' },
  { name: 'Cabinas', image: booths, caption: 'Cabinas para comparar muestras de aroma', alt: 'Fila de cabinas individuales identificadas con códigos de muestra.' },
  { name: 'Evaluación', image: testing, caption: 'Evaluación de suavizante sobre tela', alt: 'Una participante acerca una tela a su nariz durante una prueba de suavizante.' },
]

const perspectives = [
  { title: 'Investigación con consumidores', text: 'El equipo de investigación escucha cómo se describe una fragancia en casa: qué significa que la ropa huela a limpio y en qué momento se pierde esa sensación.', link: 'Estudios con consumidores', id: 'estudios-consumidores' },
  { title: 'Preparación y evaluación sensorial', text: 'Quienes preparan las muestras controlan la dosis y las condiciones de lavado. El panel compara las telas con referencias comunes para describir la intensidad y el carácter de cada aroma.', link: 'Evaluación sensorial', id: 'evaluacion-sensorial' },
  { title: 'Análisis y consultoría', text: 'Quienes analizan el estudio cruzan lo que detecta el panel con lo que cuenta la gente. Así pueden explicar qué diferencia importa al elegir un suavizante y qué ajuste vale la pena probar.', link: 'Optimización de fórmulas', id: 'optimizacion' },
]

const projectSteps = [
  { name: 'Brief', action: 'Nos cuentas qué producto tienes, quién lo usa y qué decisión necesitas tomar.', output: 'Una pregunta de negocio y un criterio de éxito acordados.' },
  { name: 'Diseño', action: 'Elegimos contigo las muestras, el público y el tipo de prueba.', output: 'Una propuesta con método, alcance, tiempos y cotización.' },
  { name: 'Campo', action: 'Preparamos las muestras y recogemos las respuestas en cabina, en grupo o en casa, según el diseño.', output: 'Observaciones y evaluaciones recogidas bajo el mismo protocolo.' },
  { name: 'Análisis', action: 'Comparamos los resultados y relacionamos los atributos del producto con las preferencias del público.', output: 'Las diferencias que importan y una explicación de su efecto.' },
  { name: 'Entrega', action: 'Revisamos contigo qué respalda la evidencia y qué conviene validar después.', output: 'Hallazgos y una recomendación para la decisión del brief.' },
]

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
        <span className="ab-kicker">Nosotros · CID Consultores</span>
        <div className="aroma-text-content"><h1>El oficio de <br/>entender <em>los sentidos.</em></h1>
          <p>Somos una consultora de investigación sensorial nacida en Ciudad de México. Estudiamos cómo se viven los aromas, sabores y productos para ayudar a las marcas a decidir qué mejorar.</p>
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

function Origins() {
  return <section className="ab-origin container" id="origen" tabIndex={-1} aria-labelledby="ab-origin-title">
    <div className="ab-origin-copy"><span className="ab-kicker">El origen · Ciudad de México</span>
      <h2 id="ab-origin-title">José Luis <em>Cid.</em></h2>
      <p className="ab-founder-role">Fundador y perfumista senior</p>
      <p>José Luis lleva más de 50 años trabajando con aromas y sabores. Su oficio dio origen a una pregunta que sigue guiando a CID: ¿qué reconoce una persona en una fórmula cuando la usa en su propia casa?</p>
      <p>CID nació en los años noventa en Ciudad de México. Hoy, el equipo reúne el oficio del perfumista, la observación del consumidor y el análisis sensorial para responder esa pregunta.</p>
    </div>
    <figure className="ab-origin-print"><img src={images.perfume} loading="lazy" alt="Materias primas, frascos y tiras olfativas sobre una mesa de perfumería."/>
      <figcaption>La mesa del perfumista <span>Materias primas y tiras olfativas</span></figcaption>
    </figure>
  </section>
}

function Perspectives() {
  return <section className="ab-perspectives" aria-labelledby="ab-perspectives-title"><div className="container ab-perspectives-grid">
    <header><span className="ab-kicker">Nuestro equipo</span>
      <h2 id="ab-perspectives-title">Una misma tela.<br/><em>Tres miradas.</em></h2>
      <p>Si una marca cambia la fragancia de su suavizante, distintas personas de CID acompañan la misma muestra desde el laboratorio hasta la interpretación de los resultados.</p>
      <figure className="ab-team-photo"><img src={textilePrep} alt="Integrante del equipo preparando una muestra textil en la mesa de trabajo." loading="lazy"/>
        <figcaption>Preparación de muestras textiles</figcaption></figure>
    </header>
    <div className="ab-roles">{perspectives.map(role => <article key={role.id}>
      <h3>{role.title}</h3><p>{role.text}</p>
      <Link to={'/servicios#'+role.id}>{role.link} <ArrowUpRight size={16}/></Link>
    </article>)}</div>
  </div></section>
}

function Method() {
  return <section className="ab-method container" aria-labelledby="ab-method-title">
    <header><span className="ab-kicker">El método</span><h2 id="ab-method-title">Del brief a <em>la entrega.</em></h2>
      <p>Antes de cotizar, ponemos en común qué necesitas decidir. Así sabes qué vamos a investigar, cómo participas y con qué te quedas.</p></header>
    <ol>{projectSteps.map(step => <li key={step.name}><h3>{step.name}</h3><p>{step.action}</p>
      <dl><dt>Resultado</dt><dd>{step.output}</dd></dl></li>)}</ol>
  </section>
}

function Values() {
  return (
    <section id="valores" tabIndex={-1} className="ab-values" aria-labelledby="ab-values-title">
      <div className="container ab-values-layout">
        <header>
          <span className="ab-kicker">Nuestros valores</span>
          <h2 id="ab-values-title">¿Distinto <em>para quién?</em></h2>
          <p>Un perfumista puede distinguir dos fragancias. Quien lava la ropa nos ayuda a entender si esa diferencia importa. En CID escuchamos a ambos.</p>
        </header>
        <div className="ab-values-photos">
          <figure>
            <img src={detergentTest} alt="Una participante acerca una muestra de detergente a la nariz." loading="lazy" decoding="async"/>
            <figcaption>Evaluación de aroma</figcaption>
          </figure>
          <figure>
            <img src={laundryAtHome} alt="Una mujer saca una prenda de la lavadora en casa." loading="lazy" decoding="async"/>
            <figcaption>Uso en casa</figcaption>
          </figure>
        </div>
        <dl>
          <div><dt>Escucha</dt><dd>Preguntamos qué significa «oler a limpio» para quien usa el producto.</dd></div>
          <div><dt>Rigor</dt><dd>Comparamos las fragancias a la misma dosis y sobre la misma tela.</dd></div>
          <div><dt>Claridad</dt><dd>Explicamos qué cambio vale la pena conservar y qué falta por comprobar.</dd></div>
        </dl>
      </div>
    </section>
  )
}

function Invitation() {
  return <section className="ab-invitation" aria-labelledby="ab-invitation-title"><div className="container">
    <h2 id="ab-invitation-title">¿Qué quieres que alguien recuerde <em>de tu producto?</em></h2>
    <div><p>Puede ser el aroma de una prenda limpia o el sabor que invita a dar otro sorbo. Podemos ayudarte a descubrir qué hace que esa experiencia importe.</p>
      <Link to="/servicios">Encuentra la prueba para tu producto <ArrowUpRight size={18}/></Link></div>
  </div></section>
}

function Region() {
  return <section className="ab-region container" aria-labelledby="ab-region-title">
    <figure><img src={americasMap} width="800" height="680" alt="Mapa de América con los ocho países de la trayectoria de CID destacados." loading="lazy"/></figure>
    <div><span className="ab-kicker">Trayectoria regional</span>
      <h2 id="ab-region-title">Desde México,<br/><em>en ocho países.</em></h2>
      <p>Las alianzas y los proyectos en América ampliaron nuestra forma de escuchar. El mismo producto puede ocupar un lugar distinto en la rutina de cada mercado.</p>
      <ul>{['México', 'Estados Unidos', 'Guatemala', 'Colombia', 'Perú', 'Brasil', 'Chile', 'Argentina'].map(country => <li key={country}>{country}</li>)}</ul>
    </div>
  </section>
}

export default function AboutPage({ children }: { children: ReactNode }) {
  const { hash, key } = useLocation()
  useEffect(() => {
    if (hash !== '#origen' && hash !== '#contacto' && hash !== '#valores') return
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1))
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, key])
  return <div className="ab"><Laboratory/><Origins/><Perspectives/><Method/><Values/><Region/><Invitation/>
    <section className="ab-contact" id="contacto" tabIndex={-1} aria-labelledby="ab-contact-title"><div className="container ab-contact-grid">
      <div><span className="ab-kicker">Contacto</span><h2 id="ab-contact-title">¿Qué necesitas<br/><em>descubrir?</em></h2>
        <p>Cuéntanos qué producto estás evaluando y qué decisión tienes por delante. Te ayudaremos a elegir cómo investigarlo.</p>
        <address className="ab-channels">
          <a href={'mailto:'+CONTACT.email}><Mail/>{CONTACT.email}</a>
          <a href={CONTACT.instagram} target="_blank" rel="noreferrer"><Instagram/>{CONTACT.instagramHandle}</a>
          <a href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Linkedin/>{CONTACT.linkedinLabel}</a>
        </address>
      </div>{children}
    </div></section>
  </div>
}
