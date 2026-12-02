export function program(gl: WebGLRenderingContext, vertex: string, fragment: string) {
  const result = gl.createProgram()
  if (!result) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)
    if (!shader) { gl.deleteProgram(result); return null }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(result, shader)
    gl.deleteShader(shader)
  }
  gl.bindAttribLocation(result, 0, 'position')
  gl.linkProgram(result)
  if (gl.getProgramParameter(result, gl.LINK_STATUS)) return result
  gl.deleteProgram(result)
  return null
}
