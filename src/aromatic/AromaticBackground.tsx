import { useEffect, useRef, useState } from 'react'
import BotanicalLayer from './BotanicalLayer'
import StaticFallback from './StaticFallback'
import { resolveConfig, type AromaticConfig } from './config'
import type { AromaticScene } from './scene'
import './aromatic.css'

type Props = Partial<AromaticConfig> & { className?: string }

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Fondo animado de difusión aromática: telas de seda/organza en WebGL, partículas doradas
 * y elementos botánicos. Se coloca detrás del contenido de su contenedor.
 * Todo el acceso al navegador ocurre dentro de efectos, así que es seguro con SSR.
 */
export default function AromaticBackground({ className = '', ...overrides }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<((x: number, y: number) => void) | null>(null)
  const [mode, setMode] = useState<'pending' | 'webgl' | 'fallback'>('pending')
  const configKey = JSON.stringify(overrides)

  useEffect(() => {
    const container = root.current
    const element = canvas.current
    if (!container || !element) return
    if (!supportsWebGL()) { setMode('fallback'); return }

    const config = resolveConfig(JSON.parse(configKey) as Partial<AromaticConfig>)
    const mobile = window.matchMedia('(max-width: 800px), (pointer: coarse)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let scene: AromaticScene | null = null
    let visible = false
    let cancelled = false
    const cleanups: (() => void)[] = []

    const sync = () => {
      if (!scene) return
      if (reducedMotion.matches) { scene.stop(); scene.renderStill(); return }
      if (visible && !document.hidden) scene.start()
      else scene.stop()
    }

    import('./scene').then(({ createAromaticScene }) => {
      if (cancelled) return
      try {
        scene = createAromaticScene(element, config, { mobile, onContextLost: () => setMode('fallback') })
      } catch {
        setMode('fallback')
        return
      }
      sceneRef.current = (x, y) => scene?.setPointer(x, y)
      setMode('webgl')

      const resize = () => scene?.resize(container.clientWidth, container.clientHeight)
      const resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(container)
      resize()
      cleanups.push(() => resizeObserver.disconnect())

      const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() }, { threshold: 0 })
      visibility.observe(container)
      cleanups.push(() => visibility.disconnect())

      document.addEventListener('visibilitychange', sync)
      reducedMotion.addEventListener('change', sync)
      cleanups.push(() => { document.removeEventListener('visibilitychange', sync); reducedMotion.removeEventListener('change', sync) })
      sync()
    }).catch(() => { if (!cancelled) setMode('fallback') })

    return () => {
      cancelled = true
      sceneRef.current = null
      cleanups.forEach(cleanup => cleanup())
      scene?.dispose()
    }
  }, [configKey])

  // Parallax: el WebGL mueve la cámara; las capas SVG leen --mx y --my.
  useEffect(() => {
    const container = root.current
    const host = container?.parentElement
    if (!container || !host) return
    const config = resolveConfig(JSON.parse(configKey) as Partial<AromaticConfig>)
    if (!config.parallax || window.matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    let frame = 0
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    const step = () => {
      current.x += (target.x - current.x) * 0.06
      current.y += (target.y - current.y) * 0.06
      container.style.setProperty('--mx', current.x.toFixed(4))
      container.style.setProperty('--my', current.y.toFixed(4))
      frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.0005 ? requestAnimationFrame(step) : 0
    }
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = host.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2
      target.x = x * config.parallax
      target.y = y * config.parallax
      sceneRef.current?.(x, -y)
      if (!frame) frame = requestAnimationFrame(step)
    }
    const leave = () => { target.x = 0; target.y = 0; sceneRef.current?.(0, 0); if (!frame) frame = requestAnimationFrame(step) }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => { host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); cancelAnimationFrame(frame) }
  }, [configKey])

  const config = resolveConfig(overrides)

  return <div ref={root} className={`aromatic-background is-${mode} ${className}`} aria-hidden="true">
    <div className="aroma-ambient" />
    {config.showBotanicals && <BotanicalLayer planes={['back']} />}
    {mode === 'fallback' && <StaticFallback />}
    <canvas ref={canvas} className="aroma-canvas" />
    {config.showBotanicals && <BotanicalLayer planes={['mid', 'front']} />}
  </div>
}
