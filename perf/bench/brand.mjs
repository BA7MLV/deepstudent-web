// 在本地构建预览上运行 node perf/bench/brand.mjs http://127.0.0.1:4173
import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'

const origin = process.argv[2] || 'http://127.0.0.1:4173'
const widths = [2560, 1280, 1024, 861, 860, 821, 820, 768, 721, 720, 480, 390, 320, 280]
// 改版前的正文字符数，含提示词、折叠内容，不计空白、控件、色值表和 CSS 示例。
const baseline = { '/brand': 947, '/en/brand': 2161, '/ja/brand': 1349, '/zh-tw/brand': 968 }

const browser = await chromium.launch({ channel: 'chrome' })
try {
  for (const [path, original] of Object.entries(baseline)) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
    await page.goto(new URL(path, origin).href)
    const kit = page.locator('.brand-kit')
    await kit.locator('#logos summary').press('Enter')
    await kit.locator('#manual summary').press('Space')
    assert.equal(await kit.locator('details[open]').count(), 2)
    const metrics = await kit.evaluate(main => {
      const copy = main.cloneNode(true)
      copy.querySelectorAll('.brand-logos,.palette,button,.brand-download,#manual .vp-doc,.lang')
        .forEach(node => node.remove())
      const resources = performance.getEntriesByType('resource')
      return {
        copy: copy.textContent.replace(/\s/g, '').length,
        nodes: main.querySelectorAll('*').length,
        bytes: resources.reduce((sum, item) => sum + item.decodedBodySize,
          performance.getEntriesByType('navigation')[0].decodedBodySize)
      }
    })
    console.log(path, metrics)
    assert.ok(metrics.copy <= original / 2, path + ' 文案超过原长度的一半')
    for (const width of widths) {
      await page.setViewportSize({ width, height: 740 })
      const issues = await kit.evaluate(main => {
        const problems = []
        if (document.documentElement.scrollWidth > innerWidth) problems.push('页面溢出')
        for (const el of main.querySelectorAll('button,figcaption,pre,.palette,.brand-section')) {
          if (el.scrollWidth > el.clientWidth + 1) problems.push(el.tagName + ' 溢出')
        }
        for (const role of main.querySelectorAll('.role')) {
          const [name, light, dark] = Array.from(role.children, el => el.getBoundingClientRect())
          const aligned = innerWidth > 820
            ? name.x === light.x && light.x === dark.x && name.bottom <= light.y && light.bottom <= dark.y
            : name.right <= light.x && light.right <= dark.x && light.y === dark.y &&
              Math.abs(name.y + name.height / 2 - light.y - light.height / 2) < 1
          if (!aligned) {
            problems.push('配色错位')
          }
        }
        return problems
      })
      assert.deepEqual(issues, [], path + ' @ ' + width)
    }
    await page.close()
  }
} finally {
  await browser.close()
}
