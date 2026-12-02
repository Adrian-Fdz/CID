// The two sheets share a breeze and a studio light. Their centre lines,
// cross-sections and twist differ, so a crest can pass in front of a valley.
export const silkVertex = `
  precision highp float;
  attribute vec2 position;
  uniform float time, cloth;
  varying vec3 normal, tangent;
  varying vec2 surfaceUV;
  const float aspect = 2.05;

  // Paired heights on the same rail, sampled every eighth of its length.
  vec2 knot(float i) {
    if (i < 1.0) return vec2(0.02,0.01);
    if (i < 2.0) return vec2(0.06,0.04);
    if (i < 3.0) return vec2(0.10,0.07);
    if (i < 4.0) return vec2(0.19,0.16);
    if (i < 5.0) return vec2(0.59,0.43);
    if (i < 6.0) return vec2(0.51,0.36);
    if (i < 7.0) return vec2(0.38,0.48);
    if (i < 8.0) return vec2(0.55,0.78);
    if (i < 9.0) return vec2(0.97,0.67);
    return vec2(1.36,0.54);
  }

  vec2 rail(float x, float t) {
    float phase = 8.2*x-t*0.21+cloth;
    float s = (x + 0.012*sin(phase))*8.0;
    float ds = (1.0+0.0984*cos(phase))*8.0;
    float i = floor(s), a = fract(s);
    vec2 p0=knot(i-1.0), p1=knot(i), p2=knot(i+1.0), p3=knot(i+2.0);
    vec2 b = 2.0*p0-5.0*p1+4.0*p2-p3, c = -p0+3.0*p1-3.0*p2+p3;
    vec2 h = p1 + 0.5*a*((p2-p0) + a*(b+a*c));
    vec2 dh = 0.5*ds*((p2-p0)+a*(2.0*b+3.0*a*c));
    float wind = 8.5*x-t*0.25+cloth*0.83;
    return vec2(mix(h.x,h.y,cloth)+0.025*sin(wind), mix(dh.x,dh.y,cloth)+0.2125*cos(wind));
  }

  vec3 surface(float u, float v, out vec3 across) {
    float x = mix(-0.09, 1.13, u);
    float t = time;
    vec2 center = rail(x,t);
    vec2 lateral = vec2(0.44,1.0)*normalize(vec2(-center.y/aspect,1.0));
    float phase = x*12.7 - 0.50*sin(t*0.19) + 0.8*cloth;
    float twist = mix(0.18,-0.17,cloth) + 0.98*sin(phase + 0.40*sin(x*7.0+0.12*t));
    float waist = 0.83 + 0.17*cos((x-0.45)*12.0);
    float w = mix(0.158,0.124,cloth) * (0.67 + 0.60*smoothstep(0.27,0.85,x)) * waist;
    float crown = (1.0-v*v) * 0.40;
    float pleats = 0.11*sin(v*5.1+phase*0.73)
                 + 0.048*sin(v*8.2-phase*0.48+1.0);
    float relief = w * (crown+pleats);
    float derivative = w*(-0.8*v+0.561*cos(v*5.1+phase*0.73)+0.3936*cos(v*8.2-phase*0.48+1.0));
    float lateralOffset = v*w*cos(twist) - relief*sin(twist);
    across = vec3(lateral*(w*cos(twist)-derivative*sin(twist)), w*sin(twist)+derivative*cos(twist));
    float z = mix(-0.08,0.10,cloth) + 0.072*sin(phase-0.7)
            + v*w*sin(twist) + relief*cos(twist);
    return vec3(vec2((x-0.5)*aspect, center.x-0.5) + lateral*lateralOffset, z);
  }

  void main() {
    float u = position.x;
    float v = 2.0*position.y-1.0;
    vec3 dv, unused;
    vec3 p = surface(u,v,dv);
    vec3 du = surface(u+0.0006,v,unused)-p;
    tangent = normalize(du);
    normal = normalize(cross(du,dv));
    surfaceUV = vec2(u,v);
    float perspective = 1.0 / (1.0 - 0.12*p.z);
    gl_Position = vec4(2.0*p.xy/vec2(aspect,1.0)*perspective,-p.z*0.8,1.0);
    gl_Position.y *= 0.68;
  }
`

