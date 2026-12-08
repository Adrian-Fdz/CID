import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import './clientGallery.css'

const files = import.meta.glob('./assets/client-gallery/{*-clean.{png,svg},loreal.svg}', { eager: true, import: 'default' }) as Record<string, string>
const brands = [
  ['colgate-clean.svg', 'Colgate'], ['pg-clean.svg', 'P&G'], ['givaudan-clean.png', 'Givaudan'], ['robertet-clean.svg', 'Robertet'],
  ['loreal.svg', 'L’Oréal Groupe'], ['iff-clean.svg', 'IFF'], ['symrise-clean.svg', 'Symrise'], ['jafra-clean.png', 'JAFRA'],
  ['firmenich-clean.svg', 'Firmenich'], ['takasago-clean.png', 'Takasago'], ['sabor-clean.png', 'Sabor del Año 2026'],
].map(([file, name]) => ({ name, src: files['./assets/client-gallery/' + file] }))

export default function ClientGallery() {
  const [paused, setPaused] = useState(false)
  return <section className="cg" id="marcas" aria-labelledby="cg-title">
    <div className="container">
      <header className="cg-heading">
        <h2 id="cg-title">Marcas que han <em>confiado en CID</em></h2>
        <button type="button" className="cg-motion" aria-controls="cg-brands"
          aria-label={paused ? 'Reanudar carrusel de marcas' : 'Pausar carrusel de marcas'}
          onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        </button>
      </header>
      <div id="cg-brands" className="cg-viewport" data-paused={paused} data-lenis-prevent-horizontal>
        <div className="cg-track">
          {[false, true].map(duplicate => <ul key={String(duplicate)} className="cg-strip" data-duplicate={duplicate}
            aria-hidden={duplicate || undefined} aria-label={duplicate ? undefined : 'Logotipos de las marcas'}>
            {brands.map(brand => <li key={brand.name}><img src={brand.src} alt={duplicate ? '' : brand.name} loading="lazy" decoding="async" /></li>)}
          </ul>)}
        </div>
      </div>
    </div>
  </section>
}
