import { useEffect, useRef, useState } from 'react'
import firstFrame from './seda-inicial.webp'
import SilkPlayback from './SilkPlayback'
import './aromatic.css'

export default function AromaticBackground() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const poster = useRef<HTMLImageElement>(null)
  const [fallback, setFallback] = useState(false)
  useEffect(() => {
    const element = canvas.current
    const image = poster.current
    if (!element || !image) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let active = true
    let starting = false
    let frame = 0
    let dispose: (() => void) | undefined
    const start = () => {
      if (reduced.matches || starting) return
      starting = true
      // Download the renderer in parallel, then let the decoded poster paint before starting WebGL.
      void Promise.all([import('./scene'), image.decode().catch(() => {})])
        .then(([{ mountSilk }]) => {
          if (!active) return
          frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => {
              dispose = mountSilk(element, setFallback)
            })
          })
        })
        .catch(() => { if (active && !reduced.matches) setFallback(true) })
    }
    reduced.addEventListener('change', start)
    start()
    return () => {
      active = false
      cancelAnimationFrame(frame)
      reduced.removeEventListener('change', start)
      dispose?.()
    }
  }, [])

  return <div className="aromatic-background" aria-hidden="true">
    <div className="aroma-stage" data-fallback={fallback}>
      <canvas ref={canvas} />
      <img ref={poster} src={firstFrame} alt="" fetchPriority="high" draggable={false} />
      {fallback && <SilkPlayback />}
    </div>
  </div>
}
