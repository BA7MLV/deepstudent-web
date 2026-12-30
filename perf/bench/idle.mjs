// 用法：node perf/bench/idle.mjs [旧构建目录] [新构建目录]
// 每个尺寸用新上下文，统计前 5 秒收到的响应体，含同源演示子页面，不含协议头。
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { startStaticServer } from '../../scripts/bench-site.mjs'

const targets = process.argv.slice(2)
if (!targets.length) targets.push('docs/.vitepress/dist')
const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const directory of targets) {
    const server = await startStaticServer(directory)
    try {
      for (const [width, height] of [[1360, 820], [390, 844]]) {
        const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 768 })
        await page.addInitScript(() => performance.setResourceTimingBufferSize(2000))
        await page.goto(server.origin)
        await page.waitForFunction(() => performance.now() >= 5000)
        const entries = []
        for (const frame of page.frames()) {
          entries.push(...await frame.evaluate(() => [
            ...performance.getEntriesByType('navigation'),
            ...performance.getEntriesByType('resource')
          ].map(e => ({ path: new URL(e.name).pathname, bytes: e.encodedBodySize }))))
        }
        const demos = entries.filter(e => e.path.startsWith('/demo/'))
        const bytes = entries.reduce((sum, e) => sum + e.bytes, 0)
        console.log(directory, width, { bytes, requests: entries.length, demoRequests: demos.length })
        if (directory === targets.at(-1)) {
          assert.equal(demos.length, 0, '演示不应在用户操作前启动')
          assert.ok(entries.every(e => !e.path.includes('/ScenePreview.') && !e.path.startsWith('/features/')),
            '未滚动或点击时，无需下载下方截图或预览弹窗脚本')
        }
        await page.close()
      }
    } finally {
      await server.close()
    }
  }
} finally {
  await browser.close()
}
