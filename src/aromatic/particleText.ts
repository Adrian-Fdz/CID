import './particleText.css'

const margin = 88
type Point = { x: number; y: number }
type Bounds = { left: number; top: number; right: number; bottom: number }
type Droplet = {
  home: number; x: number; y: number; dx: number; dy: number
  vx: number; vy: number; targetX: number; targetY: number
  variation: number; phase: number
}

function measureFont(style: CSSStyleDeclaration) {
  // A zero-height inline box sits on the same baseline as the adjacent text.
  const probe = document.createElement('span')
  const marker = document.createElement('span')
  const text = document.createTextNode('ÁgMMMM')
  probe.style.cssText = 'position:fixed;top:0;left:0;visibility:hidden;white-space:nowrap'
  probe.style.fontFamily = style.fontFamily
  probe.style.fontWeight = style.fontWeight
  probe.style.fontStyle = style.fontStyle
  probe.style.fontSize = style.fontSize
  marker.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
  probe.append(text, marker)
  document.body.append(probe)
  const range = new Range()
  range.selectNode(text)
  const baseWidth = range.getBoundingClientRect().width
  // Canvas font shorthand omits the site's CSS x-height adjustment.
  probe.style.fontSizeAdjust = style.fontSizeAdjust
  const adjusted = range.getBoundingClientRect()
  const size = parseFloat(style.fontSize) * adjusted.width / baseWidth
  const baseline = marker.getBoundingClientRect().top - adjusted.top
  probe.remove()
  return { size, baseline }
}

function rasterize(ctx: CanvasRenderingContext2D, element: HTMLElement, origin: Point) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
  const range = new Range()
  while (walker.nextNode()) {
    const node = walker.currentNode as Text
    const style = getComputedStyle(node.parentElement!)
    const { size, baseline } = measureFont(style)
    ctx.font = [style.fontStyle, style.fontWeight, size + 'px', style.fontFamily].join(' ')
    ctx.fontKerning = style.fontKerning as CanvasFontKerning
    ctx.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing
    ctx.fillStyle = style.color
    let line = ''
    let left = 0, top = 0, right = 0
    const paint = () => {
      if (!line) return
      ctx.save()
      ctx.translate(left - origin.x, top - origin.y + baseline)
      const width = ctx.measureText(line).width
      if (width > 0) ctx.scale((right - left) / width, 1)
      ctx.fillText(line, 0, 0)
      ctx.restore()
    }
    for (let index = 0; index < node.length; index++) {
      range.setStart(node, index)
      range.setEnd(node, index + 1)
      const rect = range.getBoundingClientRect()
      if (rect.width <= 0) continue
      if (line && Math.abs(rect.top - top) > 1) {
        paint()
        line = ''
      }
      if (!line) { left = rect.left; top = rect.top }
      line += node.data[index]
      right = rect.right
    }
    paint()
  }
}

// Stable per-sample variation prevents flicker when the same stroke is touched twice.
function grain(index: number) {
  const hash = Math.imul(index ^ (index >>> 7), 0x45d9f3b)
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296
}

