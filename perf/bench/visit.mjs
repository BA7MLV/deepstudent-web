import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const browser = await chromium.launch({ channel: 'chrome' })
const url = process.argv[2] || 'http://127.0.0.1:4383'
try {
  // 正反方向均按实际溢出量 1:1 横移，短屏、手机和减少动态效果使用原生横滑。
  for (const [width, height, reducedMotion, pinned, fallback] of [
    [1360, 820, 'no-preference', true], [1024, 600, 'no-preference', true, true],
    [1360, 820, 'reduce', false], [390, 844, 'no-preference', false],
    [844, 390, 'no-preference', false]
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion })
    if (fallback) await page.addInitScript(() => {
      const supports = CSS.supports.bind(CSS)
      CSS.supports = (...args) => args[0] !== 'animation-timeline: view()' && supports(...args)
    })
    await page.goto(url + '/#features')
    await page.waitForSelector('.chapter .preview-link')
    const result = await page.evaluate(async () => {
      const section = document.querySelector('#features')
      const view = section.querySelector('.gallery-window')
      const row = section.querySelector('.gallery-track')
      const top = parseFloat(getComputedStyle(section).scrollMarginTop)
      const start = scrollY + section.getBoundingClientRect().top - top
      const length = row.offsetWidth - view.clientWidth
      const samples = []
      const fixed = section.classList.contains('is-pinned')
      if (fixed) {
        for (const p of [0, .5, 1, .25, 0]) {
          scrollTo({ top: start + length * p, behavior: 'instant' })
          for (let i = 0; i < 4; i++) await new Promise(requestAnimationFrame)
          const rect = row.getBoundingClientRect()
          samples.push({
            error: Math.abs(view.getBoundingClientRect().left - rect.left - length * p),
            fits: rect.top >= top && rect.bottom <= innerHeight
          })
        }
      }
      return { fixed, length, samples, snap: getComputedStyle(view).scrollSnapType }
    })
    assert.equal(result.fixed, pinned)
    assert.ok(result.length > 0)
    if (pinned) assert.ok(result.samples.every(({ error, fits }) => error <= 2 && fits))
    else assert.equal(result.snap, 'x mandatory')
    if (fallback) assert.equal(await page.locator('#features.has-timeline').count(), 0)
    await page.locator('.chapter a').first().focus()
    for (let i = 1; i < 6; i++) {
      await page.keyboard.press('Tab')
      await page.waitForFunction(i => {
        const card = document.querySelectorAll('.chapter')[i]
        const view = document.querySelector('.gallery-window').getBoundingClientRect()
        const bounds = card.getBoundingClientRect()
        return card.contains(document.activeElement) &&
          bounds.left >= view.left - 1 && bounds.right <= view.right + 1
      }, i, { timeout: 2000 })
    }
    await page.close()
  }

  for (const [width, height, path, dark] of [[1360,820,'/',false],[390,844,'/',true],[320,568,'/',false],[820,900,'/en/',false],[860,800,'/en/',true]]) {
    const touch = width < 768
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, colorScheme: dark ? 'dark' : 'light' })
    const errors = []
    page.on('pageerror', e => { console.error(e.message); errors.push(e.message) })
    page.on('console', m => { if (/hydration/i.test(m.text())) errors.push(m.text()) })
    const demoRequests = []
    page.on('request', req => {
      if (new URL(req.url()).pathname.startsWith('/demo/')) demoRequests.push(req.url())
    })
    await page.goto(url + path, { waitUntil: 'domcontentloaded' })
    await page.waitForSelector('.chapter .preview-link')
    await page.waitForFunction(dark => document.querySelector('.sh__poster img')?.currentSrc.includes('dark') === dark, dark)
    await page.evaluate(() => document.querySelector('.landscape img').decode())
    await page.evaluate(() => Promise.all(document.querySelector('.landscape')
      .getAnimations({ subtree: true }).map(animation => animation.finished)))
    assert.equal(await page.locator('a[href="/download"]').count(), 1)
    const capture = async label => {
      await page.screenshot({ path: `test-results/journey/${width}-${label}.png` })
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0)
    }
    await capture('home')
    const cta = page.locator('.get-app').first()
    const box = await cta.boundingBox()
    console.log(width, 'CTA bottom', box.y + box.height)
    assert.ok(box.y + box.height <= height)
    assert.equal(await cta.getAttribute('href'), '/download')
    assert.equal(await page.locator('header .LangSelect').count(), 0)
    assert.equal(await page.locator('footer .LangSelect').count(), 1)
    const previews = page.locator('.chapter-shot:visible')
    assert.equal(await previews.count(), 6)
    assert.ok(await previews.evaluateAll(shots => shots.every(s => s.offsetHeight > 150)),
      '懒加载图片应在跳转之前预留高度')
    const demo = await page.locator('.sh__window').boundingBox()
    assert.ok(demo.y < height - 60, '首屏应露出演示内容')
    const control = page.locator('.sh__touch button').first()
    await control.focus()
    if (!touch) await page.mouse.move(demo.x + demo.width / 2, demo.y + 30)
    assert.deepEqual(demoRequests, [], '滚动、聚焦和悬停都不应自动启动演示')
    const topBefore = await page.evaluate(() => scrollY)
    if (touch) await control.tap()
    else await control.press('Enter')
    await page.waitForSelector('.sh__frame')
    await page.waitForSelector('.sh__poster', { state: 'detached' })
    assert.equal(await page.evaluate(() => scrollY), topBefore, '演示启动不应强制滚动页面')
    assert.equal((await page.locator('.sh__window').boundingBox()).y, demo.y, '演示接管预览时应保持原位')
    await capture('live')
    if (width === 1360) {
      await page.mouse.move(710, 690)
      await page.mouse.wheel(0, 530)
      await page.waitForFunction(() => scrollY > 0, null, { timeout: 2500 })
      await page.emulateMedia({ colorScheme: 'dark' })
      await page.waitForSelector('.sh__frame[src*="theme=dark"]')
      await page.waitForSelector('.sh__poster', { state: 'detached' })
      await page.setViewportSize({ width: 767, height })
      await page.waitForSelector('.sh__frame', { state: 'detached' })
      await page.emulateMedia({ colorScheme: 'light' })
      await page.setViewportSize({ width, height })
      assert.equal(await page.locator('.sh__frame').count(), 0)
      await page.locator('.sh__tap').click()
      await page.waitForSelector('.sh__frame[src*="theme=light"]')
      await page.waitForSelector('.sh__poster', { state: 'detached' })
    }
    // 演示运行时启动按钮已退场，直接从演示进入下方的功能区。
    assert.equal(await control.count(), 0)
    assert.equal(await page.locator('.sh__tap').count(), 0)
    for (const hash of ['#desktop', '#features']) {
      const menu = page.locator('.SNav__burger')
      if (await menu.isVisible()) await menu.click()
      await page.locator(`.SNav a[href="${hash}"]:visible`).click()
      await page.waitForFunction(hash => {
        const heading = document.querySelector(`${hash} h2`).getBoundingClientRect()
        const nav = document.querySelector('.SNav').getBoundingClientRect()
        return location.hash === hash && heading.top >= nav.bottom && heading.bottom < innerHeight
      }, hash, { timeout: 4000 })
      if (hash === '#desktop') {
        await page.waitForFunction(() => [...document.querySelectorAll('.dd__preview img')]
          .some(img => img.offsetHeight && img.naturalWidth))
        await capture('anchor')
        assert.ok((await page.locator('.dd__preview').boundingBox()).y < height - 60)
      }
    }
    await page.waitForFunction(() => [...document.querySelectorAll('.chapter-shot .fs__img')]
      .some(img => img.offsetHeight > 0 && img.naturalWidth > 0))
    // 打开前不下载单应用。即使海报失败，每次切换也应直接进入可操作的应用。
    const appRequests = () => demoRequests.filter(url => new URL(url).pathname === '/demo/app.html')
    assert.equal(appRequests().length, 0)
    if (width === 390) await page.route('**/img/user-guide/**', route => route.abort())
    for (const group of ['.chapter', '.tasks']) {
      const links = page.locator(group + ' .preview-link')
      await links.first().click()
      await page.waitForSelector('.scene-preview[open]')
      const count = await links.count()
      for (let i = 0; i < count; i++) {
        await page.locator('.scene-options button').nth(i).click()
        await page.waitForSelector('.scene-stage iframe:not([inert])')
        await page.waitForSelector('.scene-stage picture', { state: 'detached' })
        const stage = await page.locator('.scene-stage').boundingBox()
        const notes = await page.locator('.scene-preview .demo-notes').boundingBox()
        if (width > 900) assert.ok(stage.x + stage.width <= notes.x)
        else assert.ok(stage.y + stage.height <= notes.y)
        const href = await links.nth(i).getAttribute('href')
        assert.equal(await page.locator('.scene-preview .scene-footer a').getAttribute('href'), href)
        assert.equal(href.startsWith('/en/'), path === '/en/')
        if (group === '.chapter' && i === 4 && width === 390) {
          const card = page.frameLocator('.scene-stage iframe')
          await card.getByRole('button', { name: '开始复习' }).first().tap()
          await page.locator('.scene-preview .demo-toggle').tap()
          await card.getByText('显示答案', { exact: true }).first().tap()
          await page.locator('.scene-preview .demo-toggle').tap()
          await page.waitForSelector('.scene-preview .demo-notes')
        }
      }
      await page.keyboard.press('Escape')
      await page.waitForSelector('.scene-preview', { state: 'detached' })
      assert.ok(await links.first().evaluate(el => el === document.activeElement))
    }
    assert.deepEqual(appRequests().map(src => new URL(src).searchParams.get('app')), [
      'chat', 'mindmap', 'question-bank', 'anki', 'flashcards', 'reading-translation',
      'reading-translation', 'media', 'question-bank'
    ])
    if (width === 390) await page.unroute('**/img/user-guide/**')
    const questions = page.locator('#faq summary')
    assert.equal(await questions.count(), 6)
    for (const question of await questions.all()) {
      if (touch) await question.tap()
      else await question.press('Enter')
      assert.equal(await page.locator('#faq details[open]').count(), 1)
      assert.ok(await question.evaluate(el => el.parentElement.open))
      await page.waitForFunction(() => {
        const question = document.querySelector('#faq details[open] summary').getBoundingClientRect()
        return question.top >= document.querySelector('.SNav').getBoundingClientRect().bottom &&
          question.bottom <= innerHeight
      }, null, { timeout: 2000 })
      assert.ok(await page.locator('#faq details[open] .faq-answer a').isVisible())
      assert.equal(page.url(), url + path + '#features', '展开答案应留在原页')
    }
    await questions.last().press('Space')
    assert.equal(await page.locator('#faq details[open]').count(), 0)
    assert.equal(await page.locator('.dd__frame').count(), 0)
    const opener = page.locator('.desktop-actions button')
    assert.ok(await opener.isVisible())
    assert.ok((await opener.innerText()).trim(), '桌面入口需有可见的操作文案')
    await opener.click()
    await page.waitForSelector('dialog.dd-viewer[open]')
    await page.waitForSelector('.dd__frame')
    await page.waitForSelector('.dd__poster', { state: 'detached' })
    const apps = page.frameLocator('.dd__frame').locator('.wb-window')
    await apps.first().waitFor()
    assert.ok(await apps.count() >= 2)
    if (width >= 1024) {
      await capture('desktop')
      const startX = await apps.first().evaluate(el => el.getBoundingClientRect().x)
      const first = await apps.first().boundingBox()
      await page.mouse.move(first.x + 180, first.y + 15)
      await page.mouse.down()
      await page.mouse.move(first.x + 250, first.y + 40, { steps: 8 })
      await page.mouse.up()
      await page.waitForFunction(x => {
        const app = document.querySelector('.dd__frame').contentDocument.querySelector('.wb-window')
        return app.getBoundingClientRect().x > x
      }, startX + 10, { timeout: 3000 })
      await page.keyboard.press('Escape')
    } else {
      if (touch) {
        await page.getByRole('button', { name: '向右查看桌面' }).tap()
        await page.waitForFunction(() => document.querySelector('.dd-viewer__scroll').scrollLeft > 100)
      }
      await capture('desktop')
      await page.locator('.dd-viewer .demo-close').click()
    }
    await page.waitForSelector('dialog.dd-viewer[open], .dd__frame', { state: 'detached' })
    assert.ok(await opener.evaluate(el => el === document.activeElement))
    if (width === 1360) {
      await page.locator('.dd__preview').click()
      const original = await page.waitForSelector('.dd__frame')
      await page.setViewportSize({ width: 820, height })
      await page.locator('.dd-viewer .demo-toggle').click()
      assert.ok(await original.evaluate(el => el.isConnected))
      await page.locator('.dd-viewer .demo-close').click()
      await page.waitForSelector('dialog.dd-viewer[open], .dd__frame', { state: 'detached' })
      await page.setViewportSize({ width, height })
    }
    if (touch) {
      await page.locator('.lp-footer__item--has-qr > a').first().tap()
      await page.waitForFunction(() => document.querySelector('.is-open .lp-qr__img')?.naturalWidth)
      const card = await page.locator('.is-open .lp-qr__card').boundingBox()
      assert.ok(card.x >= 0 && card.y >= 0 && card.x + card.width <= width && card.y + card.height <= height)
      await page.keyboard.press('Escape')
    }
    await page.locator('footer .LangSelect__button').click()
    await page.waitForSelector('.LangSelect__menu')
    await capture('footer')
    await page.locator('.LangSelect__item:not(.is-selected)').click()
    await page.waitForURL(url + (path === '/' ? '/en/' : '/') + '#features')
    await page.waitForSelector('.chapter .preview-link')
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await cta.click()
    await page.waitForSelector('.release-switch')
    await capture('download')
    const currentChapter = page.locator('.VPSidebar .is-active a[href="/download"]')
    if (width < 960) await page.locator('.VPLocalNav .menu').click()
    await currentChapter.click({ trial: true, timeout: 3000 })
    assert.equal(await currentChapter.innerText(), '下载与安装')
    if (width < 960) await page.locator('.VPBackdrop').click({ position: { x: width - 8, y: 200 }, timeout: 3000 })
    let previous = await page.locator('.dl-version strong').first().innerText()
    for (const name of ['测试版', '稳定版']) {
      await page.getByRole('button', { name, exact: true }).click()
      await capture(name)
      const tag = await page.locator('.dl-version strong').first().innerText()
      assert.notEqual(tag, previous)
      previous = tag
      const hrefs = await page.locator('.dl-row a').evaluateAll(links => links.map(a => a.href))
      console.log(width, tag, hrefs.length)
      assert.ok(hrefs.length && hrefs.every(href => href.includes(`/${tag}/`)))
    }
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally { await browser.close() }
