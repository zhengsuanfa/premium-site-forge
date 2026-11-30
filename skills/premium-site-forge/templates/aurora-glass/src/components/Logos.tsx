import { Reveal } from './ui'

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

const BRANDS: { name: string; icon: React.ReactNode }[] = [
  { name: 'PULSE', icon: <path {...S} d="M2 12h4l2.5-6 4 12 3-8 2 2h4.5" /> },
  { name: 'KINETIC', icon: <path {...S} d="M5 3v18M5 12l9-9M9 9l9 12" /> },
  { name: 'ORBIS', icon: <ellipse {...S} cx="12" cy="12" rx="10" ry="5" transform="rotate(-20 12 12)" /> },
  { name: 'VECTRA', icon: <path {...S} d="M3 4l9 16 9-16M8 4l4 7 4-7" /> },
  { name: 'HELIXA', icon: <path {...S} d="M2 8c5 0 5 8 10 8s5-8 10-8M2 16c5 0 5-8 10-8s5 8 10 8" /> },
  { name: 'QUANTA', icon: <><circle {...S} cx="12" cy="12" r="8" /><path {...S} d="M15 15l5 5" /></> },
  { name: 'MERIDIAN', icon: <><circle {...S} cx="12" cy="12" r="9" /><path {...S} d="M12 3c-4 5-4 13 0 18M12 3c4 5 4 13 0 18M3 12h18" /></> },
  { name: 'STRATA', icon: <path {...S} d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5" /> },
]

export default function Logos() {
  const row = [...BRANDS, ...BRANDS]
  return (
    <section className="relative py-14 sm:py-20">
      <Reveal className="mb-10 text-center text-[13px] tracking-wide text-fg-3">
        <span className="text-shiny">超过 2,000 家科技企业与研究机构，正在 NOVAX 上构建未来</span>
      </Reveal>
      <div className="marquee-mask overflow-hidden">
        <div className="animate-marquee flex w-max items-center">
          {row.map((b, i) => (
            <div key={i} className="flex items-center gap-2.5 px-8 text-fg-3 transition-colors duration-300 hover:text-fg sm:px-12">
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
                {b.icon}
              </svg>
              <span className="text-[17px] font-medium tracking-[0.18em]">{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
