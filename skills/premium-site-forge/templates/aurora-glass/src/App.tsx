import Lenis from 'lenis'
import { useEffect } from 'react'
import Bento from './components/Bento'
import Flow from './components/Flow'
import Footer, { CTA } from './components/Footer'
import Hero from './components/Hero'
import Logos from './components/Logos'
import Nav from './components/Nav'
import Stats from './components/Stats'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: true })
    let raf = 0
    const loop = (t: number) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="grain">
      <Nav />
      <main>
        <Hero />
        <Logos />
        <Bento />
        <Flow />
        <Stats />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
