import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { EASE } from './ui'

const SCRIPTS = [
  {
    cmd: '部署推理服务 novax-7b-instruct',
    steps: [
      { k: '分配算力', v: '8 × NX-H200 · 上海-2', c: '#22D3EE' },
      { k: '加载权重', v: '14.2 GB · 3.1s', c: '#A35CFF' },
      { k: '健康检查', v: 'P99 11.8 ms · 通过', c: '#4ADE80' },
    ],
  },
  {
    cmd: '将训练集群扩容至 256 卡',
    steps: [
      { k: '调度节点', v: '32 节点 · 拓扑感知', c: '#FF7A7A' },
      { k: '同步检查点', v: 'step 48,200 · 已恢复', c: '#A35CFF' },
      { k: '吞吐提升', v: '3.2× tokens/s', c: '#4ADE80' },
    ],
  },
  {
    cmd: '向 1,200 台边缘设备推送固件',
    steps: [
      { k: '签名校验', v: 'SHA-256 · 已验证', c: '#22D3EE' },
      { k: '灰度发布', v: '5% → 50% → 100%', c: '#FF7A7A' },
      { k: '在线设备', v: '1,198 / 1,200 · 正常', c: '#4ADE80' },
    ],
  },
]

type Phase = 'typing' | 'running' | 'done'

export default function CommandPalette() {
  const reduce = useReducedMotion()
  const [idx, setIdx] = useState(0)
  const [chars, setChars] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')
  const [step, setStep] = useState(0)
  const s = SCRIPTS[idx]
  const full = Array.from(s.cmd)

  useEffect(() => {
    if (reduce) {
      setChars(full.length)
      setPhase('done')
      setStep(3)
      return
    }
    let t: number
    if (phase === 'typing') {
      if (chars < full.length) t = window.setTimeout(() => setChars((c) => c + 1), 70 + Math.random() * 60)
      else t = window.setTimeout(() => setPhase('running'), 450)
    } else if (phase === 'running') {
      if (step < 3) t = window.setTimeout(() => setStep((x) => x + 1), 650)
      else t = window.setTimeout(() => setPhase('done'), 200)
    } else {
      t = window.setTimeout(() => {
        setIdx((i) => (i + 1) % SCRIPTS.length)
        setChars(0)
        setStep(0)
        setPhase('typing')
      }, 2600)
    }
    return () => clearTimeout(t)
  }, [phase, chars, step, full.length, reduce])

  return (
    <div className="glass relative overflow-hidden rounded-[26px] bg-[#0b0c14]/40 text-left">
      {/* inner aurora bleed */}
      <div className="pointer-events-none absolute -top-24 -right-16 h-56 w-80 rounded-full bg-violet/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-10 h-48 w-72 rounded-full bg-coral/15 blur-3xl" />

      {/* title bar */}
      <div className="relative flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 32 22" className="h-3.5 w-auto" aria-hidden>
            <path d="M3 19 L9.5 3 L20 15.5 L29 3" fill="none" stroke="url(#nx)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-[13px] font-medium text-fg">NOVAX 控制台</span>
          <span className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-fg-3">⌘ K</span>
        </div>
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#4ADE80] shadow-[0_0_10px_#4ADE80]" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
      </div>

      {/* input */}
      <div className="relative px-4 pt-4 sm:px-5">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
          <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden>
            <path d="M12 2c.6 4.9 2.6 7.6 8 8.5v1C14.6 12.4 12.6 15.1 12 20h-.1c-.6-4.9-2.6-7.6-8-8.5v-1C9.3 9.6 11.3 6.9 11.9 2z" fill="url(#nx)" />
          </svg>
          <div className="min-w-0 flex-1 truncate text-[15px] text-fg sm:text-[16px]">
            {full.slice(0, chars).join('')}
            <span className="caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-fg" />
          </div>
          <button
            aria-label="执行"
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-all duration-500 ${
              phase === 'typing' ? 'bg-white/5 text-fg-3' : 'bg-gradient-to-br from-violet to-cyan text-white shadow-[0_0_24px_rgba(124,92,255,0.6)]'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
              <path d="M4 12 20 4l-6 16-2.5-6.5z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* steps */}
      <div className="relative grid gap-2 px-4 pt-3 pb-4 sm:grid-cols-3 sm:px-5 sm:pb-5">
        {s.steps.map((st, i) => {
          const active = phase !== 'typing' && step > i
          return (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-3">
              <div className="relative grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.04]">
                <AnimatePresence mode="wait">
                  {active ? (
                    <motion.svg
                      key="ok"
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke={st.c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  ) : (
                    <motion.span key="wait" className="h-1.5 w-1.5 rounded-full bg-white/25" exit={{ opacity: 0 }} />
                  )}
                </AnimatePresence>
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[12px] text-fg-3">{st.k}</div>
                <div className="relative mt-1.5 h-[3px] overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${st.c}55, ${st.c})`, boxShadow: `0 0 10px ${st.c}` }}
                    initial={false}
                    animate={{ width: active ? '100%' : phase !== 'typing' && step === i ? '55%' : '0%' }}
                    transition={{ duration: 0.6, ease: EASE }}
                  />
                </div>
                <div className={`mt-1.5 truncate font-mono text-[11px] transition-opacity duration-500 ${active ? 'text-fg-2 opacity-100' : 'opacity-0'}`}>
                  {st.v}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
