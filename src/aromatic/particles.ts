import { BufferAttribute, BufferGeometry, Points, ShaderMaterial, type IUniform } from 'three'
import type { AromaticConfig } from './config'
import { shaderColor, type FlowParams } from './ribbons'
import { particleFragment, particleVertex } from './shaders'

const MAX_FLOWS = 8

export function createParticles(config: AromaticConfig, flows: FlowParams[], shared: Record<string, IUniform>, mobile: boolean) {
  const count = Math.round((mobile ? 90 : 320) * Math.max(0, config.particleDensity))
  const seeds = new Float32Array(count * 4)
  for (let i = 0; i < count; i++) {
    seeds[i * 4] = Math.random()
    seeds[i * 4 + 1] = Math.random()
    seeds[i * 4 + 2] = Math.random()
    seeds[i * 4 + 3] = Math.random() ** 2
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('aSeed', new BufferAttribute(seeds, 4))
  // `position` es obligatorio para three aunque el shader calcule la posición.
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3))

  const used = flows.slice(0, MAX_FLOWS)
  const pad = (values: number[]) => [...values, ...Array(MAX_FLOWS - values.length).fill(0)]
  const material = new ShaderMaterial({
    vertexShader: particleVertex,
    fragmentShader: particleFragment,
    transparent: true,
    depthWrite: false,
    uniforms: {
      ...shared,
      uPhases: { value: pad(used.map(flow => flow.phase)) },
      uBases: { value: pad(used.map(flow => flow.base)) },
      uAmps: { value: pad(used.map(flow => flow.amp)) },
      uDepths: { value: pad(used.map(flow => flow.depth)) },
      uFlowCount: { value: used.length },
      uColor: { value: shaderColor(config.particles) },
    },
  })
  const points = new Points(geometry, material)
  points.frustumCulled = false
  points.renderOrder = 100
  return {
    points,
    dispose() {
      geometry.dispose()
      material.dispose()
    },
  }
}
