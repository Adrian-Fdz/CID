import { images } from './assets'
import client01 from './assets/client-logos/client-01.png'
import colgateLogo from './assets/client-logos/colgate.png'
import givaudanLogo from './assets/client-logos/givaudan.png'
import iffLogo from './assets/client-logos/iff.png'
import jafraLogo from './assets/client-logos/jafra.png'
import lorealLogo from './assets/client-logos/loreal.png'
import pgLogo from './assets/client-logos/pg.png'
import client08 from './assets/client-logos/client-08.png'
import firmenichLogo from './assets/client-logos/firmenich.png'
import saborTealLogo from './assets/client-logos/sabor-2026-teal.png'
import client11 from './assets/client-logos/client-11.png'
import client12 from './assets/client-logos/client-12.png'
import saborRedLogo from './assets/client-logos/sabor-2026-red.png'

export const services = [
  {
    number: '01',
    title: 'Estudios con consumidores',
    short: 'Descubrimos cómo las personas perciben, recuerdan y prefieren productos, aromas y sabores.',
    detail: 'Entendemos cómo el consumidor final percibe, siente y recuerda un aroma, sabor o producto.',
    image: images.consumers,
    imageAlt: 'Personas evaluando muestras de producto en una conversación guiada',
    methods: ['Focus Groups', 'Estudios 1 a 1', 'Sniff Tests', 'Uso en casa'],
    uses: ['Validación de producto', 'Benchmark competitivo', 'Preferencia', 'Comprensión del consumidor'],
  },
  {
    number: '02',
    id: 'optimizacion',
    title: 'Optimización de perfumes y sabores',
    short: 'Encontramos el equilibrio entre percepción, desempeño sensorial y costo.',
    detail: 'Encontramos el punto óptimo entre percepción, desempeño sensorial y costo.',
    long: 'Cuando un perfume o sabor ya funciona, la pregunta es cuánto de él realmente importa. Evaluamos qué ingredientes y dosis aportan percepción al consumidor y cuáles solo suman costo, para llegar a una fórmula más eficiente sin perder lo que la gente valora.',
    outcome: 'Una fórmula equilibrada entre percepción, desempeño y costo.',
    image: images.perfume,
    imageAlt: 'Tiras olfativas e ingredientes junto a muestras de perfumería',
    methods: ['Reducción de costos', 'Dosificación óptima', 'Validación sensorial', 'Desarrollo conceptual'],
  },
  {
    number: '03',
    id: 'evaluacion-sensorial',
    title: 'Evaluación sensorial',
    short: 'Medimos atributos sensoriales con paneles, protocolos y análisis estadístico.',
    detail: 'Medimos y describimos objetivamente las propiedades sensoriales que determinan la experiencia del producto.',
    long: 'Medimos y describimos de forma objetiva las propiedades sensoriales que definen la experiencia de un producto, como aroma, sabor e intensidad. Con protocolos estandarizados y análisis estadístico, los resultados son comparables y repetibles.',
    outcome: 'Un perfil sensorial claro y datos confiables para decidir.',
    image: images.sensory,
    imageAlt: 'Participantes en una evaluación sensorial controlada',
    methods: ['QDA', 'Pruebas hedónicas', 'Umbral sensorial', 'TDS'],
  },
  {
    number: '04',
    id: 'paneles-expertos',
    title: 'Paneles de expertos',
    short: 'Formamos paneles capaces de reconocer diferencias sensoriales consistentes.',
    detail: 'Seleccionamos, entrenamos y coordinamos paneles capaces de detectar diferencias que un consumidor convencional no puede identificar consistentemente.',
    long: 'Seleccionamos, entrenamos y coordinamos paneles de personas con sensibilidad especial para detectar diferencias que un consumidor convencional no identifica de manera consistente. Pueden trabajar con CID o formarse dentro de tu empresa.',
    outcome: 'Un equipo capaz de evaluar con criterio consistente.',
    image: images.flavors,
    imageAlt: 'Muestras de sabores organizadas para una prueba comparativa',
    methods: ['Selección', 'Entrenamiento', 'Paneles de consumidores', 'Paneles internos'],
  },
  {
    number: '05',
    id: 'proyectos-a-medida',
    title: 'Proyectos a medida',
    short: 'Diseñamos el estudio y las herramientas alrededor de la pregunta.',
    detail: 'Cuando un reto no encaja en una metodología existente, diseñamos el estudio, protocolo y herramientas desde cero.',
    long: 'No todos los retos encajan en una metodología existente. Diseñamos el estudio, el protocolo y las herramientas desde cero, incluyendo equipos especiales y preparación de muestras, alrededor de la pregunta de tu negocio.',
    outcome: 'Un estudio hecho exactamente para tu pregunta.',
    image: images.samplePreparation,
    imageAlt: 'Preparación manual de muestras textiles para una evaluación de suavizante',
    methods: ['Equipos especiales', 'Preparación de muestras', 'Protocolos propios', 'Estudios integrales'],
  },
]

