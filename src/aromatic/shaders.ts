// GLSL de las telas de seda/organza y de las partículas.
//
// Técnica: cada tela es una malla de alta resolución deformada por completo en la GPU.
// - Trayectoria y corrientes de aire con ruido simplex 3D (movimiento orgánico, sin periodicidad).
// - Torsión variable, abombado y pliegues transversales que viajan a lo largo de la tela.
// - Normales calculadas sobre la superficie final, para que la luz siga cada pliegue.
// - Superficie: campo de pliegues satinados con relieve (inspirado en Silk de React Bits) sobre la malla,
//   sombreado de alto contraste, brillo Kajiya-Kay, grano fino y translucidez tipo organza.
// - En el extremo final la tela se deshilacha en volutas, como un aroma que se dispersa.

// Ruido simplex 3D de Ian McEwan y Stefan Gustavson (Ashima Arts / webgl-noise, licencia MIT).
const simplexNoise = /* glsl */ `
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 10.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 105.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }
`

// Trayectoria compartida por telas y partículas: sube de abajo a la izquierda hacia arriba a la derecha,
// empujada por corrientes de aire lentas.
const flowChunk = /* glsl */ `
  uniform float uTime;
  uniform vec2 uView;       // ancho y alto visibles del plano z = 0
  uniform float uIntensity;

  ${simplexNoise}

  vec3 flowCenter(float u, float t, float phase, float base, float amp, float depth) {
    float x = mix(-0.3, 1.18, u);
    float rise = smoothstep(0.0, 1.0, u);
    float a = amp * uIntensity * 1.25;
    float y = base + mix(-0.24, 0.12, rise)
      + a * (1.5 * snoise(vec3(u * 1.15 + phase, t * 0.045, phase * 0.37))
           + 0.5 * snoise(vec3(u * 2.9 - t * 0.035, phase + 3.1, 1.7)));
    float z = depth + 1.5 * snoise(vec3(u * 1.05 + 3.0, t * 0.04 + phase, 0.5));
    return vec3((x - 0.5) * uView.x, y * uView.y, z);
  }
`

export const ribbonVertex = /* glsl */ `
  ${flowChunk}
  uniform float uPhase;
  uniform float uBase;
  uniform float uAmp;
  uniform float uDepth;
  uniform float uWidth;
  uniform float uTwist;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vTangent;
  varying vec3 vView;
  varying float vDepth;

  vec3 silkPoint(float u, float v, float t) {
    vec3 c = flowCenter(u, t, uPhase, uBase, uAmp, uDepth);
    vec3 tangent = normalize(flowCenter(u + 0.003, t, uPhase, uBase, uAmp, uDepth) - c);
    vec3 side = normalize(cross(tangent, vec3(0.0, 0.0, 1.0)));
    vec3 lift = cross(side, tangent);

    // Torsión irregular: a ratos gira más rápido, como una tela movida por el aire.
    float angle = uPhase + uTwist * uIntensity * (u + 0.4 * snoise(vec3(u * 1.6, t * 0.05, uPhase)));
    vec3 across = side * cos(angle) + lift * sin(angle);
    vec3 normal = cross(tangent, across);

    float taper = pow(sin(3.14159 * clamp(u, 0.0, 1.0)), 0.5);
    float swell = 0.65 + 0.55 * (0.5 + 0.5 * snoise(vec3(u * 2.1, t * 0.06, uPhase + 5.0)));
    float width = uWidth * uView.y * taper * swell;

    // Pliegues transversales que viajan a lo largo de la tela y abombado que cambia de lado.
    float folds = 0.12 * snoise(vec3(v * 2.2, u * 3.2 - t * 0.11, uPhase));
    float billow = (v * v - 0.083) * 1.6 * snoise(vec3(u * 1.4, t * 0.07, uPhase + 9.0));
    vec3 p = c + across * v * width + normal * (folds + billow) * width;

    // Corriente de aire general: desplaza suavemente toda la tela.
    p.y += uView.y * 0.03 * snoise(vec3(p.x * 0.12 + t * 0.03, p.y * 0.12, uPhase));
    p.z += 0.45 * snoise(vec3(p.x * 0.1, t * 0.04, uPhase + 4.0));
    return p;
  }

  void main() {
    float u = uv.x;
    float v = uv.y - 0.5;
    float t = uTime;

    vec3 p = silkPoint(u, v, t);
    vec3 du = silkPoint(u + 0.002, v, t) - p;
    vec3 dv = silkPoint(u, v + 0.02, t) - p;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vUv = vec2(u, uv.y);
    vNormal = normalMatrix * normalize(cross(du, dv));
    vTangent = normalMatrix * normalize(du);
    vView = -mv.xyz;
    vDepth = p.z;
    gl_Position = projectionMatrix * mv;
  }
`

