// node perf/bench/landscape.mjs [构建目录]
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { startStaticServer } from '../../scripts/bench-site.mjs'

const server = await startStaticServer(process.argv[2] || 'docs/.vitepress/dist')
const browser = await chromium.launch({ channel: 'chrome' })
const sizes = [
  [375, 667], [390, 844], [430, 932], [844, 390], [768, 1024],
  [1280, 720], [1440, 900], [1920, 1080], [1440, 600], [1000, 896], [320, 560]
]
const close = (a, b) => assert.ok(Math.abs(a - b) < 1.1, `${a} ≠ ${b}`)

async function check(path, fallback) {
  const page = await browser.newPage({ isMobile: true, colorScheme: path === '/' ? 'light' : 'dark' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  if (fallback) {
    // 同时关闭脚本和 CSS 中对原生滚动时间线的特性检测。
    await page.addInitScript(() => {
      const supports = CSS.supports.bind(CSS)
      CSS.supports = (...args) => !args[0].includes('animation-timeline') && supports(...args)
    })
    await page.route('**/*.css', async route => {
      const response = await route.fetch()
      const body = (await response.text()).replace(/animation-timeline:\s*view\(\)/g, 'unknown: none')
      await route.fulfill({ response, body })
    })
  }
  await page.goto(server.origin + path)
  await page.waitForSelector('.desktop-actions')
  const track = page.locator('#desktop-landscape')
  const move = async y => {
    await page.evaluate(async top => {
      window.scrollTo({ top, behavior: 'instant' })
      for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame)
    }, y)
    return track.evaluate(el => {
      const style = selector => getComputedStyle(el.querySelector(selector))
      const rect = selector => el.querySelector(selector).getBoundingClientRect()
      const photo = rect('.photo')
      return {
        clip: style('.aperture').clipPath,
        center: photo.x + photo.width / 2,
        width: photo.width,
        title: rect('.rise').bottom,
        line: rect('.foreground').bottom,
        top: rect('.mountain-stage').top,
        shade: Number(style('.shade').opacity),
        manual: el.style.getPropertyValue('--open') !== '',
        overflow: document.documentElement.scrollWidth > innerWidth
      }
    })
  }
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height })
    const { start, distance, nav, pinned } = await track.evaluate(el => {
      const nav = document.querySelector('.SNav').offsetHeight
      return {
        start: scrollY + el.getBoundingClientRect().top - nav,
        distance: el.getBoundingClientRect().height - 2 * (innerHeight - nav),
        nav, pinned: getComputedStyle(el.querySelector('.mountain-stage')).position === 'sticky'
      }
    })
    assert.equal(pinned, height >= 560)
    if (!pinned) continue
    close(distance, 1200 * Math.max(.7, Math.min(1.2, height / 896)))
    const initial = await move(start)
    await track.locator('img').evaluate(img => img.decode())
    assert.equal(initial.manual, fallback)
    const half = await move(start + distance / 2)
    const full = await move(start + distance * .75)
    const hold = await move(start + distance)
    const exit = await move(start + distance + (height - nav) / 2)
    for (const step of [initial, half, full, hold, exit]) {
      assert.ok(!step.overflow)
      close(step.top, nav)
      close(step.center, width / 2)
    }
    assert.ok(initial.width > half.width && half.width > full.width)
    close(initial.width, full.width * 1.2)
    close(full.width, hold.width)
    close(full.title - hold.title, distance / 16)
    close(full.line - hold.line, distance / 8)
    assert.ok(Math.abs(exit.shade - .175) < .002)
    assert.equal((await move(start + distance / 2)).clip, half.clip)
  }
  const zoom = await page.addStyleTag({ content: 'body { -webkit-text-size-adjust: 200% }' })
  await page.waitForSelector('#desktop-landscape.large-type')
  assert.equal(await track.locator('.rise').isVisible(), false)
  assert.equal(await track.locator('img').isVisible(), true)
  await zoom.evaluate(el => el.remove())
  await page.waitForSelector('#desktop-landscape:not(.large-type)')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal(await track.locator('.mountain-stage').evaluate(el => getComputedStyle(el).position), 'relative')
  assert.equal(await track.locator('img').isVisible(), true)
  assert.deepEqual(errors, [])
  await page.close()
  console.log(path, fallback ? 'fallback' : 'native', sizes.length, 'sizes passed')
}

try {
  for (const path of ['/', '/en/']) {
    await check(path, false)
    await check(path, true)
  }
} finally {
  await browser.close()
  await server.close()
}
