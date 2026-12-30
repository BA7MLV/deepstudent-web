import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { startStaticServer, installTelemetry } from '../../scripts/bench-site.mjs'

const mobile = process.env.MOBILE === '1'
const targets = process.argv.slice(2)
const servers = targets.every(t => !/^https?:/.test(t)) ? await Promise.all(targets.map(startStaticServer)) : []
const urls = servers.length ? servers.map(s => s.origin) : targets
const browser = await chromium.launch({ channel: 'chrome' })
const samples = {}
try {
  for (let i = 0; i < 10; i++) {
    for (const url of urls) {
      const page = await browser.newPage({ viewport: mobile ? { width: 390, height: 844 } : { width: 1360, height: 820 } })
      if (mobile) {
        const cdp = await page.context().newCDPSession(page)
        await cdp.send('Network.enable')
        await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
        await cdp.send('Network.emulateNetworkConditions', {
          offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750,
          connectionType: 'cellular4g'
        })
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
        await page.addInitScript(installTelemetry)
      }
      await page.addInitScript(() => {
        const check = () => {
          const link = document.querySelector('.lp-hero__actions a')
          const rect = link?.getBoundingClientRect()
          if (rect?.width && document.querySelector('h1')?.offsetHeight &&
              link.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))) {
            window.readyAt = performance.now()
          } else requestAnimationFrame(check)
        }
        requestAnimationFrame(check)
      })
      await page.goto(url, { waitUntil: 'commit' })
      if (mobile) await page.waitForFunction(() => window.__siteBench?.homepageUsableAt)
      await page.waitForFunction(() => window.readyAt && performance.getEntriesByName('first-contentful-paint').length)
      const result = await page.evaluate(() => ({
        ready: Math.max(window.__siteBench?.homepageUsableAt || window.readyAt, performance.getEntriesByName('first-contentful-paint')[0].startTime),
        html: performance.getEntriesByType('navigation')[0].decodedBodySize,
        overflow: document.documentElement.scrollWidth - innerWidth
      }))
      assert.equal(result.overflow, 0)
      ;(samples[url] ??= []).push(result.ready)
      if (!i) console.log(url, result.html)
      await page.close()
    }
  }
  for (const [url, times] of Object.entries(samples)) {
    times.sort((a, b) => a - b)
    console.log(url, 'p50/p75/p95 ms', times[4], times[7], times[9])
  }
  if (mobile && urls.length === 2) {
    assert.ok(samples[urls[1]][7] <= samples[urls[0]][7], '新版移动首屏 p75 高于对照组')
  }
} finally {
  await browser.close()
  await Promise.all(servers.map(s => s.close()))
}
