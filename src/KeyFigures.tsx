import { useEffect, useRef, useState } from 'react'
import './keyFigures.css'

// Cifras tomadas del propio sitio (Nosotros y la galería de marcas). Cambiar aquí si se actualizan.
const figures = [
  { value: '30', suffix: '+', label: 'Años de investigación', note: 'Desde los noventa, con base en Ciudad de México.' },
  { value: '8', suffix: '', label: 'Países con proyectos', note: 'De Estados Unidos a Argentina.' },
  { value: '50', suffix: '+', label: 'Años de oficio en perfumería y sabores', note: 'La experiencia de nuestro fundador, José Luis.' },
  { value: '10', suffix: '', label: 'Marcas líderes', note: 'Casas de fragancia, sabores y consumo que han confiado en CID.' },
]

// Cada dígito es un carrete 0–9 que gira dos vueltas antes de detenerse en su número.
function Reel({ digit, delay }: { digit: number, delay: number }) {
  return <span className="kf-digit" aria-hidden="true">
    <span className="kf-reel" style={{ '--kf-stop': 10 + digit, '--kf-delay': `${delay}ms` } as React.CSSProperties}>
      {Array.from({ length: 20 }, (_, i) => <span key={i}>{i % 10}</span>)}
    </span>
  </span>
}

export default function KeyFigures() {
  const root = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = root.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setVisible(true)
      observer.disconnect()
    }, { threshold: 0.35 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <section className={`kf ${visible ? 'is-visible' : ''}`} ref={root} aria-labelledby="kf-title">
    <div className="container">
      <header className="kf-head">
        <span className="section-tag"><i />CID EN CIFRAS</span>
        <h2 id="kf-title">Tres décadas convirtiendo percepción <em>en decisiones.</em></h2>
      </header>
      <dl className="kf-grid">
        {figures.map((figure, index) => <div className="kf-item" key={figure.label} style={{ '--kf-i': index } as React.CSSProperties}>
          <dt className="kf-label">{figure.label}</dt>
          <dd className="kf-value">
            <span className="kf-sr">{figure.value}{figure.suffix}</span>
            {figure.value.split('').map((digit, d) => <Reel key={d} digit={Number(digit)} delay={index * 140 + d * 90} />)}
            {figure.suffix && <span className="kf-suffix" aria-hidden="true">{figure.suffix}</span>}
          </dd>
          <dd className="kf-note">{figure.note}</dd>
        </div>)}
      </dl>
    </div>
  </section>
}
