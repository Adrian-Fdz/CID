import { LightTrails } from './LightTrails'
import { silkPlaybackRate } from './motion'
import { program } from './glProgram'
import botanicalUrl from './botanica.webp'
import textileUrl from './satin.webp'
import { botanicalFragment, botanicalVertex, pollenFragment, pollenVertex, silkFragment, silkVertex } from './shaders'

function grid(gl: WebGLRenderingContext, columns: number, rows: number) {
  const vertices = gl.createBuffer()
  const indices = gl.createBuffer()
  const coordinates: number[] = []
  const faces: number[] = []
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= columns; x++) {
      coordinates.push(x / columns, y / rows)
      if (x === columns || y === rows) continue
      const a = y * (columns + 1) + x
      const b = a + columns + 1
      faces.push(a, a + 1, b, b, a + 1, b + 1)
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(coordinates), gl.STATIC_DRAW)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(faces), gl.STATIC_DRAW)
  return {
    draw() {
      gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
      gl.drawElements(gl.TRIANGLES, faces.length, gl.UNSIGNED_SHORT, 0)
    },
    dispose() { gl.deleteBuffer(vertices); gl.deleteBuffer(indices) },
  }
}

// Coordinates are in the fixed composition, measured from the lower left.
// Negative depth passes behind the cloth; the middle flower sits between folds.
const botanicals = [
  { tile: 2, x: .635, y: .77, z: -.33, size: .12, angle: -.38, blur: .025, opacity: .62 },
  { tile: 1, x: .448, y: .477, z: .025, size: .116, angle: -.50, blur: .007, opacity: .94 },
  { tile: 0, x: .685, y: .607, z: .07, size: .155, angle: .22, blur: .002, opacity: .98 },
  { tile: 3, x: .901, y: .373, z: .21, size: .087, angle: .42, blur: .012, opacity: .84 },
  { tile: 2, x: .529, y: .167, z: .27, size: .095, angle: .14, blur: .017, opacity: .67 },
  { tile: 2, x: .977, y: .075, z: .63, size: .226, angle: -1.59, blur: .047, opacity: .37 },
]

function getSilkContext(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    alpha: true, depth: true, antialias: true, failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null
  // Some browsers still grant a context backed by a software renderer.
  const debug = gl.getExtension('WEBGL_debug_renderer_info')
  if (debug && /swiftshader|llvmpipe|softpipe|software rasterizer|basic render driver/i.test(
    gl.getParameter(debug.UNMASKED_RENDERER_WEBGL),
  )) return null
  return gl
}

function createScene(gl: WebGLRenderingContext, canvas: HTMLCanvasElement, images: HTMLImageElement[], compact: boolean) {
  const silk = program(gl, silkVertex, silkFragment)
  const botanical = program(gl, botanicalVertex, botanicalFragment)
  const pollen = program(gl, pollenVertex, pollenFragment)
  const seeds = gl.createBuffer()
  const textures = images.map(() => gl.createTexture())
  const disposeMaterials = () => {
    textures.forEach(texture => gl.deleteTexture(texture))
    gl.deleteBuffer(seeds)
    gl.useProgram(null)
    gl.deleteProgram(silk)
    gl.deleteProgram(botanical)
    gl.deleteProgram(pollen)
  }
  if (!silk || !botanical || !pollen || !seeds || textures.some(texture => !texture)) {
    disposeMaterials()
    return null
  }
  const sheet = compact ? grid(gl, 160, 44) : grid(gl, 212, 54)
  const quad = grid(gl, 1, 1)
  const moteCount = 32
  gl.bindBuffer(gl.ARRAY_BUFFER, seeds)
  gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: moteCount }, (_, i) => i), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.enable(gl.DEPTH_TEST)
  gl.depthFunc(gl.LEQUAL)
  gl.enable(gl.BLEND)
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  gl.clearColor(0, 0, 0, 0)
  images.forEach((image, i) => {
    gl.activeTexture(gl.TEXTURE0+i)
    gl.bindTexture(gl.TEXTURE_2D, textures[i])
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
    gl.generateMipmap(gl.TEXTURE_2D)
  })
  gl.useProgram(silk)
  gl.uniform1i(gl.getUniformLocation(silk,'weave'),1)
  const u = {
    time: gl.getUniformLocation(silk, 'time'),
    cloth: gl.getUniformLocation(silk, 'cloth'),
    piece: gl.getUniformLocation(botanical, 'piece'),
    tile: gl.getUniformLocation(botanical, 'tile'),
    rotation: gl.getUniformLocation(botanical, 'rotation'),
    opacity: gl.getUniformLocation(botanical, 'opacity'),
    blur: gl.getUniformLocation(botanical, 'softness'),
    pollenTime: gl.getUniformLocation(pollen, 'time'),
    pollenScale: gl.getUniformLocation(pollen, 'pixelScale'),
  }

  const trails = LightTrails(gl)

  function drawBotanical(index: number, time: number) {
    if (!gl) return
    const p = botanicals[index]
    const phase = time*(.16 + index*.016) + 1.8*index
    gl.useProgram(botanical)
    gl.uniform4f(u.piece, p.x+.006*Math.sin(phase), p.y+.014*Math.cos(phase*.87), p.size, p.z)
    gl.uniform2f(u.tile, p.tile%2, Math.floor(p.tile/2))
    gl.uniform1f(u.rotation, p.angle+.13*Math.sin(phase*.72))
    gl.uniform1f(u.blur, p.blur)
    gl.uniform1f(u.opacity, p.opacity)
    quad.draw()
  }

  function drawSilk(kind: number, seconds: number) {
    if (!gl) return
    gl.useProgram(silk)
    gl.uniform1f(u.time, seconds)
    gl.uniform1f(u.cloth, kind)
    sheet.draw()
  }

  return {
    draw(time: number, pixelRatio: number) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      drawBotanical(0, time)
      drawSilk(0, time)
      drawBotanical(1, time)
      drawBotanical(2, time)
      drawSilk(1, time)
      gl.useProgram(pollen)
      gl.bindBuffer(gl.ARRAY_BUFFER, seeds)
      gl.vertexAttribPointer(0, 1, gl.FLOAT, false, 0, 0)
      gl.uniform1f(u.pollenTime, time)
      gl.uniform1f(u.pollenScale, canvas.width / 1440)
      gl.depthMask(false)
      gl.drawArrays(gl.POINTS, 0, moteCount)
      gl.depthMask(true)
      for (let i = 3; i < botanicals.length; i++) drawBotanical(i, time)
      trails?.draw(time, pixelRatio)
    },
    dispose() {
      trails?.dispose()
      sheet.dispose(); quad.dispose()
      disposeMaterials()
    },
  }
}