export const consumerMethods = [
  {
    id: 'sniff-tests',
    title: 'Sniff Tests',
    tag: 'ESPECIALIDAD CID',
    short: 'Cápsulas que se limpian entre muestras para apreciar el aroma al 100%.',
    detail: 'Un método muy especializado: cada participante evalúa el aroma dentro de una cápsula que se limpia entre muestra y muestra, para que no quede ningún otro olor. El resultado es una percepción pura, sin interferencias del ambiente ni de otras muestras.',
    ideal: 'Comparar aromas y medir agrado e intensidad sin interferencias',
    image: images.sniffTest,
    alt: 'Participante evaluando el aroma de una muestra en una cabina olfativa',
    featured: true,
  },
  {
    id: 'focus-groups',
    title: 'Focus Groups',
    tag: 'GRUPAL',
    short: 'Conversaciones guiadas para explorar emociones y preferencias.',
    detail: 'Un moderador guía la conversación con un grupo de consumidores. La dinámica grupal ayuda a descubrir cómo hablan del producto, qué emociones despierta y qué ideas surgen al compartirlo.',
    ideal: 'Explorar conceptos, lenguaje y primeras reacciones',
    image: images.focusGroup,
    alt: 'Grupo de personas evaluando muestras en una conversación guiada',
  },
  {
    id: 'estudios-1-a-1',
    title: 'Estudios 1 a 1',
    tag: 'INDIVIDUAL',
    short: 'Entrevistas en profundidad, sin la influencia del grupo.',
    detail: 'Entrevistas individuales y en profundidad. Sin la influencia del grupo, cada persona expresa con libertad cómo percibe y recuerda el producto.',
    ideal: 'Percepciones personales que el grupo podría sesgar',
    image: images.oneToOne,
    alt: 'Entrevista individual con una participante evaluando una muestra',
  },
  {
    id: 'visitas-a-casa',
    title: 'Visitas a casa',
    tag: 'EN CAMPO',
    short: 'Vamos a donde viven las personas para conversar en su entorno.',
    detail: 'Vamos a los hogares y lugares donde viven las personas para conversar con ellas en su entorno. Observamos el contexto real en que el producto se compra, se guarda y se usa.',
    ideal: 'Entender hábitos, contexto y entorno de uso',
    image: images.homeVisit,
    alt: 'Investigadora conversando con una persona en su hogar',
  },
  {
    id: 'uso-en-casa',
    title: 'Uso en casa',
    tag: 'EXPERIENCIA REAL',
    short: 'El producto se vive en el hogar, dentro de la rutina real.',
    detail: 'El participante lleva el producto a su hogar y lo usa en su rutina durante un periodo definido. Así capturamos la experiencia completa: cómo se siente al usarlo, cómo se recuerda y qué lo hace volver a elegirlo.',
    ideal: 'Validar desempeño y agrado en condiciones reales de uso',
    image: images.homeUse,
    alt: 'Persona lavando ropa en su hogar durante una prueba de uso',
  },
]

