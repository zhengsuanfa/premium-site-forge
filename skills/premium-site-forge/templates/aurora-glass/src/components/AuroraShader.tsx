import { useEffect, useRef } from 'react'

/**
 * Silk / aurora ribbon background — raw WebGL, no dependencies.
 * Inspired by React Bits "Silk" + "Color Bends" and Raycast's glass ribbons.
 * Two ribbon groups, each: [slope, offset, strength].
 */
type Group = [number, number, number]

interface Props {
  className?: string
  groupA?: Group
  groupB?: Group
  centerDim?: number
  speed?: number
}

const VERT = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uA;
uniform vec3 uB;
uniform float uDim;

vec3 pal(float t){
  vec3 c1 = vec3(1.00, 0.39, 0.39);
  vec3 c2 = vec3(0.76, 0.36, 1.00);
  vec3 c3 = vec3(0.49, 0.36, 1.00);
  vec3 c4 = vec3(0.13, 0.83, 0.93);
  if (t < 0.33) return mix(c1, c2, t / 0.33);
  if (t < 0.66) return mix(c2, c3, (t - 0.33) / 0.33);
  return mix(c3, c4, (t - 0.66) / 0.34);
}

float band(float d, float w){ return exp(-(d * d) / (w * w)); }

vec3 group(vec2 p, vec3 g, float seed, float t){
  vec3 col = vec3(0.0);
  if (g.z <= 0.0) return col;
  for (int i = 0; i < 5; i++){
    float fi = float(i);
    float x = p.x;
    float wave = 0.16 * sin(x * 1.25 + t * 0.32 + fi * 0.85 + seed)
               + 0.06 * sin(x * 2.9 - t * 0.47 + fi * 2.1 + seed)
               + 0.02 * sin(x * 6.3 + t * 0.9 + fi);
    float center = g.x * x + g.y + (fi - 2.0) * 0.062 + wave;
    float d = p.y - center;
    float twist = 0.5 + 0.5 * sin(x * 2.1 + fi * 1.37 + t * 0.55 + seed);
    float w = 0.012 + 0.045 * twist;
    float core = band(d, w * 0.28) * twist;
    float body = band(d, w) * (0.25 + 0.75 * twist);
    float glow = band(d, w * 5.0) * 0.16;
    float hue = clamp(0.5 + 0.5 * sin(x * 0.55 + fi * 0.6 + t * 0.12 + seed), 0.0, 1.0);
    vec3 c = pal(hue);
    col += c * (body * 0.75 + glow) + vec3(1.0, 0.95, 1.0) * core * 0.45;
  }
  return col * g.z;
}

void main(){
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  p += uMouse * 0.035;
  float t = uTime;

  vec3 col = vec3(0.0);
  vec3 ga = group(p, uA, 0.0, t);
  ga *= smoothstep(-1.4, 0.2, p.x);
  vec3 gb = group(p, uB, 3.1, t * 0.85);
  gb *= smoothstep(1.3, -0.3, p.x) * 0.9 + 0.1;
  col += ga + gb;

  // atmospheric haze
  col += vec3(0.49, 0.36, 1.0) * 0.10 * exp(-3.0 * length(p - vec2(0.75, 0.45)));
  col += vec3(1.0, 0.39, 0.39) * 0.05 * exp(-3.5 * length(p - vec2(-0.9, -0.1)));
  col += vec3(0.13, 0.83, 0.93) * 0.04 * exp(-3.0 * length(p - vec2(0.9, -0.5)));

  // keep the reading area calm
  float m = smoothstep(0.08, 0.82, length((p - vec2(0.0, 0.04)) * vec2(0.72, 1.25)));
  col *= mix(1.0 - uDim, 1.0, m);

  col = 1.0 - exp(-col * 1.35);
  vec3 base = vec3(0.0196, 0.0235, 0.039);
  gl_FragColor = vec4(base + col, 1.0);
}
`

export default function AuroraShader({
  className = '',
  groupA = [0.36, 0.4, 1.0],
  groupB = [-0.2, -0.5, 0.6],
  centerDim = 0.82,
  speed = 1,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false })
    if (!gl) return

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s))
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(prog, 'uRes')
    const uTime = gl.getUniformLocation(prog, 'uTime')
    const uMouse = gl.getUniformLocation(prog, 'uMouse')
    gl.uniform3fv(gl.getUniformLocation(prog, 'uA'), groupA)
    gl.uniform3fv(gl.getUniformLocation(prog, 'uB'), groupB)
    gl.uniform1f(gl.getUniformLocation(prog, 'uDim'), centerDim)

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)

    let raf = 0
    const start = performance.now() - 8000
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!visible) return
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      gl.uniform1f(uTime, ((now - start) / 1000) * speed)
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    if (reduce) {
      gl.uniform1f(uTime, 12)
      gl.uniform2f(uMouse, 0, 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    } else {
      raf = requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      gl.deleteProgram(prog)
      gl.deleteBuffer(buf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <canvas ref={ref} aria-hidden className={`block h-full w-full ${className}`} />
}
