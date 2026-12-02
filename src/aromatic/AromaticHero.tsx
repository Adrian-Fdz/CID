import { ActionLink } from '../ActionControls'
import AromaticBackground from './AromaticBackground'

// Propuesta de hero con fondo aromático animado. Solo se usa en /prueba mientras se valida.
export default function AromaticHero() {
  return <section className="aroma-hero">
    <AromaticBackground />
    <div className="aroma-hero-veil" aria-hidden="true" />
    <div className="aroma-hero-inner">
      <div className="hero-copy">
        <span className="section-tag"><i />INVESTIGACIÓN QUE IMPULSA DECISIONES</span>
        <h1>Transformamos<br />percepción en<br /><em>estrategia.</em></h1>
        <p>Investigación de mercado, consumer insights y evaluación sensorial para convertir lo que las personas perciben, sienten y prefieren en decisiones de negocio.</p>
        <div className="hero-actions"><ActionLink appearance="roll" to="/servicios">Conocer servicios</ActionLink></div>
      </div>
    </div>
  </section>
}
