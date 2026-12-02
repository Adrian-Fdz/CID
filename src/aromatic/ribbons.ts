import { Color, DoubleSide, LinearSRGBColorSpace, Mesh, PlaneGeometry, ShaderMaterial, type IUniform } from 'three'
import type { AromaticConfig } from './config'
import { ribbonFragment, ribbonVertex } from './shaders'

// Los shaders escriben el color tal cual, sin conversión de espacio de color, así que el hex se toma literal.
export const shaderColor = (hex: string) => new Color().setStyle(hex, LinearSRGBColorSpace)

export type FlowParams = { phase: number, base: number, amp: number, depth: number }

// Parámetros de cada cinta. Están escritos a mano para que el conjunto se entrelace como en la referencia;
// si hay más cintas que entradas, se reutilizan con un desfase.
const presets: (FlowParams & { width: number, twist: number })[] = [
  { phase: 0.0, base: 0.04, amp: 0.15, depth: 0.4, width: 0.3, twist: 4.6 },
  { phase: 2.1, base: -0.06, amp: 0.17, depth: -0.6, width: 0.36, twist: 3.6 },
  { phase: 4.0, base: 0.12, amp: 0.13, depth: 1.1, width: 0.22, twist: 5.6 },
  { phase: 1.2, base: -0.14, amp: 0.18, depth: -1.6, width: 0.38, twist: 3.0 },
  { phase: 5.3, base: 0.18, amp: 0.12, depth: 0.0, width: 0.2, twist: 6.2 },
  { phase: 3.3, base: -0.2, amp: 0.15, depth: -2.2, width: 0.3, twist: 4.0 },
]

export function flowParams(count: number): FlowParams[] {
  return Array.from({ length: count }, (_, i) => {
    const preset = presets[i % presets.length]
    const cycle = Math.floor(i / presets.length)
    return { phase: preset.phase + cycle * 0.9, base: preset.base + cycle * 0.04, amp: preset.amp, depth: preset.depth - cycle * 0.5 }
  })
}

export function createRibbons(config: AromaticConfig, count: number, shared: Record<string, IUniform>, mobile: boolean) {
  const geometry = new PlaneGeometry(1, 1, mobile ? 160 : 300, mobile ? 12 : 28)
  const flows = flowParams(count)
  const layers = mobile ? 1 : Math.max(1, Math.round(config.layersPerRibbon))
  const background = shaderColor(config.background)
  const meshes = flows.flatMap((flow, i) => {
    const preset = presets[i % presets.length]
    const palette = config.ribbons[i % config.ribbons.length]
    // Cada cinta principal lleva velos más finos y transparentes, ligeramente desfasados, que se entrelazan con ella.
    return Array.from({ length: layers }, (_, layer) => {
      const veil = layer / Math.max(1, layers)
      const material = new ShaderMaterial({
        vertexShader: ribbonVertex,
        fragmentShader: ribbonFragment,
        transparent: true,
        depthWrite: false,
        side: DoubleSide,
        uniforms: {
          ...shared,
          uPhase: { value: flow.phase + layer * 0.42 },
          uBase: { value: flow.base + layer * 0.035 },
          uAmp: { value: flow.amp * (1 + layer * 0.12) },
          uDepth: { value: flow.depth + layer * 0.35 },
          uWidth: { value: preset.width * (1 - veil * 0.4) },
          uTwist: { value: preset.twist * (1 + layer * 0.18) },
          uColorBase: { value: shaderColor(palette.base) },
          uColorTip: { value: shaderColor(palette.tip) },
          uSheen: { value: shaderColor(config.sheen) },
          uBackground: { value: background },
          uOpacity: { value: config.opacity * (1 - veil * 0.45) },
        },
      })
      const mesh = new Mesh(geometry, material)
      mesh.frustumCulled = false
      mesh.renderOrder = Math.round((flow.depth + layer * 0.35) * 10)
      return mesh
    })
  })
  return {
    meshes,
    flows,
    dispose() {
      geometry.dispose()
      meshes.forEach(mesh => (mesh.material as ShaderMaterial).dispose())
    },
  }
}
