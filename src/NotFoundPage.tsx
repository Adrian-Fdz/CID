import { useEffect, useRef } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ActionLink } from './ActionControls'
import { useParticleText } from './aromatic/useParticleText'
import './notFound.css'

export default function NotFoundPage() {
  const sample = useRef<HTMLDivElement>(null)
  useParticleText(sample, true)

  useEffect(() => {
    const title = document.title
    document.title = 'Página no encontrada | CID Consultores'
    return () => { document.title = title }
  }, [])

  return <section className="not-found" aria-labelledby="not-found-title">
    <div className="container not-found-layout">
      <div className="not-found-sample" ref={sample}>
        <div className="aroma-text-content">
          <h1 id="not-found-title" aria-label="404. Página no encontrada">4<em>0</em>4</h1>
        </div>
        <button type="button" className="not-found-replay" data-particle-replay>
          <Sparkles size={17} aria-hidden="true" /> Deshacer el 404
        </button>
      </div>

      <div className="not-found-copy">
        <h2>Esta página <em>se hizo polvo.</em></h2>
        <p>Seguramente evaporamos el enlace en una prueba de laboratorio.</p>
        <div className="not-found-actions">
          <ActionLink to="/" appearance="roll">Volver a Inicio</ActionLink>
          <Link to="/servicios">Explorar servicios <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </div>
  </section>
}
