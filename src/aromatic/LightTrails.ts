import { silkVertex } from './shaders'
import { program } from './glProgram'

export const lightTrailDefaults = {
  enabled: true,
  trailCount: 4, // up to five distinct routes
  trailColor: '#dbac56', // six-digit sRGB hex
  trailOpacity: 0.76,
  trailWidth: 0.95, // CSS pixels
  nodeCount: 10, // total, shared by the active paths
  nodeSize: 6.4, // luminous core diameter in CSS pixels
  nodeGlow: 0.55,
  speed: 1, // multiplier for travelling signals, independent of cloth time
  depthOffset: 0, // scene units; positive moves towards the camera
}
export type LightTrailOptions = Partial<typeof lightTrailDefaults>

// Compile the original surface evaluator into this program. Its own main and
// lighting outputs are unused here; the silk program is compiled independently.
const vertex = `
#define main originalSilkMain
${silkVertex}
#undef main
uniform vec4 route; // material coordinate, crosswise excursion, lift, depth bias
uniform vec4 style; // width, node diameter, glow, pixel ratio
uniform vec2 viewport;
uniform float pathId, signalTime, isNode, depthOffset;
varying float edge, fade, pattern, coreRatio;
vec3 trajectory(float s) {
  float u = mix(0.335 + pathId*0.018, 0.965, s);
  float phase = s*7.2 + pathId*1.74;
  float v = route.x + route.y*sin(phase + 0.16*sin(time*0.21));
  vec3 across;
  vec3 p = surface(u, clamp(v,-1.0,1.0), across);
  p += across * (v-clamp(v,-1.0,1.0));
  float swell = sin(phase*1.12 - time*0.075);
  p.y += route.z*(0.62+0.38*swell);
  p.z += route.w + depthOffset + abs(route.z)*0.77*swell;
  return vec3(2.0*p.xy/vec2(aspect,1.0)*vec2(1.0,0.68)/(1.0-0.12*p.z),-0.8*p.z);
}
void main() {
  float s = position.x;
  if (isNode > 0.5)
    s = fract(s + signalTime*(0.024+0.008*position.y+0.0018*pathId));
  vec3 p = trajectory(s);
  gl_Position = vec4(p,1.0);
  edge = position.y;
  fade = smoothstep(0.0,0.13,s)*(1.0-smoothstep(0.94,1.0,s));
  fade *= 1.0-smoothstep(0.53,0.78,p.y);
  fade *= 0.85 + 0.15*sin(s*8.0 + pathId - signalTime*0.32);
  pattern = s*viewport.x/style.w*(0.65+0.04*pathId);
  coreRatio = 1.0/(1.65+3.1*style.z);
  gl_PointSize = max(1.0,style.y*style.w*(0.76+0.42*position.y)/coreRatio);
  if (isNode < 0.5) {
    vec2 tangentPx = (trajectory(s+0.0004).xy-p.xy)*viewport;
    vec2 n = normalize(vec2(-tangentPx.y,tangentPx.x));
    gl_Position.xy += n*position.y*(style.x*style.w+1.5)/viewport;
  }
}`
const fragment = `
precision highp float;
uniform vec3 gold;
uniform float opacity, isNode, dotted;
uniform vec4 style;
varying float edge, fade, pattern, coreRatio;
void main() {
  vec3 ivory=vec3(1.0,0.981,0.885);
  if (isNode > 0.5) {
    float r=length(gl_PointCoord-0.5)*2.0;
    float core=1.0-smoothstep(0.58,1.04,r/coreRatio);
    float halo=exp(-4.7*r*r)*(1.0-smoothstep(0.72,1.0,r))*style.z;
    gl_FragColor=vec4(mix(gold,ivory,core),fade*min(1.0,1.48*opacity)*min(1.0,core+halo));
  } else {
    float w=style.x*style.w;
    float coverage=clamp(0.5+(w-abs(edge)*(w+1.5))*0.5,0.0,1.0);
    float dots=1.0-smoothstep(0.055,0.20,abs(fract(pattern/6.2)-0.5));
    vec3 filament=mix(gold,ivory,mix(0.24,0.08,dotted));
    gl_FragColor=vec4(filament,coverage*fade*opacity*mix(1.0,dots,dotted));
  }
}`

