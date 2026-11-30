import { chromium } from 'playwright-core'
const OUT = process.argv[2]
const URL = process.argv[3] || 'http://localhost:5173/'
const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function run(name, viewport, dpr, shots) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: dpr, isMobile: viewport.width < 500, hasTouch: viewport.width < 500 })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  for (const s of shots) {
    if (s.y !== undefined) {
      await page.evaluate(async (fn) => {
        const y = new Function('return ' + fn)()
        window.scrollTo({ top: y, behavior: 'instant' })
      }, s.y)
      // nudge so motion/IntersectionObserver fire
      await page.mouse.wheel(0, 1)
    }
    await sleep(s.wait ?? 1800)
    await page.screenshot({ path: `${OUT}/${name}-${s.id}.png` })
    console.log('shot', name, s.id)
  }
  await ctx.close()
}

const sec = (sel, off = 0) => `document.querySelector('${sel}').getBoundingClientRect().top + window.scrollY + ${off}`
const flow = (k) => `(() => { const el = document.querySelector('#flow'); const top = el.getBoundingClientRect().top + window.scrollY; return top + ${k} * (el.offsetHeight - innerHeight) / 3 + 40 })()`

await run('desktop', { width: 1440, height: 900 }, 2, [
  { id: '01-hero', wait: 4200 },
  { id: '02-hero-palette', y: '260', wait: 2600 },
  { id: '03-bento', y: sec('#platform', -10), wait: 2200 },
  { id: '04-bento-row2', y: sec('#platform', 520), wait: 2200 },
  { id: '05-flow-train', y: flow(0), wait: 2400 },
  { id: '06-flow-serve', y: flow(1), wait: 2400 },
  { id: '07-flow-edge', y: flow(2), wait: 2400 },
  { id: '08-stats', y: sec('#about', -200), wait: 3000 },
  { id: '09-cta', y: sec('#cta', 60), wait: 2400 },
])
await run('mobile', { width: 390, height: 844 }, 3, [
  { id: '01-hero', wait: 4200 },
  { id: '02-palette', y: '520', wait: 2600 },
  { id: '03-chip', y: sec('#platform', 300), wait: 2200 },
  { id: '04-flow', y: flow(1), wait: 2400 },
  { id: '05-stats', y: sec('#about', -60), wait: 3000 },
  { id: '06-cta', y: sec('#cta', 40), wait: 2400 },
])
await browser.close()
