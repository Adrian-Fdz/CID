import { consumerMethods, services } from './homeContent'
import { images } from './assets'
import redLight from '../assets/visual/cid-prueba-luz-roja.webp'
import fragranceLab from '../assets/visual/cid-preparacion-fragancias.webp'
import sampleLab from '../assets/visual/cid-preparacion-muestra-manual.webp'

type Technique = { title: string; detail: string; ideal?: string; id?: string; image?: string; alt?: string }
type Study = {
  id: string; label: string; question: string; approach: string; decision: string
  photo: string; caption: string; techniques: Technique[]; deliverables: string[]
}

export const studies: Study[] = [
  {
    id: 'estudios-consumidores', label: 'Consumidores', question: '¿Cuál elegirían y por qué?',
    approach: 'Ponemos el producto en manos de quienes lo usan. Según la pregunta, comparamos muestras en cabina, escuchamos la conversación de un grupo u observamos qué pasa en casa.',
    decision: 'Saber qué versión prefieren, qué palabras usan para describirla y qué conviene ajustar antes de lanzarla.',
    deliverables: [
      'Síntesis de las preferencias y los motivos de elección del público estudiado.',
      'Atributos que las personas valoran y ajustes que conviene probar.',
    ],
    photo: images.sniffTest, caption: 'Evaluación de aroma en cabina',
    techniques: consumerMethods,
  },
  {
    id: 'optimizacion', label: 'Optimización', question: '¿Qué puedo cambiar en mi fórmula?',
    approach: 'Tomamos la fórmula actual como referencia y la comparamos con alternativas. Al variar un ingrediente o su dosis, observamos qué diferencias percibe la gente y cuáles afectan su preferencia.',
    decision: 'Elegir qué ingrediente o dosis ajustar para equilibrar costo, desempeño y aceptación.',
    deliverables: [
      'Comparativo de las fórmulas o dosis evaluadas frente a la referencia.',
      'Recomendación de ajuste según el cambio percibido y el objetivo de costo.',
    ],
    photo: images.perfume, caption: 'Comparación de materias primas',
    techniques: [
      { title: 'Reducción de costos', detail: 'Contrastamos la fórmula de referencia con una alternativa de menor costo. La comparación permite valorar el ahorro junto con cualquier cambio perceptible.' },
      { title: 'Dosificación óptima', detail: 'Probamos distintas concentraciones para identificar en qué punto un aumento de dosis cambia la intensidad o el agrado del producto.' },
      { title: 'Validación sensorial', detail: 'Comparamos la versión ajustada con la original para comprobar si conserva los atributos que motivan la elección.' },
      { title: 'Desarrollo conceptual', detail: 'Traducimos la experiencia buscada en criterios para comparar propuestas. Por ejemplo, podemos estudiar cuál de varias fragancias comunica mejor una idea de frescura.' },
    ],
  },
  {
    id: 'evaluacion-sensorial', label: 'Evaluación sensorial', question: '¿En qué se distinguen dos muestras?',
    approach: 'Definimos los atributos y las condiciones de prueba. Un panel evalúa las muestras con el mismo protocolo y analizamos las respuestas para distinguir diferencias consistentes.',
    decision: 'Entender dónde cambia el perfil del producto y decidir qué atributo reforzar, reducir o conservar.',
    deliverables: [
      'Perfil de las muestras con los atributos medidos en la prueba.',
      'Lectura de las diferencias relevantes y su implicación para el producto.',
    ],
    photo: redLight, caption: 'Evaluación de muestras bajo luz roja',
    techniques: [
      { title: 'Análisis descriptivo cuantitativo · QDA', detail: 'Un panel entrenado describe las muestras con un vocabulario común y califica la intensidad de cada atributo. Así puedes comparar sus perfiles punto por punto.' },
      { title: 'Pruebas hedónicas', detail: 'Los consumidores califican cuánto les agrada cada muestra. Sirven para contrastar la aceptación de distintas versiones del producto.' },
      { title: 'Umbral sensorial', detail: 'Presentamos distintas concentraciones para estimar a partir de qué nivel se detecta un estímulo, como una nota aromática o un sabor.' },
      { title: 'Dominancia temporal · TDS', detail: 'Durante la prueba, cada persona indica qué sensación domina en cada momento. Esto revela, por ejemplo, si el dulzor inicial da paso a una nota amarga al final.' },
    ],
  },
  {
    id: 'paneles-expertos', label: 'Paneles expertos', question: '¿Cómo logramos que el equipo evalúe con el mismo criterio?',
    approach: 'Definimos qué debe reconocer el panel, seleccionamos a sus integrantes y entrenamos la evaluación con referencias compartidas. El panel puede trabajar con CID o formarse dentro de tu empresa.',
    decision: 'Contar con un equipo capaz de describir las muestras con el mismo lenguaje y reconocer diferencias de manera consistente.',
    deliverables: [
      'Criterios de selección y referencias de entrenamiento para el panel.',
      'Protocolo de evaluación con descriptores y escalas compartidas.',
    ],
    photo: fragranceLab, caption: 'Preparación de referencias aromáticas',
    techniques: [
      { title: 'Selección', detail: 'Identificamos personas con sensibilidad para distinguir los estímulos relevantes de tu categoría.' },
      { title: 'Entrenamiento', detail: 'Usamos muestras de referencia para practicar el reconocimiento de atributos, acordar descriptores y alinear la forma de puntuar.' },
      { title: 'Paneles de consumidores', detail: 'Reunimos personas que utilizan la categoría cuando la pregunta exige conocer la percepción o el agrado del público objetivo.' },
      { title: 'Paneles internos', detail: 'Ayudamos a formar el panel dentro de tu organización y a establecer el protocolo que seguirá para comparar productos.' },
    ],
  },
  {
    id: 'proyectos-a-medida', label: 'A medida', question: '¿Cómo probamos algo que requiere condiciones especiales?',
    approach: 'Partimos de la situación de uso y de la decisión que necesitas tomar. Diseñamos el protocolo, la preparación de las muestras y, cuando hace falta, las herramientas para reproducir esa experiencia.',
    decision: 'Obtener evidencia sobre tu reto específico en condiciones relevantes para el producto.',
    deliverables: [
      'Diseño del estudio y protocolo de preparación de las muestras.',
      'Síntesis de los hallazgos y recomendación para la decisión acordada.',
    ],
    photo: sampleLab, caption: 'Preparación de muestras textiles',
    techniques: [
      { title: 'Equipos especiales', detail: 'Definimos qué dispositivo o montaje necesita la prueba para presentar el producto en condiciones comparables.' },
      { title: 'Preparación de muestras', detail: 'Acordamos cómo dosificar, aplicar y presentar cada versión. En un estudio de suavizante, esto incluye preparar las telas antes de evaluarlas.' },
      { title: 'Protocolos propios', detail: 'Establecemos qué se observará, en qué orden y bajo qué condiciones para que la prueba responda a la pregunta de negocio.' },
      { title: 'Estudios integrales', detail: 'Combinamos los métodos que requiere el reto para relacionar lo que mide el panel con lo que experimentan los consumidores.' },
    ],
  },
]

export const catalog = studies.map((study, index) => ({ ...study, title: services[index].title }))