export function mountParticleText(copy: HTMLElement, allowReplay = false) {
  const text = copy.querySelector<HTMLElement>('.aroma-text-content')
  const heading = text?.querySelector('h1')
  const subtitle = text?.querySelector('p')
  const replay = allowReplay ? copy.querySelector('[data-particle-replay]') : null
  if (!text || !heading) return
  const canvas = document.createElement('canvas')
  canvas.className = 'aroma-text-particles'
  canvas.setAttribute('aria-hidden', 'true')
  const surface = canvas.getContext('2d')
  if (!surface) return
  const ctx = surface
  copy.append(canvas)

  let scale = 1, width = 0, height = 0
  let ink: ImageData, output: ImageData
  let pointer: (Point & { radius: number }) | undefined
  let sweep: { started: number; left: number; top: number; width: number; height: number } | undefined
  let previous: Bounds | undefined
  let frame = 0, lastTime = 0, disposed = false
  const moving = new Map<number, Droplet>()

  function prepare(force = false) {
    if (disposed) return
    const rect = text!.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const parent = copy.getBoundingClientRect()
    const ratio = Math.min(2, Math.max(1.5, devicePixelRatio))
    const origin = { x: rect.left - margin, y: rect.top - margin }
    const offsetX = (origin.x - parent.left) + 'px'
    const offsetY = (origin.y - parent.top) + 'px'
    const pixelWidth = Math.ceil((rect.width + margin * 2) * ratio)
    const pixelHeight = Math.ceil((rect.height + margin * 2) * ratio)
    if (!force && ink && ratio === scale && width === pixelWidth && height === pixelHeight
      && canvas.style.left === offsetX && canvas.style.top === offsetY) return
    cancelAnimationFrame(frame)
    frame = lastTime = 0
    moving.clear()
    pointer = previous = undefined
    sweep = undefined
    scale = ratio
    width = canvas.width = pixelWidth
    height = canvas.height = pixelHeight
    Object.assign(canvas.style, {
      left: offsetX, top: offsetY,
      width: width / scale + 'px', height: height / scale + 'px',
    })
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    rasterize(ctx, text!, origin)
    ink = ctx.getImageData(0, 0, width, height)
    output = new ImageData(new Uint8ClampedArray(ink.data), width, height)
    // Use the same pixel path for the initial frame and the reconstructed frame.
    ctx.putImageData(ink, 0, 0)
    copy.classList.add('has-particle-type')
  }

  function excite(time: number) {
    if (!pointer) return
    const { x, y, radius } = pointer
    const left = Math.max(0, Math.floor(x - radius * scale * 1.3))
    const right = Math.min(width, Math.ceil(x + radius * scale * 1.3))
    const top = Math.max(0, Math.floor(y - radius * scale))
    const bottom = Math.min(height, Math.ceil(y + radius * scale))
    for (let row = top; row < bottom; row++) {
      const ny = (row - y) / (scale * radius)
      for (let col = left; col < right; col++) {
        const home = row * width + col
        if (!ink.data[home * 4 + 3]) continue
        const nx = (col - x) / (scale * radius)
        const phase = col / scale * .043 + row / scale * .061
        const bend = Math.sin(phase * 1.9 + time * .0012)
        const distance = Math.hypot(nx + ny * .28, ny * 1.28 + .14 * bend)
        const variation = grain(home)
        const strength = Math.min(1, (1.09 - distance - variation * .23 + bend * .085) * 1.5)
        if (strength <= 0) continue
        let drop = moving.get(home)
        if (!drop) {
          drop = { home, x: col, y: row, dx: 0, dy: 0, vx: 0, vy: 0, targetX: 0, targetY: 0,
            variation, phase: grain(home + 739) * Math.PI * 2 }
          moving.set(home, drop)
        }
        // Nearby droplets share a current, with independent flight lengths and crosswind.
        const flow = phase + time * .00145
        const flight = strength * radius * (.30 + 1.38 * variation)
        const cross = Math.sin(drop.phase + .7 * Math.sin(flow))
        drop.targetX = flight * (.83 + nx * .28 + .18 * Math.cos(flow) + .22 * cross)
        drop.targetY = flight * (-.70 + ny * .27 + .26 * Math.sin(flow) + .38 * cross)
      }
    }
  }

  function deposit(index: number, home: number, weight: number) {
    if (weight <= 0) return
    const pixels = output.data
    const retained = pixels[index + 3] * (1 - weight)
    const alpha = weight * 255 + retained
    for (let channel = 0; channel < 3; channel++) {
      pixels[index + channel] = (ink.data[home + channel] * weight * 255 + pixels[index + channel] * retained) / alpha
    }
    pixels[index + 3] = alpha
  }

  function render(time: number) {
    frame = 0
    if (sweep) {
      const progress = Math.min(1, (time - sweep.started) / 620)
      const { left, top, width, height } = sweep
      pointer = {
        x: (left + width * progress) * scale,
        y: (top + height * (.57 + .2 * Math.sin(Math.PI * progress * 3))) * scale,
        radius: Math.min(62, height * .35),
      }
      if (progress === 1) {
        sweep = undefined
        pointer = undefined
      }
    }
    const dt = Math.min(.032, (time - lastTime) / 1000 || .016)
    lastTime = time
    for (const d of moving.values()) d.targetX = d.targetY = 0
    excite(time)
    const bounds: Bounds = { left: width, top: height, right: 0, bottom: 0 }
    const drag = Math.exp(-12 * dt)
    for (const d of moving.values()) {
      d.vx = (d.vx + (d.targetX - d.dx) * 66 * dt) * drag
      d.vy = (d.vy + (d.targetY - d.dy) * 66 * dt) * drag
      d.dx += d.vx * dt
      d.dy += d.vy * dt
      if (!d.targetX && !d.targetY && Math.abs(d.dx) + Math.abs(d.dy) < .045 && Math.abs(d.vx) + Math.abs(d.vy) < .7) {
        moving.delete(d.home)
        continue
      }
      const x = d.x + d.dx * scale, y = d.y + d.dy * scale
      bounds.left = Math.min(bounds.left, d.x, Math.floor(x))
      bounds.top = Math.min(bounds.top, d.y, Math.floor(y))
      bounds.right = Math.max(bounds.right, d.x + 1, Math.floor(x) + 2)
      bounds.bottom = Math.max(bounds.bottom, d.y + 1, Math.floor(y) + 2)
    }
    // Rebuild just the previous and current flight area. Parked samples outside it never change.
    const left = Math.max(0, Math.min(bounds.left, previous?.left ?? width))
    const top = Math.max(0, Math.min(bounds.top, previous?.top ?? height))
    const right = Math.min(width, Math.max(bounds.right, previous?.right ?? 0))
    const bottom = Math.min(height, Math.max(bounds.bottom, previous?.bottom ?? 0))
    previous = moving.size ? bounds : undefined
    if (right > left && bottom > top) {
      for (let row = top; row < bottom; row++) {
        const start = (row * width + left) * 4
        output.data.set(ink.data.subarray(start, (row * width + right) * 4), start)
      }
      // Vacate every moving sample before depositing any. Each bit of ink is drawn exactly once.
      for (const d of moving.values()) output.data[d.home * 4 + 3] = 0
      for (const d of moving.values()) {
        const x = d.x + d.dx * scale, y = d.y + d.dy * scale
        const col = Math.floor(x), row = Math.floor(y)
        if (col < 0 || col + 1 >= width || row < 0 || row + 1 >= height) continue
        const u = x - col, v = y - row
        const home = d.home * 4
        const travel = Math.min(1, Math.hypot(d.dx, d.dy) / 38)
        const alpha = ink.data[home + 3] / 255 * (1 - travel * (.18 + .45 * d.variation))
        const index = (row * width + col) * 4
        deposit(index, home, alpha * (1 - u) * (1 - v))
        deposit(index + 4, home, alpha * u * (1 - v))
        deposit(index + width * 4, home, alpha * (1 - u) * v)
        deposit(index + width * 4 + 4, home, alpha * u * v)
      }
      ctx.putImageData(output, 0, 0, left, top, right - left, bottom - top)
    }
    if (moving.size || sweep) frame = requestAnimationFrame(render)
    else lastTime = 0
  }

  function move(event: PointerEvent) {
    if (sweep) return
    if (event.pointerType !== 'mouse' || event.buttons) { leave(); return }
    if (replay && event.target instanceof Node && replay.contains(event.target)) { leave(); return }
    if (!ink) {
      if (!(event.target instanceof Node) || !text!.contains(event.target)) return
      prepare()
      if (!ink) return
    }
    const rect = canvas.getBoundingClientRect()
    const radius = subtitle && event.clientY > subtitle.getBoundingClientRect().top - 10 ? 27 : 42
    pointer = { x: (event.clientX - rect.left) * scale, y: (event.clientY - rect.top) * scale, radius }
    if (!frame) frame = requestAnimationFrame(render)
  }
  function leave() { pointer = undefined }

  function playSweep() {
    if (!ink) prepare()
    if (!ink || sweep) return
    const box = heading!.getBoundingClientRect()
    const rect = canvas.getBoundingClientRect()
    sweep = { started: performance.now(), left: box.left - rect.left, top: box.top - rect.top,
      width: box.width, height: box.height }
    if (!frame) frame = requestAnimationFrame(render)
  }

  replay?.addEventListener('click', playSweep)
  const resize = new ResizeObserver(() => { if (ink) prepare() })
  resize.observe(text)
  const refreshFont = () => { if (ink) prepare(true) }
  document.fonts.addEventListener('loadingdone', refreshFont)
  // The replay button is shown once its canvas is ready, even on touch screens.
  if (replay) void document.fonts.ready.then(() => prepare())
  copy.addEventListener('pointermove', move, { passive: true })
  copy.addEventListener('pointerleave', leave)
  copy.addEventListener('pointerdown', leave)
  window.addEventListener('blur', leave)
  window.addEventListener('scroll', leave, { passive: true })
  return () => {
    disposed = true
    resize.disconnect()
    cancelAnimationFrame(frame)
    document.fonts.removeEventListener('loadingdone', refreshFont)
    copy.removeEventListener('pointermove', move)
    copy.removeEventListener('pointerleave', leave)
    copy.removeEventListener('pointerdown', leave)
    window.removeEventListener('blur', leave)
    window.removeEventListener('scroll', leave)
    replay?.removeEventListener('click', playSweep)
    copy.classList.remove('has-particle-type')
    canvas.remove()
  }
}
