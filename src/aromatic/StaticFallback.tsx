// Composición estática para navegadores sin WebGL: cintas dibujadas en SVG con degradados y transparencias.

const ribbons = [
  { d: 'M-60 520 C 180 470, 300 330, 520 300 S 860 220, 1060 60 L 1060 110 C 880 260, 720 330, 520 360 S 200 520, -60 580 Z', from: '#7fa892', to: '#b9cfbf', opacity: 0.32 },
  { d: 'M-40 600 C 220 560, 360 420, 560 380 S 880 280, 1080 150 L 1080 190 C 900 320, 760 420, 560 440 S 240 610, -40 650 Z', from: '#e3cf9f', to: '#f3e7c9', opacity: 0.5 },
  { d: 'M40 640 C 260 600, 420 470, 600 420 S 900 330, 1090 240 L 1090 262 C 900 360, 780 470, 600 480 S 300 650, 40 670 Z', from: '#5f9480', to: '#a6c4b2', opacity: 0.26 },
]

export default function StaticFallback() {
  return <svg className="aroma-fallback" viewBox="0 0 1000 700" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs>
      {ribbons.map((ribbon, i) => <linearGradient key={i} id={`aroma-fallback-${i}`} x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stopColor={ribbon.from} stopOpacity="0" />
        <stop offset="0.35" stopColor={ribbon.from} />
        <stop offset="1" stopColor={ribbon.to} />
      </linearGradient>)}
    </defs>
    {ribbons.map((ribbon, i) => <path key={i} d={ribbon.d} fill={`url(#aroma-fallback-${i})`} opacity={ribbon.opacity} />)}
  </svg>
}