export function mountSilk(canvas: HTMLCanvasElement, showFallback: (visible: boolean) => void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const compact = matchMedia('(max-width: 560px)')
  const images = [new Image(), new Image()]
  let gl: WebGLRenderingContext | null = null
  let scene: ReturnType<typeof createScene> = null
  let visible = false
  let unavailable = false
  let frame = 0
  let last = 0
  let next = 0
  let time = 0
  let resumeTimer = 0
  let pixelWidth = canvas.width, pixelHeight = canvas.height, pixelRatio = 1
  const interval = 1000 / 30
  const render = (now: number) => {
    if (!next || now + 1 >= next) {
      if (last) time += (now - last) * silkPlaybackRate / 1000
      last = now
      next = next ? next + Math.max(1, Math.floor((now - next) / interval) + 1) * interval : now + interval
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight
      scene?.draw(time, pixelRatio)
      if (!canvas.classList.contains('is-ready')) canvas.classList.add('is-ready')
    }
    frame = requestAnimationFrame(render)
  }
  const sync = () => {
    cancelAnimationFrame(frame)
    last = next = 0
    if (unavailable || reduced.matches) canvas.classList.remove('is-ready')
    showFallback(unavailable && !reduced.matches && visible && !document.hidden)
    if (!visible || document.hidden || unavailable || reduced.matches || resumeTimer) return
    try {
      gl ??= getSilkContext(canvas)
      if (gl) {
        if (!images[0].src) {
          images[0].src = botanicalUrl
          images[1].src = textileUrl
        }
        if (images.some(image => !image.complete || !image.naturalWidth)) return
        scene ??= createScene(gl, canvas, images, compact.matches)
      }
    } catch {
      scene = null
    }
    if (!scene) { unavailable = true; showFallback(true); return }
    frame = requestAnimationFrame(render)
  }
  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect
    const pixelLimit = compact.matches ? 1450 : 2880
    const ratio = Math.min(devicePixelRatio, compact.matches ? 1.6 : 2, pixelLimit / Math.max(1, width))
    pixelWidth = Math.max(1, Math.round(width*ratio))
    pixelHeight = Math.max(1, Math.round(height*ratio))
    pixelRatio = pixelWidth / Math.max(1, width)
  })
  // Keep the last composited frame during a gesture. Resume from its scene time
  // so neither the folds nor the light trails jump when scrolling settles.
  const onScroll = () => {
    if (unavailable || reduced.matches || document.hidden) return
    cancelAnimationFrame(frame)
    clearTimeout(resumeTimer)
    resumeTimer = window.setTimeout(() => {
      resumeTimer = 0
      sync()
    }, 140)
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) window.addEventListener('scroll', onScroll, { passive: true })
    else {
      window.removeEventListener('scroll', onScroll)
      clearTimeout(resumeTimer)
      resumeTimer = 0
    }
    sync()
  })
  const lost = (event: Event) => {
    event.preventDefault()
    unavailable = true
    gl = scene = null
    sync()
  }
  const restored = () => { unavailable = false; sync() }
  resize.observe(canvas)
  const failedTexture = () => { unavailable = true; sync() }
  visibility.observe(canvas.closest('.aroma-hero') ?? canvas)
  images.forEach(image => {
    image.addEventListener('load', sync)
    image.addEventListener('error', failedTexture)
  })
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  canvas.addEventListener('webglcontextlost', lost)
  canvas.addEventListener('webglcontextrestored', restored)
  return () => {
    cancelAnimationFrame(frame)
    clearTimeout(resumeTimer)
    window.removeEventListener('scroll', onScroll)
    resize.disconnect()
    visibility.disconnect()
    images.forEach(image => {
      image.removeEventListener('load', sync)
      image.removeEventListener('error', failedTexture)
    })
    document.removeEventListener('visibilitychange', sync)
    reduced.removeEventListener('change', sync)
    canvas.removeEventListener('webglcontextlost', lost)
    canvas.removeEventListener('webglcontextrestored', restored)
    canvas.classList.remove('is-ready')
    scene?.dispose()
  }
}
