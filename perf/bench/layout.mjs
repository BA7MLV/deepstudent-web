import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { startStaticServer } from '../../scripts/bench-site.mjs'

// 服务端和交互就绪的页面都检查，防止脚本挂载后新增的控件绕过文案预算。
const server = await startStaticServer(process.argv[2] || 'docs/.vitepress/dist')
const browser = await chromium.launch({ channel: 'chrome' })
const sizes = [
  [240,320], [240,460], [280,640], [320,480], [375,667], [390,844], [430,932], [540,720],
  [260,360], [279,360], [281,420], [300,640], [344,641], [345,375], [346,375], [360,640],
  [399,800], [400,800], [420,360], [421,360], [480,320], [512,640], [568,320], [639,641], [640,320], [812,375],
  [620,360], [639,640], [640,570], [667,375], [767,420], [768,610], [859,680],
  [767,540], [768,540], [819,375], [859,390], [860,390], [900,540], [940,719], [941,720],
  [1023,768], [1024,680], [1099,540], [1100,540], [1280,720], [1599,900], [1600,900], [1920,1080],
  [860,650], [960,540], [1024,600], [1360,820], [1440,600], [1920,720], [2560,1080], [3440,1440]
]
try {
  // FAQ 与六卡画廊分别检查，原正文预算中扣除旧版三张卡的标题。
  for (const [path, totalLimit, visibleLimit] of [
    ['/', 140 - 62 - 12, 83 - 10 - 12],
    ['/en/', 306 - 123 - 29, 198 - 21 - 29]
  ]) {
    for (const javaScriptEnabled of [false, true]) {
      const page = await browser.newPage({ javaScriptEnabled, viewport: { width: 1360, height: 820 } })
      await page.goto(server.origin + path)
      if (javaScriptEnabled) await page.waitForSelector('.desktop-actions button')
      const mode = javaScriptEnabled ? 'interactive' : 'SSR'
      const count = await page.locator('.home-apple').evaluate(el => {
        const faq = el.querySelector('#faq')
        const gallery = el.querySelector('#features')
        const length = text => text.replace(/\s/g, '').length
        return {
          total: length(el.textContent) - length(faq.textContent) - length(gallery.textContent),
          visible: length(el.innerText) - length(faq.innerText) - length(gallery.innerText),
          captions: [...gallery.querySelectorAll('.chapter p')].map(p => length(p.textContent)),
          questions: faq.querySelectorAll('summary').length,
          answers: faq.querySelectorAll('details:not([open]) .faq-answer p').length
        }
      })
      console.log(path, mode, count)
      assert.ok(count.total <= totalLimit, 'FAQ 以外的正文超出预算')
      assert.ok(count.visible <= visibleLimit, 'FAQ 以外的默认可见正文超出预算')
      assert.equal(count.captions.length, 6)
      assert.ok(count.captions.every(n => n > 0 && n <= (path === '/' ? 20 : 45)))
      assert.equal(count.questions, 6)
      assert.equal(count.answers, count.questions, '每个问题都应有默认折叠的完整答案')
      // 原地展开最长的目录列表，保留页首位置以便同时测量首屏。
      await page.locator('#faq details:has(.faq-folders)').evaluate(el => { el.open = true })
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height })
        const issues = await page.evaluate(async enabled => {
          if (enabled) await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
          const rect = selector => document.querySelector(selector).getBoundingClientRect()
          const problems = []
          if (document.documentElement.scrollWidth > innerWidth) problems.push('页面溢出')
          for (const field of document.querySelectorAll('.faq-folders dd')) {
            if (!field.offsetWidth || field.scrollWidth > field.clientWidth + 1) {
              problems.push('数据目录被隐藏或溢出')
            }
          }
          if (rect('h1').top < rect('.SNav').bottom) problems.push('标题被顶栏遮挡')
          if (rect('.lp-hero__actions').bottom > innerHeight) problems.push('入口超出首屏')
          if (innerWidth >= 768 && rect('.lp-hero__demo').height + rect('.SNav').bottom > innerHeight + 1) {
            problems.push('桌面演示无法在顶栏下完整显示')
          }
          if (rect('.sh__window').top > innerHeight - 48) problems.push('首屏看不到演示')
          for (const el of document.querySelectorAll('.journey :is(h1, h2, a, summary, button), .SNav a')) {
            const bounds = el.getBoundingClientRect()
            if (!el.closest('.gallery-track') && bounds.width && (bounds.left < -1 || bounds.right > innerWidth + 1)) {
              problems.push('控件越界 ' + el.className)
            }
          }
          const gap = rect('#features').top - rect('.lp-hero__demo').bottom
          if (gap < 0 || gap > 100) problems.push('演示与功能入口间距异常')
          const sky = rect('.landscape')
          if (innerWidth >= 640 && (sky.right < innerWidth - 1 || sky.width < innerWidth * .45)) {
            problems.push('星云未铺满首屏右侧')
          }
          const shots = [...document.querySelectorAll('.chapter-shot')].filter(el => el.offsetHeight)
          if (shots.length !== 6) problems.push('功能截图数量不符')
          if (rect('.chapter').width > rect('.gallery-window').width) problems.push('卡片超出画廊')
          if (document.querySelector('#features.is-pinned') && (innerHeight < 560 || innerWidth < 768)) {
            problems.push('窄屏或短屏仍固定画廊')
          }
          return problems
        }, javaScriptEnabled)
        assert.deepEqual(issues, [], `${path} ${width}×${height}: ${issues.join(', ')}`)
      }
      console.log(path, mode, sizes.length, 'sizes passed')
      await page.close()
    }
  }
} finally {
  await browser.close()
  await server.close()
}