export const ribbonFragment = /* glsl */ `
  uniform vec3 uColorBase;
  uniform vec3 uColorTip;
  uniform vec3 uSheen;
  uniform vec3 uBackground;
  uniform float uOpacity;
  uniform float uRightFocus;
  uniform float uPhase;
  uniform float uTime;
  uniform vec2 uResolution;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vTangent;
  varying vec3 vView;
  varying float vDepth;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 s = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), s.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), s.x), s.y);
  }

  // Campo de pliegues satinados (técnica inspirada en Silk de React Bits): ondas sobre una coordenada
  // deformada que producen crestas y valles largos, orientados a lo largo de la tela.
  float satinField(vec2 q, float t) {
    q.y += 0.05 * sin(6.5 * q.x - t * 0.5 + uPhase);
    float folds = q.y * 1.7 + 0.32 * q.x + 0.85 * cos(2.2 * q.x + 3.4 * q.y + uPhase);
    return 0.5 + 0.5 * sin(3.0 * (folds + 0.025 * t) + 0.35 * sin(8.0 * (q.y + 0.22 * q.x - 0.07 * t)));
  }

  void main() {
    vec3 view = normalize(vView);
    vec3 n = normalize(vNormal);
    if (dot(n, view) < 0.0) n = -n;
    vec3 tangent = normalize(vTangent - n * dot(vTangent, n));
    vec3 bitangent = cross(n, tangent);
    float grazing = 1.0 - clamp(dot(n, view), 0.0, 1.0);

    // Relieve de los pliegues: normal a partir de diferencias finitas del campo, sobre la normal de la malla.
    float t = uTime;
    vec2 q = vec2(vUv.x * 4.0, (vUv.y - 0.5) * 1.3);
    float h = satinField(q, t);
    float hx = satinField(q + vec2(0.004, 0.0), t) - h;
    float hy = satinField(q + vec2(0.0, 0.004), t) - h;
    vec3 bump = normalize(vec3(-hx * 32.0, -hy * 32.0, 1.0));
    vec3 sn = normalize(tangent * bump.x + bitangent * bump.y + n * bump.z);

    vec3 key = normalize(vec3(-0.5, 0.75, 0.6));
    float relief = clamp((dot(sn, key) + 0.35) / 1.35, 0.0, 1.0);

    // Brillo satinado: Kajiya-Kay sobre la fibra más un brillo especular en las crestas de los pliegues.
    vec3 halfway = normalize(key + view);
    float th = dot(tangent, halfway);
    float fiber = pow(sqrt(max(0.0, 1.0 - th * th)), 70.0);
    float gloss = pow(max(dot(sn, halfway), 0.0), 40.0);
    float crest = smoothstep(0.72, 0.98, h);
    float fold = smoothstep(0.2, 0.9, h);

    float gradient = smoothstep(0.05, 0.95, vUv.x + 0.08 * (vUv.y - 0.5));
    vec3 base = mix(uColorBase, uColorTip, gradient);
    vec3 shadowColor = base * vec3(0.52, 0.6, 0.56);
    vec3 bodyColor = min(base * 1.12, vec3(1.0));
    vec3 color = mix(shadowColor, bodyColor, fold) * mix(0.82, 1.08, relief);
    color = mix(color, uSheen, clamp(crest * 0.75 + gloss * 0.5 + fiber * 0.35, 0.0, 0.92));
    color = mix(color, mix(base, uSheen, 0.5), pow(grazing, 4.0) * 0.4);

    // Grano fino de tela.
    float grain = hash(gl_FragCoord.xy + fract(t) * 13.0) - 0.5;
    color += grain * 0.025;

    // Organza: los valles dejan ver el fondo; las crestas y los pliegues rasantes son más densos.
    float alpha = 0.16 + 0.38 * fold + 0.25 * crest + 0.3 * pow(grazing, 3.0);

    // Bordes difuminados: la tela se desvanece hacia sus orillas en lugar de cortarse.
    float edge = min(vUv.y, 1.0 - vUv.y);
    alpha *= smoothstep(0.0, 0.24, edge);

    // Dispersión: hacia el final la tela se deshilacha en volutas que se mueven con el aire.
    float wisp = vnoise(vec2(vUv.x * 4.0 - t * 0.05, vUv.y * 2.5 + uPhase * 3.0)) * 0.7
               + vnoise(vec2(vUv.x * 9.0 - t * 0.08, vUv.y * 5.0 + uPhase)) * 0.3;
    float dissolve = smoothstep(0.66, 1.0, vUv.x);
    alpha *= mix(1.0, smoothstep(dissolve * 0.9 - 0.05, dissolve * 0.9 + 0.3, wisp), dissolve);
    alpha *= smoothstep(0.0, 0.16, vUv.x);
    alpha *= uOpacity;

    float near = smoothstep(-3.4, 1.6, vDepth);
    color = mix(uBackground, color, 0.55 + 0.45 * near);
    alpha *= 0.5 + 0.5 * near;

    float sx = gl_FragCoord.x / uResolution.x;
    alpha *= mix(1.0 - uRightFocus, 1.0, smoothstep(0.18, 0.62, sx));

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), clamp(alpha, 0.0, 0.88));
  }
`