// Each route follows a different cross-section of one of the original sheets.
const routes = [
  { cloth: 1, shape: [-0.28,0.41,0.006,0.012], dotted: 0 },
  { cloth: 0, shape: [1.05,0.43,0.080,-0.050], dotted: 1 },
  { cloth: 1, shape: [-0.93,0.62,-0.034,0.025], dotted: 1 },
  { cloth: 0, shape: [-0.34,0.82,0.024,0.018], dotted: 0 },
  { cloth: 1, shape: [0.85,0.44,0.037,-0.042], dotted: 1 },
]

/** Optional draw pass. The caller supplies the original scene time and depth buffer. */
export function LightTrails(gl: WebGLRenderingContext, options: LightTrailOptions = {}) {
  const config = { ...lightTrailDefaults, ...options }
  const count = Math.min(routes.length, Math.max(0, Math.floor(config.trailCount)))
  if (!config.enabled || !count || config.trailOpacity <= 0) return null
  const shader = program(gl, vertex, fragment)
  if (!shader) return null
  const buffer = gl.createBuffer()
  if (!buffer) { gl.deleteProgram(shader); return null }

  const segments = 224
  const data: number[] = []
  for (let i = 0; i <= segments; i++) data.push(i/segments,-1,i/segments,1)
  const stripVertices = data.length/2
  const nodes = Math.max(0, Math.min(128, Math.floor(config.nodeCount)))
  const batches = routes.slice(0,count).map((route, i) => {
    const length = Math.floor(nodes/count) + Number(i < nodes%count)
    const start = data.length/2
    for (let n = 0; n < length; n++) {
      data.push(((n+0.41)/length+i*0.183)%1, ((n+1)*0.618+i*0.37)%1)
    }
    return { ...route, shape: new Float32Array(route.shape), start, length }
  })
  gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW)
  const uniform = (name: string) => gl.getUniformLocation(shader,name)
  const u = { time:uniform('time'), signal:uniform('signalTime'), node:uniform('isNode'),
    style:uniform('style'), viewport:uniform('viewport'), path:uniform('pathId'),
    route:uniform('route'), cloth:uniform('cloth'), dotted:uniform('dotted') }
  const color = parseInt(config.trailColor.replace('#',''),16)
  gl.useProgram(shader)
  gl.uniform3f(uniform('gold'), (color>>16&255)/255, (color>>8&255)/255, (color&255)/255)
  gl.uniform1f(uniform('opacity'), Math.min(1,config.trailOpacity))
  gl.uniform1f(uniform('depthOffset'),config.depthOffset)

  return {
    draw(time: number, ratio: number) {
      gl.useProgram(shader)
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
      gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
      gl.uniform1f(u.time,time)
      gl.uniform1f(u.signal,time*config.speed)
      gl.uniform2f(u.viewport,gl.drawingBufferWidth,gl.drawingBufferHeight)
      gl.uniform4f(u.style,Math.max(0,config.trailWidth),Math.max(0,config.nodeSize),
        Math.max(0,Math.min(1,config.nodeGlow)),ratio)
      // Read the completed silk and botanical depth, without writing signal depth.
      gl.depthMask(false)
      batches.forEach((batch,i) => {
        gl.uniform1f(u.cloth,batch.cloth)
        gl.uniform1f(u.path,i)
        gl.uniform4fv(u.route,batch.shape)
        gl.uniform1f(u.dotted,batch.dotted)
        if (config.trailWidth > 0) {
          gl.uniform1f(u.node,0)
          gl.drawArrays(gl.TRIANGLE_STRIP,0,stripVertices)
        }
        if (batch.length && config.nodeSize > 0) {
          gl.uniform1f(u.node,1)
          gl.drawArrays(gl.POINTS,batch.start,batch.length)
        }
      })
      gl.depthMask(true)
    },
    dispose() { gl.deleteBuffer(buffer); gl.deleteProgram(shader) },
  }
}
