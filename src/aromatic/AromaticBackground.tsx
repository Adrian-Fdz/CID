import { useEffect, useRef, useState } from 'react'
import firstFrame from './seda-inicial.webp'
import SilkPlayback from './SilkPlayback'
import './aromatic.css'

export default function AromaticBackground() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [useScene, setUseScene] = useState(false)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const element = canvas.current
    if (!element) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    const sync = () => {
      const play = visible && !document.hidden && !reduced.matches
      if (play) setStarted(true)
      setPlaying(play)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    observer.observe(element.closest('.aroma-hero') ?? element)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  useEffect(() => {
    const element = canvas.current
    if (!element || !useScene) return
    let active = true
    let dispose: (() => void) | undefined
    void import('./scene').then(({ mountSilk }) => {
      if (active) dispose = mountSilk(element, setFallback)
    }).catch(() => { if (active) setFallback(true) })
    return () => { active = false; dispose?.() }
  }, [useScene])

  return <div className="aromatic-background" aria-hidden="true">
    <div className="aroma-stage" data-fallback={fallback && playing}>
      <canvas ref={canvas} />
      <img src={firstFrame} alt="" fetchPriority="high" draggable={false} />
      {started && !useScene && <SilkPlayback playing={playing} onUnavailable={() => setUseScene(true)} />}
    </div>
  </div>
}
