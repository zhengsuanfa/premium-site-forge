import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useMemo, useRef, useState } from 'react'
import { EASE, Eyebrow } from './ui'

const STEPS = [
  {
    k: 'TRAIN',
    t: '训练',
    h: '千卡并行，一次跑通',
    d: '自动切分模型与数据，故障节点秒级迁移，检查点无损恢复。万亿 token 训练，从数周缩短到数天。',
    m: [
      ['3.2×', '训练吞吐'],
      ['99.7%', 'GPU 利用率'],
    ],
  },
  {
    k: 'SERVE',
    t: '推理',
    h: '毫秒响应，弹性承载',
    d: '连续批处理、投机解码与 KV 缓存复用，让每一次请求都快且便宜。流量洪峰自动扩容，低谷归零。',
    m: [
      ['11.8ms', 'P99 首字延迟'],
      ['-62%', '单位 token 成本'],
    ],
  },
  {
    k: 'EDGE',
    t: '边缘',
    h: '智能，抵达每一台设备',
    d: '模型压缩到边缘主机离线运行，云端统一编排、签名下发、灰度升级。断网也不停止思考。',
    m: [
      ['120+', '全球边缘节点'],
      ['0', '数据出域'],
    ],
  },
]

/* ── Visual 1: GPU grid lighting in waves ── */
function TrainViz() {
  const cells = Array.from({ length: 96 })
  return (
    <div className="grid h-full grid-cols-12 content-center gap-1.5 p-6 pb-14 sm:gap-2 sm:p-10 sm:pb-16">
      {cells.map((_, i) => {
        const x = i % 12
        const y = Math.floor(i / 12)
        const delay = (x + y) * 0.09
        const hue = x / 11
        const color = hue < 0.5 ? `color-mix(in oklab, #FF6363 ${100 - hue * 200}%, #7C5CFF)` : `color-mix(in oklab, #7C5CFF ${200 - hue * 200}%, #22D3EE)`
        return (
          <motion.div
            key={i}
            className="aspect-square rounded-[4px] border border-white/[0.06]"
            animate={{ backgroundColor: ['rgba(255,255,255,0.03)', color, 'rgba(255,255,255,0.03)'], boxShadow: ['0 0 0px transparent', `0 0 14px ${color}`, '0 0 0px transparent'] }}
            transition={{ duration: 2.2, repeat: Infinity, delay, ease: 'easeInOut', repeatDelay: 0.4 }}
          />
        )
      })}
    </div>
  )
}

/* ── Visual 2: requests converging into the engine ── */
function ServeViz() {
  return (
    <div className="relative grid h-full place-items-center">
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-violet/70 shadow-[0_0_24px_rgba(124,92,255,0.35)]"
          initial={{ width: 80, height: 80, opacity: 0.8 }}
          animate={{ width: 420, height: 420, opacity: 0 }}
          transition={{ duration: 4, repeat: Infinity, delay: i, ease: 'easeOut' }}
        />
      ))}
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2
        return (
          <motion.div
            key={`p${i}`}
            className="absolute h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_#22D3EE]"
            initial={{ x: Math.cos(a) * 210, y: Math.sin(a) * 210, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.22, ease: 'easeIn' }}
          />
        )
      })}
      <div className="relative grid h-28 w-28 place-items-center rounded-[28px] border border-white/15 bg-gradient-to-br from-coral/30 via-violet/40 to-cyan/30 shadow-[0_0_80px_rgba(124,92,255,0.6)] backdrop-blur-xl">
        <svg viewBox="0 0 32 22" className="h-8 w-auto" aria-hidden>
          <path d="M3 19 L9.5 3 L20 15.5 L29 3" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