export const silkFragment = `
  precision highp float;
  uniform float cloth;
  uniform sampler2D weave;
  varying vec3 normal, tangent;
  varying vec2 surfaceUV;

  // An elongated specular lobe models a softbox reflected along the yarn.
  float satin(vec3 n, vec3 t, vec3 b, vec3 light, float roughness) {
    vec3 h = normalize(light + vec3(0.0,0.0,1.0));
    vec2 spread = vec2(dot(h,t)/0.85, dot(h,b)/roughness);
    float nh = max(0.06,dot(n,h));
    return exp(-dot(spread,spread)/(nh*nh));
  }

  void main() {
    vec3 n = normalize(normal);
    if (n.z < 0.0) n = -n;
    vec3 t = normalize(tangent - n*dot(n,tangent));
    vec3 b = normalize(cross(n,t));
    vec3 key = normalize(vec3(-0.46,0.82,0.61));
    vec3 rim = normalize(vec3(0.69,-0.42,0.45));
    vec2 uv = surfaceUV;
    // The atlas is unwrapped across the warp of each silk. Its alpha retains
    // the open weave at the hems and the density of overlapping fibres.
    float along = clamp((uv.x*1.22-0.35)*1.23,0.002,0.998);
    vec2 sampleUV = vec2(along,0.5*(cloth+0.5-0.497*uv.y));
    vec4 textile = texture2D(weave,sampleUV);
    vec3 highlight = vec3(1.0,0.992,0.962);
    float diffuse = smoothstep(-0.63,0.98,dot(n,key));
    vec3 color = textile.rgb * (0.79 + 0.23*diffuse);
    float spec = 0.37*satin(n,t,b,key,0.24) + 0.16*satin(n,t,b,rim,0.32);
    float grazing = pow(1.0-abs(n.z),2.7);
    color = mix(color,highlight,spec+0.13*grazing);
    float opacity = textile.a * (mix(0.89,0.94,cloth) + 0.045*grazing);
    opacity *= smoothstep(0.24,0.53,uv.x);
    if (opacity<0.006) discard;
    gl_FragColor = vec4(color,opacity);
  }
`

export const botanicalVertex = `
  attribute vec2 position;
  uniform vec4 piece;
  uniform float rotation;
  varying vec2 uv;
  void main() {
    uv = vec2(position.x,1.0-position.y);
    vec2 p = (position - 0.5)*piece.z;
    float c=cos(rotation), s=sin(rotation);
    p = mat2(c,s,-s,c)*p;
    gl_Position = vec4(2.0*(piece.xy-0.5+p/vec2(2.05,1.0)), -piece.w*0.8,1.0);
    gl_Position.y *= 0.68;
  }
`

export const botanicalFragment = `
  precision mediump float;
  varying vec2 uv;
  uniform sampler2D atlas;
  uniform vec2 tile;
  uniform float softness, opacity;
  vec4 sampleBotanical(vec2 p) {
    vec4 color = texture2D(atlas, (tile+clamp(p,0.003,0.997))*0.5);
    return vec4(color.rgb*color.a,color.a);
  }
  void main() {
    vec4 color = sampleBotanical(uv)*0.2;
    for (int i=0; i<8; ++i) {
      float a=float(i)*0.785398;
      vec2 d=vec2(cos(a),sin(a))*softness;
      color += sampleBotanical(uv+d)*0.10;
    }
    if (color.a*opacity < 0.015) discard;
    vec3 lit = mix(color.rgb/max(color.a,0.001),vec3(0.98,0.96,0.88),0.12);
    gl_FragColor=vec4(lit,color.a*opacity);
  }
`

export const pollenVertex = `
  attribute vec2 position;
  uniform float time, pixelScale;
  varying float brightness;
  float seed(float n) { return fract(sin(n*71.37+13.29)*4375.13); }
  void main() {
    float i = position.x;
    vec2 center = i < 14.0 ? vec2(0.666,0.649) : (i < 24.0 ? vec2(0.533,0.232) : vec2(0.877,0.422));
    vec2 scatter = vec2(seed(i)-0.5,seed(i+43.0)-0.5);
    vec2 p = center + scatter*vec2(0.107,0.136)
           + 0.009*vec2(sin(time*0.17+i),cos(time*0.21+i*1.3));
    gl_Position = vec4(2.0*(p.x-0.5),1.36*(p.y-0.5),0.12-seed(i+7.0)*0.27,1.0);
    gl_PointSize = max(1.0,(1.0+2.1*seed(i+18.0))*pixelScale);
    brightness = 0.42+0.19*sin(time*0.32+i);
  }
`

export const pollenFragment = `
  precision mediump float;
  varying float brightness;
  void main() {
    float coverage = 1.0-smoothstep(0.12,0.5,length(gl_PointCoord-0.5));
    gl_FragColor = vec4(0.82,0.65,0.34,brightness*coverage);
  }
`
