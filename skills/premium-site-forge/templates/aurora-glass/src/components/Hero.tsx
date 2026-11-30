import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import { Fragment, useRef, type PointerEvent } from 'react'
import AuroraShader from './AuroraShader'
import CommandPalette from './CommandPalette'
import { Arrow, EASE, GhostButton, PrimaryButton } from './ui'

const WORDS: { t: string; aurora?: boolean }[] = [{ t: '智能，' }, { t: '从这里' }, { t: '涌现', aurora: true }]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -120])
  const contentO = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 })
  const onMove = (e: PointerEvent) => {
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section id="top" ref={ref} onPointerMove={onMove} className="relative isolate min-h-[100svh] overflow-hidden">
      <motion.div style={{ scale: bgScale }} className="absolute inset-0 -z-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2.2, ease: 'easeOut' }} className="h-full w-full">
          <AuroraShader />
        </motion.div>
      </motion.div>
      {/* fade into page */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-b from-transparent to-ink" />

      <motion.div style={{ y: contentY, opacity: contentO }} className="mx-auto flex max-w-[1200px] flex-col items-center px-5 pt-36 pb-24 text-center sm:pt-44">
        <motion.a
          href="#platform"
          initial={{ opacity: 0, y: 16, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: EASE, delay: 0.3 }}
          className="glass group mb-8 inline-flex items-center gap-2.5 rounded-full py-1.5 pr-3.5 pl-1.5 text-[13px] text-fg-2 hover:text-fg"
        >
          <span className="rounded-full bg-gradient-to-r from-coral via-violet to-cyan px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white">NEW</span>
          NOVAX OS 3.0<span className="hidden sm:inline"> · 端到端 AI 运行时正式发布</span>
          <Arrow />
        </motion.a>

        <h1 className="text-[clamp(44px,9vw,112px)] leading-[1.02] font-black tracking-[-0.02em]">
          {WORDS.map((w, i) => (
            <Fragment key={w.t}>
              <motion.span
                className={`inline-block ${w.aurora ? 'text-aurora' : ''}`}
                initial={{ opacity: 0, y: 40, filter: 'blur(18px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.3, ease: EASE, delay: 0.45 + i * 0.16 }}
              >
                {w.t}
              </motion.span>
              {i === 0 && <br className="sm:hidden" />}
            </Fragment>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 1 }}
          className="mt-7 max-w-[560px] text-[17px] leading-relaxed text-fg-2 sm:text-[19px]"
        >
          面向下一代 AI 的基础设施与智能硬件。
          <br className="hidden sm:block" />
          从千卡训练到边缘推理，一个平台，毫秒级响应。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE, delay: 1.15 }}
          className="mt-10 flex flex-col gap-3 sm:flex-row"
        >
          <PrimaryButton className="group">
            免费试用 <Arrow />
          </PrimaryButton>
          <GhostButton href="#developers">查看文档</GhostButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.6, ease: EASE, delay: 1.3 }}
          className="mt-16 w-full max-w-[820px] [perspective:1400px] sm:mt-20"
        >
          <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}>
            <CommandPalette />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