/* ── Visual 3: edge node constellation ── */
function EdgeViz() {
  const nodes = useMemo(() => {
    const out: { x: number; y: number; d: number }[] = []
    let s = 7
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
    for (let i = 0; i < 34; i++) {
      const a = rnd() * Math.PI * 2
      const r = 40 + rnd() * 150
      out.push({ x: 200 + Math.cos(a) * r * 1.25, y: 200 + Math.sin(a) * r * 0.85, d: rnd() * 3 })
    }
    return out
  }, [])
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" aria-hidden>
      <defs>
        <radialGradient id="core">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".35" stopColor="#A35CFF" />
          <stop offset="1" stopColor="#A35CFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="200" cy="200" rx="190" ry="130" fill="none" stroke="rgba(255,255,255,.07)" />
      <ellipse cx="200" cy="200" rx="120" ry="82" fill="none" stroke="rgba(255,255,255,.07)" />
      {nodes.map((n, i) => (
        <g key={i}>
          <line x1="200" y1="200" x2={n.x} y2={n.y} stroke="url(#w1)" strokeOpacity=".22" strokeWidth=".8" />
          <motion.circle
            cx={n.x}
            cy={n.y}
            r="2.6"
            fill={i % 3 === 0 ? '#FF6363' : i % 3 === 1 ? '#22D3EE' : '#A35CFF'}
            animate={{ opacity: [0.25, 1, 0.25], r: [2.2, 3.4, 2.2] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: n.d }}
          />
        </g>
      ))}
      <circle cx="200" cy="200" r="46" fill="url(#core)" />
    </svg>
  )
}

const VIZ = [TrainViz, ServeViz, EdgeViz]

export default function Flow() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(2, Math.floor(v * 3))))
  const beam = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const Viz = VIZ[active]

  return (
    <section id="flow" ref={ref} className="relative h-[300vh]">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden pt-16 md:pt-0">
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-8 px-5 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div className="order-2 md:order-1">
            <Eyebrow>From model to edge</Eyebrow>
            <h2 className="text-[clamp(30px,4.4vw,52px)] leading-[1.12] font-black tracking-[-0.02em]">
              一条链路，
              <span className="text-fg-3">从训练直达边缘。</span>
            </h2>

            <div className="relative mt-8 pl-7 md:mt-12">
              <div className="absolute top-1 bottom-1 left-0 w-px bg-white/10" />
              <motion.div style={{ height: beam }} className="absolute top-1 left-0 w-px bg-gradient-to-b from-coral via-violet to-cyan shadow-[0_0_12px_#7C5CFF]" />
              <div className="flex gap-2 md:flex-col md:gap-0">
                {STEPS.map((s, i) => (
                  <div key={s.k} className={`transition-opacity duration-500 md:py-3 ${i === active ? 'opacity-100' : 'opacity-35'}`}>
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] tracking-[0.2em] text-fg-3">0{i + 1}</span>
                      <span className="text-[20px] font-bold md:text-[22px]">{s.t}</span>
                      <span className="hidden font-mono text-[11px] tracking-[0.2em] text-fg-3 md:inline">{s.k}</span>
                    </div>
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="mt-6 md:mt-8"
                >
                  <h3 className="text-[19px] font-semibold md:text-[22px]">{STEPS[active].h}</h3>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-fg-2">{STEPS[active].d}</p>
                  <div className="mt-6 flex gap-10">
                    {STEPS[active].m.map(([v, l]) => (
                      <div key={l}>
                        <div className="text-aurora-static text-[28px] font-bold md:text-[34px]">{v}</div>
                        <div className="mt-1 text-[12px] text-fg-3">{l}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="glass relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-[32px] bg-[#0b0c14]/50 sm:max-w-[420px] md:max-w-[520px]">
              <div className="dot-grid absolute inset-0 opacity-60" />
              <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-violet/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-coral/15 blur-3xl" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.04, filter: 'blur(10px)' }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <Viz />
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/[0.07] bg-black/20 px-5 py-3 font-mono text-[11px] text-fg-3 backdrop-blur">
                <span>NOVAX · {STEPS[active].k}</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
                  LIVE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
