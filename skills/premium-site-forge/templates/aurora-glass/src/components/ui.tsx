import { motion, type HTMLMotionProps } from 'motion/react'
import { useRef, type ReactNode, type PointerEvent } from 'react'

export const EASE = [0.16, 1, 0.3, 1] as const

export function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${className}`} aria-label="NOVAX 首页">
      <svg viewBox="0 0 32 22" className="h-[18px] w-auto" aria-hidden>
        <defs>
          <linearGradient id="nx" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FF6363" />
            <stop offset=".5" stopColor="#A35CFF" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <path d="M3 19 L9.5 3 L20 15.5 L29 3" fill="none" stroke="url(#nx)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-[15px] font-semibold tracking-[0.14em]">NOVAX</span>
    </a>
  )
}

/** Blur + rise reveal on scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className = '',
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-fg-3 uppercase">
      <span className="h-px w-6 bg-gradient-to-r from-coral via-violet to-cyan" />
      {children}
    </div>
  )
}

/** Card with a cursor-following spotlight + border glow (Aceternity / React Bits "Spotlight Card"). */
export function SpotlightCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerEnter={() => ref.current?.style.setProperty('--o', '1')}
      onPointerLeave={() => ref.current?.style.setProperty('--o', '0')}
      className={`spotlight group overflow-hidden rounded-[22px] transition-transform duration-500 ${className}`}
    >
      {children}
    </div>
  )
}

export function PrimaryButton({ children, href = '#cta', className = '' }: { children: ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={`btn-shimmer inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium text-white transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] ${className}`}
    >
      {children}
    </a>
  )
}

export function GhostButton({ children, href = '#', className = '' }: { children: ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={`glass inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium text-fg transition-colors duration-300 hover:bg-white/10 ${className}`}
    >
      {children}
    </a>
  )
}

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
