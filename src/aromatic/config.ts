// Configuración del fondo aromático. Todo lo ajustable vive aquí para no tocar la lógica de animación.

export type RibbonPalette = { base: string, tip: string }

export type AromaticConfig = {
  /** Colores de cada cinta: `base` al inicio y `tip` al final del recorrido. Se usan en ciclo. */
  ribbons: RibbonPalette[]
  /** Color del brillo de seda sobre las cintas. */
  sheen: string
  /** Color de las partículas. */
  particles: string
  /** Color del fondo: las capas lejanas se funden hacia él para dar profundidad. */
  background: string
  /** Multiplicador de velocidad general (1 = lento y natural). */
  speed: number
  /** Opacidad general de las cintas (0 a 1). */
  opacity: number
  /** Amplitud de las ondulaciones y torsiones (0.5 a 1.5 recomendado). */
  intensity: number
  /** Densidad de partículas (0 a 2). 1 = unas 320 en escritorio y 90 en móvil. */
  particleDensity: number
  /** Número de cintas en escritorio. En móvil se usa la mitad. */
  ribbonCount: number
  /** Velos de seda por cinta: capas finas que acompañan a cada cinta principal (solo escritorio). */
  layersPerRibbon: number
  /** Cuánto se concentra el efecto a la derecha (0 = parejo, 1 = casi nada a la izquierda). */
  rightFocus: number
  /** Intensidad del parallax con el cursor (0 lo apaga). */
  parallax: number
  /** Límite de resolución de renderizado en escritorio y en móvil. */
  maxPixelRatio: { desktop: number, mobile: number }
  showBotanicals: boolean
}

export const defaultAromaticConfig: AromaticConfig = {
  ribbons: [
    { base: '#5f8f78', tip: '#a3c3b0' },
    { base: '#d4b97f', tip: '#efe2c2' },
    { base: '#3f7d68', tip: '#8fb7a2' },
    { base: '#e3cf9f', tip: '#c9a865' },
    { base: '#86ad97', tip: '#ddd0a6' },
    { base: '#c7a96c', tip: '#f2e8d0' },
  ],
  sheen: '#fffaf0',
  particles: '#c9a14f',
  background: '#f9f6ef',
  speed: 1,
  opacity: 1,
  intensity: 1,
  particleDensity: 1,
  ribbonCount: 6,
  layersPerRibbon: 2,
  rightFocus: 0.78,
  parallax: 1,
  maxPixelRatio: { desktop: 1.5, mobile: 1 },
  showBotanicals: true,
}

export function resolveConfig(overrides: Partial<AromaticConfig> = {}): AromaticConfig {
  return {
    ...defaultAromaticConfig,
    ...overrides,
    maxPixelRatio: { ...defaultAromaticConfig.maxPixelRatio, ...overrides.maxPixelRatio },
  }
}
