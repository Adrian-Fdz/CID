import { PerspectiveCamera, Scene, Vector2, WebGLRenderer, type IUniform } from 'three'
import type { AromaticConfig } from './config'
import { createParticles } from './particles'
import { createRibbons } from './ribbons'

// Escena WebGL del fondo aromático. Este módulo se carga de forma diferida para que three.js
// solo se descargue en la página que lo usa.

export type AromaticScene = {
  start: () => void
  stop: () => void
  renderStill: () => void
  resize: (width: number, height: number) => void
  setPointer: (x: number, y: number) => void
  dispose: () => void
}

const CAMERA_DISTANCE = 10
const FOV = 35

export function createAromaticScene(canvas: HTMLCanvasElement, config: AromaticConfig, options: { mobile: boolean, onContextLost: () => void }): AromaticScene {
  const { mobile } = options
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !mobile, powerPreference: 'low-power' })
  renderer.setClearColor(0x000000, 0)
  const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? config.maxPixelRatio.mobile : config.maxPixelRatio.desktop)
  renderer.setPixelRatio(pixelRatio)

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 60)
  camera.position.set(0, 0, CAMERA_DISTANCE)

  const shared: Record<string, IUniform> = {
    uTime: { value: 0 },
    uView: { value: new Vector2(1, 1) },
    uIntensity: { value: config.intensity },
    uResolution: { value: new Vector2(1, 1) },
    uRightFocus: { value: mobile ? 0.25 : config.rightFocus },
    uPixelRatio: { value: pixelRatio },
  }

  const ribbonCount = Math.max(1, mobile ? Math.ceil(config.ribbonCount / 2) : config.ribbonCount)
  const ribbons = createRibbons(config, ribbonCount, shared, mobile)
  ribbons.meshes.forEach(mesh => scene.add(mesh))
  const particles = createParticles(config, ribbons.flows, shared, mobile)
  scene.add(particles.points)

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
  let frame = 0
  let last = 0
  let skip = false
  // Arranca a mitad del ciclo para que el primer cuadro ya tenga las cintas entrelazadas.
  let elapsed = 40

  const draw = () => {
    pointer.x += (pointer.tx - pointer.x) * 0.04
    pointer.y += (pointer.ty - pointer.y) * 0.04
    camera.position.x = pointer.x * 0.45 * config.parallax
    camera.position.y = pointer.y * 0.28 * config.parallax
    camera.lookAt(0, 0, 0)
    shared.uTime.value = elapsed
    renderer.render(scene, camera)
  }

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick)
    const delta = last ? Math.min((now - last) / 1000, 0.05) : 0
    last = now
    elapsed += delta * config.speed
    // En móvil se dibuja a 30 cuadros por segundo para ahorrar batería.
    if (mobile && (skip = !skip)) return
    draw()
  }

  const lost = (event: Event) => { event.preventDefault(); cancelAnimationFrame(frame); frame = 0; options.onContextLost() }
  canvas.addEventListener('webglcontextlost', lost)

  return {
    start() { if (!frame) { last = 0; frame = requestAnimationFrame(tick) } },
    stop() { cancelAnimationFrame(frame); frame = 0 },
    renderStill() { pointer.x = pointer.tx; pointer.y = pointer.ty; draw() },
    resize(width, height) {
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const visibleHeight = 2 * CAMERA_DISTANCE * Math.tan((FOV * Math.PI) / 360)
      shared.uView.value.set(visibleHeight * camera.aspect, visibleHeight)
      renderer.getDrawingBufferSize(shared.uResolution.value)
      if (!frame) draw()
    },
    setPointer(x, y) { pointer.tx = x; pointer.ty = y },
    dispose() {
      cancelAnimationFrame(frame)
      canvas.removeEventListener('webglcontextlost', lost)
      ribbons.dispose()
      particles.dispose()
      renderer.dispose()
    },
  }
}
