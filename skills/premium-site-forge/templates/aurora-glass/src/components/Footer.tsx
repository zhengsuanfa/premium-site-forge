import AuroraShader from './AuroraShader'
import { Arrow, GhostButton, Logo, PrimaryButton, Reveal } from './ui'

const COLS = [
  { h: '产品', l: ['算力平台', '推理引擎', '边缘主机', 'NOVAX OS'] },
  { h: '开发者', l: ['文档', 'API 参考', 'SDK', '状态页'] },
  { h: '公司', l: ['关于我们', '加入我们', '新闻', '联系我们'] },
]

export function CTA() {
  return (
    <section id="cta" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <AuroraShader groupA={[0.06, -0.42, 1]} groupB={[-0.1, -0.58, 0.6]} centerDim={0.8} speed={0.8} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 bg-gradient-to-b from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-ink to-transparent" />
      <div className="mx-auto flex max-w-[900px] flex-col items-center px-5 py-36 text-center sm:py-48">
        <Reveal>
          <h2 className="text-[clamp(40px,7vw,88px)] leading-[1.05] font-black tracking-[-0.02em]">
            开启<span className="text-aurora">智能</span>未来
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-fg-2">注册即得 ¥500 算力额度，五分钟部署你的第一个模型。</p>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <PrimaryButton className="group">
            免费试用 <Arrow />
          </PrimaryButton>
          <GhostButton href="#">预约演示</GhostButton>
        </Reveal>
      </div>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="relative bg-ink">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[28ch] text-[14px] leading-relaxed text-fg-3">面向下一代 AI 的基础设施与智能硬件。</p>
          <form className="mt-6 flex max-w-[320px] items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] p-1 pl-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              aria-label="邮箱"
              placeholder="订阅产品动态"
              className="min-w-0 flex-1 bg-transparent text-[14px] text-fg outline-none placeholder:text-fg-3"
            />
            <button className="h-9 rounded-full bg-white px-4 text-[13px] font-medium text-ink">订阅</button>
          </form>
        </div>
        {COLS.map((c) => (
          <div key={c.h}>
            <div className="text-[13px] font-medium text-fg">{c.h}</div>
            <ul className="mt-4 space-y-3">
              {c.l.map((x) => (
                <li key={x}>
                  <a href="#" className="text-[14px] text-fg-3 transition-colors hover:text-fg">
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-3 border-t border-white/[0.06] px-5 py-6 text-[12px] text-fg-3 sm:flex-row">
        <span>© 2026 NOVAX Technologies. 保留所有权利。</span>
        <span className="flex items-center gap-2 font-mono">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80] shadow-[0_0_8px_#4ADE80]" />
          所有系统运行正常
        </span>
      </div>
      {/* oversized wordmark */}
      <div aria-hidden className="pointer-events-none -mt-6 overflow-hidden px-5 select-none sm:-mt-14">
        <div className="mx-auto max-w-[1200px] translate-y-[22%] bg-gradient-to-b from-white/[0.09] to-transparent bg-clip-text text-center text-[clamp(80px,22vw,300px)] leading-none font-black tracking-[0.06em] text-transparent">
          NOVAX
        </div>
      </div>
    </footer>
  )
}
