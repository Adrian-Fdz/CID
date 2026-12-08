import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUpRight, Instagram, Linkedin, Mail } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import prep from '../assets/visual/cid-preparacion-fragancias.webp'
import booths from '../assets/visual/cid-cabinas-instalaciones.webp'
import testing from '../assets/visual/cid-evaluacion-suavizante-iphone15.webp'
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
  { title: 'Quien usa el producto', text: 'Escuchamos cómo una persona describe la ropa recién lavada y qué espera encontrar cuando vuelve a usarla.', link: 'Estudios con consumidores', id: 'estudios-consumidores' },
  { title: 'Quien evalúa la muestra', text: 'El panel compara las telas en condiciones controladas. Un vocabulario compartido permite describir el aroma y su intensidad.', link: 'Evaluación sensorial', id: 'evaluacion-sensorial' },
  { title: 'Quien interpreta los resultados', text: 'Cruzamos esas observaciones con las preferencias de los consumidores para orientar el siguiente ajuste de la fórmula.', link: 'Optimización de fórmulas', id: 'optimizacion' },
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
      <h2 id="ab-origin-title">Primero fue<br/><em>la perfumería.</em></h2>
      <p>José Luis, fundador de CID y perfumista senior, lleva más de 50 años trabajando con aromas y sabores. De ese oficio nació una pregunta que sigue guiando al equipo: ¿cómo se percibe una fórmula fuera del laboratorio?</p>
      <p>CID comenzó en los años noventa con estudios de consumidores. En más de 30 años, ese trabajo creció hasta reunir investigación de mercado, paneles sensoriales y consultoría a la medida.</p>
    </div>
    <figure className="ab-origin-print"><img src={images.perfume} loading="lazy" alt="Manos comparando tiras olfativas junto a frascos de materias primas."/>
      <figcaption>El oficio del perfumista <span>Materias primas y tiras olfativas</span></figcaption>
    </figure>
  </section>
}

function Perspectives() {
  return <section className="ab-perspectives" aria-labelledby="ab-perspectives-title"><div className="container ab-perspectives-grid">
    <header><span className="ab-kicker">Cómo piensa el equipo</span>
      <h2 id="ab-perspectives-title">Una misma tela.<br/><em>Tres miradas.</em></h2>
      <p>Imagina que una marca quiere cambiar la fragancia de su suavizante. Así conectamos el contexto de uso, la medición y la decisión.</p>
    </header>
    <div className="ab-roles">{perspectives.map(role => <article key={role.id}>
      <h3>{role.title}</h3><p>{role.text}</p>
      <Link to={'/servicios#'+role.id}>{role.link} <ArrowUpRight size={16}/></Link>
    </article>)}</div>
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
    if (hash !== '#origen' && hash !== '#contacto') return
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(hash.slice(1))
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, key])
  return <div className="ab"><Laboratory/><Origins/><Perspectives/><Region/>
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
