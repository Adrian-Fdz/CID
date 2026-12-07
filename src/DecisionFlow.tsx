import { useEffect, useRef } from 'react'
import { ArrowUpRight, ChartNoAxesColumnIncreasing, ClipboardCheck, FlaskConical, Search, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { flowSteps } from './homeContent'
import './decisionFlow.css'

const stepSummary = {
  '01': { icon: Target, text: 'Acordamos qué decisión necesitas tomar.' },
  '02': { icon: Search, text: 'Diseñamos el estudio alrededor de tu pregunta.' },
  '03': { icon: FlaskConical, text: 'Probamos el producto con consumidores o paneles.' },
  '04': { icon: ChartNoAxesColumnIncreasing, text: 'Identificamos qué influye en la preferencia.' },
  '05': { icon: ClipboardCheck, text: 'Te damos un siguiente paso respaldado por datos.' },
} as const

export default function DecisionFlow() {
  const steps = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const list = steps.current
    if (!list || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('df-in-view')
        observer.unobserve(entry.target)
      }
    }, { threshold: .45 })
    observer.observe(list)
    Array.from(list.children).forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return <section className="df" id="decision-clara" aria-labelledby="df-title">
    <div className="container">
      <h2 id="df-title">De tu pregunta a una <em>decisión clara.</em></h2>
      <ol className="df-steps" ref={steps} role="list">
        {flowSteps.map(step => {
          const { icon: Icon, text } = stepSummary[step.number as keyof typeof stepSummary]
          return <li className="df-step" key={step.number} data-step={step.number}>
            <div className="df-illustration" aria-hidden="true">
              <div className="df-mark"><Icon className="df-icon" size={27} strokeWidth={1.55} /></div>
              <span className="df-pulse" />
              <span className="df-step-number">{step.number}</span>
            </div>
            <div><h3>{step.title}</h3><p>{text}</p></div>
          </li>
        })}
      </ol>
      <Link className="df-link" to="/nosotros#contacto">Cuéntanos tu pregunta <ArrowUpRight size={18} aria-hidden="true" /></Link>
    </div>
  </section>
}
