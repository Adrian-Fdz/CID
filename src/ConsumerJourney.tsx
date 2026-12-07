import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { consumerMethods } from './homeContent'
import { scrollToAnimated, scrollToPosition } from './SmoothScroll'
import './consumerJourney.css'

export default function ConsumerJourney() {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const root = track.current
    if (!root) return
    const chapters = Array.from(root.querySelectorAll<HTMLElement>('article'))
    let frame = 0
    const update = () => {
      frame = 0
      const line = innerHeight * .55
      let current = 0
      for (let i = 1; i < chapters.length; i++) {
        if (chapters[i].getBoundingClientRect().top > line) break
        current = i
      }
      setActive(current)
      const rect = chapters[current].getBoundingClientRect()
      const fraction = Math.max(0, Math.min(1, (line - rect.top) / rect.height))
      root.style.setProperty('--journey-progress', String((current + fraction) / chapters.length))
      root.style.setProperty('--journey-zoom', String(1 + fraction * .055))
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new IntersectionObserver(([entry]) => {
      window.removeEventListener('scroll', queue)
      if (entry.isIntersecting) window.addEventListener('scroll', queue, { passive: true })
      queue()
    })
    observer.observe(root)
    const size = new ResizeObserver(queue)
    size.observe(root)
    window.addEventListener('resize', queue)
    return () => {
      observer.disconnect()
      size.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  return <section className="cj" id="estudios-consumidores" aria-labelledby="cj-title">
    <div className="container">
      <div className="cj-track" ref={track}>
        <div className="cj-stage">
          <header className="cj-head">
            <div><span className="section-tag"><i /> NUESTRO SERVICIO ESTRELLA</span>
              <h2 id="cj-title">Estudios con <em>consumidores.</em></h2></div>
            <p>Descubrimos cómo las personas perciben, sienten y recuerdan un aroma, sabor o producto, tanto en el laboratorio como en su vida cotidiana.</p>
          </header>
          <div className="cj-photos">
            {consumerMethods.map((m, i) => <img key={m.id} data-active={active === i} className={'cj-photo-' + m.id}
              src={m.image} alt={active === i ? m.alt : ''} aria-hidden={active !== i} loading="lazy" />)}
            <span className="cj-folio" aria-hidden="true">{String(active + 1).padStart(2, '0')} <small>/ 05</small></span>
          </div>
          <nav className="cj-index" aria-label="Ir a un método de investigación">
            {consumerMethods.map((m, i) => <a key={m.id} href={'#metodo-' + m.id} aria-label={m.title} aria-current={i === active ? 'step' : undefined}
              onClick={event => {
                const chapter = document.getElementById('metodo-' + m.id)
                if (!chapter || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                chapter.focus({ preventScroll: true })
                const offset = parseFloat(getComputedStyle(chapter).scrollMarginTop) || 0
                const top = scrollY + chapter.getBoundingClientRect().top - offset
                if (matchMedia('(prefers-reduced-motion: reduce)').matches) scrollToPosition(top)
                else scrollToAnimated(top, .65)
              }}><small>{String(i + 1).padStart(2, '0')}</small>{m.title}</a>)}
          </nav>
        </div>
        <div className="cj-chapters">
          {consumerMethods.map((m, i) => <article id={'metodo-' + m.id} tabIndex={-1} key={m.id} data-current={active === i}>
            <div className="cj-mobile-photo"><img src={m.image} alt={m.alt} loading="lazy" /></div>
            <div className="cj-copy"><span className="cj-label">{String(i + 1).padStart(2, '0')} <i /> {m.tag}</span>
              <h3>{m.title}</h3><p>{m.short}</p>
              <dl><dt>Ideal para</dt><dd>{m.ideal}.</dd></dl>
            </div>
          </article>)}
        </div>
      </div>
      <Link className="cj-more" to="/servicios#estudios-consumidores">Ver cómo lo hacemos <ArrowUpRight size={24} /></Link>
    </div>
  </section>
}
