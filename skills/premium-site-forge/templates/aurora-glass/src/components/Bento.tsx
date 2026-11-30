import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Eyebrow, Reveal, SpotlightCard } from './ui'

function sine(amp: number, period: number, phase: number, w = 800, h = 120) {
  let d = ''
  for (let x = 0; x <= w; x += 4) {
    const y = h / 2 + Math.sin((x / period) * Math.PI * 2 + phase) * amp * (0.6 + 0.4 * Math.sin(x / 90))
    d += `${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)} `
  }
  return d
}

function Waves() {
  const lines = [
    { a: 34, p: 200, ph: 0, c: 'url(#w1)', o: 1, w: 2.2, dur: 6 },
    { a: 24, p: 200, ph: 1.2, c: 'url(#w2)', o: 0.7, w: 1.6, dur: 8 },
    { a: 16, p: 100, ph: 2.4, c: 'url(#w1)', o: 0.45, w: 1.2, dur: 5 },
  ]
  return (
    <div className="relative h-[150px] w-full">
      <svg viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="w1" x1="0" x2="1">
            <stop offset="0" stopColor="#FF6363" />
            <stop offset=".5" stopColor="#A35CFF" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="w2" x1="0" x2="1">
            <stop offset="0" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#7C5CFF" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {lines.map((l, i) => (
          <g key={i} filter="url(#glow)" opacity={l.o}>
            <path d={sine(l.a, l.p, l.ph)} fill="none" stroke={l.c} strokeWidth={l.w} vectorEffect="non-scaling-stroke">
              <animateTransform attributeName="transform" type="translate" from="0 0" to="-400 0" dur={`${l.dur}s`} repeatCount="indefinite" />
            </path>
          </g>
        ))}
      </svg>
      <div className="absolute bottom-0 left-1/2 h-8 w-[70%] -translate-x-1/2 rounded-[50%] bg-violet/30 blur-2xl" />
    </div>
  )
}

function Render({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      draggable={false}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none select-none transition-transform duration-700 ease-out-expo group-hover:scale-[1.06] ${className}`}
    />
  )
}

function Card({
  title,
  desc,
  tag,
  children,
  className = '',
  id,
}: {
  title: string
  desc: string
  tag: string
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <Reveal className={className} id={id}>
      <SpotlightCard className="h-full">
        <div className="relative flex h-full flex-col p-7 sm:p-8">
          <div className="font-mono text-[11px] tracking-[0.2em] text-fg-3 uppercase">{tag}</div>
          <h3 className="mt-3 text-[24px] font-bold tracking-tight sm:text-[26px]">{title}</h3>
          <p className="mt-2.5 max-w-[34ch] text-[15px] leading-relaxed text-fg-2">{desc}</p>
          <div className="relative mt-auto pt-6">{children}</div>
        </div>
      </SpotlightCard>
    </Reveal>
  )
}

export default function Bento() {
  return (
    <section id="platform" className="relative mx-auto max-w-[1200px] px-5 pt-16 pb-24 sm:pt-20 sm:pb-32">
      <Reveal className="mb-14 max-w-[720px] sm:mb-20">
        <Eyebrow>Platform</Eyebrow>
        <h2 className="text-[clamp(34px,5.2vw,60px)] leading-[1.1] font-black tracking-[-0.02em]">
          一个平台，
          <br />
          <span className="text-fg-3">覆盖智能的全部链路。</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <Card
          className="md:col-span-7"
          tag="01 · Compute"
          title="弹性算力"
          desc="千卡集群秒级调度，按需伸缩，闲置为零。拓扑感知让每一张卡都跑满。"
        >
          <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-wrap gap-2">
              {['NX-H200', 'RDMA 3.2 Tb/s', '秒级扩缩'].map((t) => (
                <span key={t} className="whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-fg-2">
                  {t}
                </span>
              ))}
            </div>
            <Render src="/img/chip.webp" alt="NOVAX 算力芯片" className="-mb-6 self-center w-[240px] sm:self-auto sm:-mr-4 sm:-mb-10 shrink-0 drop-shadow-[0_20px_60px_rgba(124,92,255,0.45)] sm:-mt-24 sm:w-[340px]" />
          </div>
        </Card>

        <Card
          className="md:col-span-5"
          tag="02 · Inference"
          title="实时推理"
          desc="自研推理引擎与连续批处理，长上下文也能保持毫秒级首字延迟。"
        >
          <Waves />
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-aurora-static text-[34px] font-bold">11.8</span>
            <span className="font-mono text-[12px] text-fg-3">ms · P99 首字延迟</span>
          </div>
        </Card>

        <Card
          id="hardware"
          className="md:col-span-4"
          tag="03 · Hardware"
          title="智能硬件"
          desc="掌心大小的边缘 AI 主机，离线运行 70 亿参数模型。"
        >
          <Render src="/img/device.webp" alt="NOVAX 边缘 AI 主机" className="mx-auto -mb-6 w-[240px] drop-shadow-[0_16px_48px_rgba(124,92,255,0.35)]" />
        </Card>

        <Card
          id="developers"
          className="md:col-span-4"
          tag="04 · Developers"
          title="开发工具"
          desc="一行命令部署，SDK 覆盖 Python、TypeScript 与 Go。"
        >
          <Render src="/img/terminal.webp" alt="NOVAX 开发者终端" className="mx-auto -mb-6 w-[230px] drop-shadow-[0_16px_48px_rgba(124,92,255,0.35)]" />
          <code className="absolute bottom-3 left-0 rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[12px] text-fg-2 backdrop-blur">
            <span className="text-cyan">$</span> npx novax deploy
          </code>
        </Card>

        <Card
          className="md:col-span-4"
          tag="05 · Security"
          title="安全可信"
          desc="端到端加密、私有化部署与等保三级合规，数据始终属于你。"
        >
          <Render src="/img/shield.webp" alt="NOVAX 安全防护" className="mx-auto -mb-6 w-[220px] drop-shadow-[0_16px_48px_rgba(124,92,255,0.35)]" />
        </Card>
      </div>
    </section>
  )
}