export const particleVertex = /* glsl */ `
  ${flowChunk}
  #define MAX_FLOWS 8
  uniform float uPhases[MAX_FLOWS];
  uniform float uBases[MAX_FLOWS];
  uniform float uAmps[MAX_FLOWS];
  uniform float uDepths[MAX_FLOWS];
  uniform float uFlowCount;
  uniform float uPixelRatio;

  attribute vec4 aSeed; // x: punto de partida, y: tela, z: desvío lateral, w: tamaño

  varying float vAlpha;

  void main() {
    int flow = int(min(floor(aSeed.y * uFlowCount), uFlowCount - 1.0));
    float phase = uPhases[0]; float base = uBases[0]; float amp = uAmps[0]; float depth = uDepths[0];
    for (int i = 0; i < MAX_FLOWS; i++) {
      if (i == flow) { phase = uPhases[i]; base = uBases[i]; amp = uAmps[i]; depth = uDepths[i]; }
    }

    float t = uTime;
    float u = fract(aSeed.x + t * (0.006 + aSeed.w * 0.006));
    vec3 c = flowCenter(u, t, phase, base, amp, depth);

    // Se separan del flujo conforme avanzan y flotan con el aire, como moléculas aromáticas que se difunden.
    float spread = (aSeed.z - 0.5) * (0.05 + u * u * 0.3);
    vec2 drift = vec2(snoise(vec3(aSeed.x * 9.0, t * 0.05, 1.0)), snoise(vec3(aSeed.x * 9.0, t * 0.05, 7.0))) * (0.01 + u * 0.035);
    vec3 position = c + vec3((spread * 0.3 + drift.x) * uView.x, (spread + drift.y) * uView.y, (aSeed.z - 0.5) * 1.4);

    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.4 + aSeed.w * 5.0) * uPixelRatio * (9.0 / -mv.z);

    float twinkle = 0.55 + 0.45 * sin(t * 0.9 + aSeed.x * 61.0);
    vAlpha = twinkle * sin(3.14159 * u) * (0.45 + 0.55 * aSeed.w);
  }
`

export const particleFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uRightFocus;
  uniform vec2 uResolution;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float glow = smoothstep(0.5, 0.0, d);
    float core = smoothstep(0.2, 0.0, d);
    float sx = gl_FragCoord.x / uResolution.x;
    float focus = mix(1.0 - uRightFocus, 1.0, smoothstep(0.2, 0.6, sx));
    float alpha = min(1.0, (glow * 0.55 + core * 0.65) * vAlpha * focus * 1.4);
    gl_FragColor = vec4(mix(uColor, vec3(1.0, 0.97, 0.88), core * 0.5), alpha);
  }
`