export const consumerUses = ['Validación de producto', 'Benchmark competitivo', 'Preferencia', 'Comprensión del consumidor']

export const flowExample = '¿Podemos reducir el costo de una fragancia sin que el consumidor lo note?'

export const flowSteps = [
  {
    number: '01',
    title: 'Definir',
    action: 'Aterrizamos contigo la decisión que hay detrás de la pregunta y qué tendría que ser cierto para tomarla.',
    result: 'El planteamiento del estudio: objetivo, público y criterio de éxito.',
    example: 'Definimos cuánta diferencia sensorial es aceptable y en qué consumidores importa.',
  },
  {
    number: '02',
    title: 'Investigar',
    action: 'Conocemos el producto, la categoría y a las personas que lo usan, y diseñamos el estudio a la medida.',
    result: 'Un diseño de estudio claro: método, muestra y protocolo.',
    example: 'Comparamos la fórmula actual contra la optimizada con consumidores reales.',
  },
  {
    number: '03',
    title: 'Evaluar',
    action: 'Llevamos las muestras a las personas con el método adecuado: sniff test, focus group, uso en casa o paneles.',
    result: 'Datos de percepción recogidos con protocolos controlados.',
    example: 'Un sniff test mide si las personas distinguen una fórmula de la otra.',
  },
  {
    number: '04',
    title: 'Analizar',
    action: 'Cruzamos lo que dicen las personas con lo que muestran los datos para separar lo que importa de lo que no.',
    result: 'Hallazgos claros: qué pesa en la preferencia y por qué.',
    example: 'Vemos que el cambio no altera la preferencia en el segmento principal.',
  },
  {
    number: '05',
    title: 'Recomendar',
    action: 'Traducimos los hallazgos en una recomendación concreta para tu siguiente decisión.',
    result: 'Una recomendación accionable, respaldada por datos.',
    example: 'Adoptar la fórmula optimizada con el ahorro de costo respaldado por la percepción del consumidor.',
  },
]

export type ClientLogo = { id: string, name: string, src: string, viewBox: string, tone?: 'badge-teal' | 'badge-red' }

export const clientRows: ClientLogo[][] = [
  [
    { id: '01', name: 'Logotipo de cliente CID', src: client01, viewBox: '179 199 1698 1637' },
    { id: 'colgate', name: 'Colgate', src: colgateLogo, viewBox: '20 726 1951 539' },
    { id: 'givaudan', name: 'Givaudan', src: givaudanLogo, viewBox: '22 775 1957 450' },
    { id: 'iff', name: 'IFF', src: iffLogo, viewBox: '203 203 1594 1594' },
    { id: 'jafra', name: 'Jafra', src: jafraLogo, viewBox: '197 732 1606 742' },
    { id: 'loreal', name: 'L’Oréal', src: lorealLogo, viewBox: '180 180 1653 1653' },
    { id: 'pg', name: 'P&G', src: pgLogo, viewBox: '261 280 1465 1461' },
  ],
  [
    { id: '08', name: 'Emblema de cliente CID', src: client08, viewBox: '177 355 1640 1213' },
    { id: 'firmenich', name: 'Firmenich', src: firmenichLogo, viewBox: '83 739 1821 519' },
    { id: 'sabor-teal', name: 'Sabor del Año 2026', src: saborTealLogo, viewBox: '270 166 1448 1666', tone: 'badge-teal' },
    { id: '11', name: 'Logotipo geométrico de cliente CID', src: client11, viewBox: '279 273 1424 1430' },
    { id: '12', name: 'Emblema de cliente CID con toro', src: client12, viewBox: '250 238 1552 1533' },
    { id: 'sabor-red', name: 'Sabor del Año 2026', src: saborRedLogo, viewBox: '202 88 1584 1826', tone: 'badge-red' },
  ],
]

