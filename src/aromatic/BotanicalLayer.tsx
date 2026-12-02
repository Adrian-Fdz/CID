import type { CSSProperties } from 'react'
import sprig from '../assets/botanicals/azahar-rama.webp'
import macro from '../assets/botanicals/azahar-macro.webp'

// Elementos botánicos fotorrealistas (WebP con transparencia) repartidos en tres planos:
// fondo difuso, plano medio nítido y primer plano desenfocado. La profundidad controla
// el parallax, el desenfoque y la amplitud de la flotación.

type Piece = {
  src: 'sprig' | 'macro'
  x: number
  y: number
  width: number
  depth: number
  rotate: number
  blur?: number
  opacity?: number
  flip?: boolean
  delay: number
  plane: 'back' | 'mid' | 'front'
  mobile?: boolean
}

const pieces: Piece[] = [
  // Fondo difuso
  { src: 'sprig', x: 74, y: 12, width: 260, depth: 0.2, rotate: 160, blur: 9, opacity: 0.32, delay: 2, plane: 'back' },
  { src: 'sprig', x: 58, y: 96, width: 220, depth: 0.25, rotate: -120, blur: 7, opacity: 0.28, flip: true, delay: 5, plane: 'back' },
  // Plano medio, nítido, acompañando las ondas
  { src: 'sprig', x: 89, y: 33, width: 210, depth: 0.7, rotate: 12, delay: 0, plane: 'mid', mobile: true },
  { src: 'sprig', x: 48, y: 80, width: 150, depth: 0.85, rotate: -48, flip: true, delay: 3, plane: 'mid' },
  // Primer plano, grande y desenfocado
  { src: 'macro', x: 86, y: 96, width: 430, depth: 1.8, rotate: -8, blur: 7, delay: 1.2, plane: 'front', mobile: true },
  { src: 'sprig', x: 101, y: 64, width: 300, depth: 1.5, rotate: 115, blur: 4.5, delay: 4.4, plane: 'front' },
]

const sources = { sprig, macro }

export default function BotanicalLayer({ planes }: { planes: Piece['plane'][] }) {
  return <div className="aroma-layer aroma-botanicals" aria-hidden="true">
    {pieces.filter(piece => planes.includes(piece.plane)).map((piece, i) => <span
      key={i}
      className={`aroma-piece aroma-${piece.src} is-${piece.plane} ${piece.mobile ? 'is-mobile' : ''}`}
      style={{
        left: `${piece.x}%`,
        top: `${piece.y}%`,
        width: piece.width,
        opacity: piece.opacity,
        '--depth': piece.depth,
        '--rotate': `${piece.rotate}deg`,
        '--delay': `${-piece.delay}s`,
        filter: piece.blur ? `blur(${piece.blur}px)` : undefined,
      } as CSSProperties}
    >
      <span className="aroma-float">
        <img src={sources[piece.src]} alt="" draggable={false} decoding="async" style={piece.flip ? { scale: '-1 1' } : undefined} />
      </span>
    </span>)}
  </div>
}
