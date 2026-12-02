import { useEffect, useRef } from 'react'
import { mountSilk } from './scene'
import firstFrame from './seda-inicial.webp'
import './aromatic.css'

export default function AromaticBackground() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (canvas.current) return mountSilk(canvas.current)
  }, [])

  return <div className="aromatic-background" aria-hidden="true">
    <div className="aroma-stage">
      <canvas ref={canvas} />
      <img src={firstFrame} alt="" draggable={false} />
    </div>
  </div>
}
