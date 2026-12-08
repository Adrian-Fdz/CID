import { useRef } from 'react'
import { ActionLink } from '../ActionControls'
import AromaticBackground from './AromaticBackground'
import { useParticleText } from './useParticleText'

export default function AromaticHero({ description, eyebrow }: { description?: string, eyebrow?: string }) {
  const copy = useRef<HTMLDivElement>(null)
  useParticleText(copy)

  return <section className="aroma-hero">
    <AromaticBackground />
    <div className="aroma-hero-inner">
      <div className="hero-copy" ref={copy}>
        <span className="section-tag"><i />{eyebrow ?? 'INVESTIGACIÓN QUE IMPULSA DECISIONES'}</span>
        <div className="aroma-text-content">
          <h1>Transformamos<br />percepción en<br /><em>estrategia.</em></h1>
          <p>{description ?? 'Investigación de mercado, consumer insights y evaluación sensorial para convertir lo que las personas perciben, sienten y prefieren en decisiones de negocio.'}</p>
        </div>
        <div className="hero-actions"><ActionLink appearance="roll" to="/servicios">Conocer servicios</ActionLink></div>
      </div>
    </div>
  </section>
}
