import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { EASE, Logo } from './ui'

const LINKS = [
  { label: '平台', href: '#platform' },
  { label: '硬件', href: '#hardware' },
  { label: '方案', href: '#flow' },
  { label: '开发者', href: '#developers' },
  { label: '关于', href: '#about' },
]

export default function Nav() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`glass flex h-14 w-full items-center justify-between rounded-full pr-2 pl-5 transition-all duration-500 ease-out-expo ${
          scrolled ? 'max-w-[760px] bg-[#0a0b12]/70' : 'max-w-[880px]'
        }`}
      >
        <Logo />
        <span className="mx-4 hidden h-5 w-px bg-white/10 md:block" />
        <ul className="hidden flex-1 items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-[14px] text-fg-2 transition-colors duration-300 hover:bg-white/[0.06] hover:text-fg"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <a href="#" className="hidden rounded-full px-4 py-2 text-[14px] text-fg-2 transition-colors hover:text-fg sm:block">
            登录
          </a>
          <a
            href="#cta"
            className="hidden h-10 items-center rounded-full bg-white px-5 text-[14px] font-medium text-ink transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
          >
            免费试用
          </a>
          <button
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full text-fg md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
            transition={{ duration: 0.4, ease: EASE }}
            className="glass absolute inset-x-4 top-[68px] rounded-3xl bg-[#0a0b12]/80 p-3 md:hidden"
          >
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3.5 text-[16px] text-fg-2 hover:bg-white/5 hover:text-fg">
                {l.label}
              </a>
            ))}
            <a href="#cta" onClick={() => setOpen(false)} className="btn-shimmer mt-2 flex h-12 items-center justify-center rounded-full text-[15px] font-medium">
              免费试用
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
