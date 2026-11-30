import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from './ui'

const STATS = [
  { v: 99.99, dec: 2, suffix: '%', l: '服务可用性', s: 'SLA 承诺' },
  { v: 12, dec: 0, suffix: 'ms', l: '推理延迟', s: 'P99 首字' },
  { v: 2000, dec: 0, suffix: '+', l: '企业客户', s: '覆盖 36 个行业' },
  { v: 24, dec: 0, suffix: '/7', l: '技术支持', s: '专属工程师' },
]

function Counter({ v, dec, suffix }: { v: number; dec: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? v : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, v, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: setN })
    return () => c.stop()
  }, [inView, v, reduce])
  return (
    <span ref={ref} className="tabular-nums">
      {n.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec })}
      <span className="text-[0.55em]">{suffix}</span>
    </span>
  )
}

export default function Stats() {
  return (
    <section id="about" className="relative mx-auto max-w-[1200px] px-5 py-20 sm:py-28">
      <div className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.08} className={`px-2 md:px-8 ${i > 0 ? 'md:border-l md:border-white/[0.08]' : ''}`}>
            <div className="text-aurora-static text-[clamp(40px,5.6vw,68px)] leading-none font-bold tracking-tight">
              <Counter v={s.v} dec={s.dec} suffix={s.suffix} />
            </div>
            <div className="mt-4 text-[15px] font-medium text-fg">{s.l}</div>
            <div className="mt-1 text-[13px] text-fg-3">{s.s}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
