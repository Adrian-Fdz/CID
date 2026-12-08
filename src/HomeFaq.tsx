import { Plus } from 'lucide-react'
import './homeFaq.css'

const questions = [
  {
    question: '¿Qué productos puede evaluar CID?',
    answer: 'Evaluamos perfumes, sabores y productos de cuidado personal y del hogar. Medimos cómo se perciben sus atributos y qué influye en la preferencia del consumidor.',
  },
  {
    question: '¿En qué momento conviene hacer un estudio?',
    answer: 'Cuando necesitas elegir entre prototipos, comparar tu producto con la competencia o comprobar si un cambio de fórmula afecta la experiencia. La decisión que tienes por delante define qué debemos medir.',
  },
  {
    question: '¿Qué diferencia hay entre un panel sensorial y un estudio con consumidores?',
    answer: 'Un panel entrenado identifica y mide atributos como el aroma, el sabor o la intensidad. Un estudio con consumidores ayuda a saber qué les gusta, qué prefieren y cómo viven el producto en su rutina.',
  },
  {
    question: '¿Las pruebas se hacen en laboratorio o en casa?',
    answer: 'Depende de lo que quieras saber. En laboratorio podemos controlar las condiciones y comparar muestras. En las pruebas de uso en casa observamos cómo se vive el producto en una rutina real.',
  },
  {
    question: '¿Qué necesito para solicitar un estudio?',
    answer: 'Cuéntanos qué producto quieres evaluar y qué decisión necesitas tomar. Si ya tienes muestras, un público definido o una fecha en mente, puedes incluir esos datos. CID te ayuda a elegir el método.',
  },
]

export default function HomeFaq() {
  return <section className="home-faq" id="preguntas-frecuentes" aria-labelledby="home-faq-title">
    <div className="container home-faq-layout">
      <h2 id="home-faq-title">Preguntas <em>frecuentes.</em></h2>
      <div className="home-faq-list">
        {questions.map(({ question, answer }) => <details key={question}>
          <summary><span>{question}</span><Plus size={20} strokeWidth={1.5} aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>)}
      </div>
    </div>
  </section>
}
