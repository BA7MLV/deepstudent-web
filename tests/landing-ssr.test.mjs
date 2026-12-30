import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { compileTemplate, parse } from '@vue/compiler-sfc'

import messages from '../docs/.vitepress/theme/i18n/messages/index.js'
import { needsOpticalCenter } from '../docs/.vitepress/theme/utils/optical-center.js'

const require = createRequire(import.meta.url)
const template = (name) => {
  const filename = new URL(`../docs/.vitepress/theme/components/${name}.vue`, import.meta.url)
  const { descriptor, errors } = parse(readFileSync(filename, 'utf8'))
  assert.deepEqual(errors, [])
  const compiled = compileTemplate({
    filename: filename.pathname,
    source: descriptor.template.content,
    id: name,
    ssr: true,
    ssrCssVars: descriptor.cssVars,
    compilerOptions: { mode: 'function' },
  })
  assert.deepEqual(compiled.errors, [])
  return { descriptor, ssrRender: new Function('require', compiled.code)(require) }
}

const home = template('HomePage')
const shell = template('AppShell')
const desktop = template('DesktopDemo')
const landscape = template('DesktopLandscape')
const download = template('HomeDownload')
const emptyDecoration = { render: () => null }

/** 只渲染 AppShell，用来单独检查壳本身的 SSR 输出。 */
const shellOnly = (locale = 'zh-CN') => {
  const t = (path, params = {}) => {
    const value = path.split('.').reduce((acc, key) => acc[key], messages[locale])
    return String(value).replace(/\{(\w+)\}/g, (_, key) => params[key] ?? '')
  }
  return createSSRApp({
    ssrRender: shell.ssrRender,
    setup: () => ({
      t,
      locale,
      isDark: false,
      timedOut: false,
      mounted: false,
      measured: false,
      showFrame: false,
      loading: true,
      canEmbed: false,
      previewStatus: ''
    })
  })
}

test('landing pages keep the workbench headline and two-line lede', () => {
  assert.equal(messages['zh-CN'].home.hero.title, '学习智能体工作台')
  assert.deepEqual(messages['zh-CN'].home.hero.lede, [
    '把讲义变成笔记、练习和闪卡。',
    '开源 · 本地优先'
  ])
  assert.equal(messages['en-US'].home.hero.title, 'Study Agent Workbench')
  for (const words of Object.values(messages)) {
    assert.equal(words.home.hero.lede.length, 2, '副标固定两行')
  }
})

for (const [locale, words] of Object.entries(messages)) {
  test(`${locale} landing SSR includes visible hero, actions and an informative preview`, async () => {
    const tm = (path) => path.split('.').reduce((value, key) => value[key], words)
    const t = (path, params = {}) => tm(path).replace(/\{(\w+)\}/g, (_, key) => params[key] ?? '')
    const app = createSSRApp({
      ssrRender: home.ssrRender,
      setup: () => ({
        t, tm, locale, preview: null, canPreview: false, failedApp: null,
        tasks: words.home.desktop.tasks,
        chapters: words.home.features.scenes,
      }),
    })
    app.component('AppShell', {
      ssrRender: shell.ssrRender,
      setup: () => ({
        t,
        locale,
        isDark: false,
        timedOut: false,
        mounted: false,
        measured: false,
        showFrame: false,
        loading: true,
        canEmbed: false,
        previewStatus: '',
      }),
    })
    app.component('HomeDownload', {
      ssrRender: download.ssrRender,
      setup: () => ({
        t,
        locale,
      }),
    })
    app.component('DesktopLandscape', {
      ssrRender: landscape.ssrRender,
      setup: () => ({ t, near: false, failed: false }),
    })
    app.component('DesktopDemo', {
      ssrRender: desktop.ssrRender,
      props: ['art', 'alt'],
      setup: () => ({
        t, canEmbed: false, mounted: false, viewerOpen: false, showFrame: false,
        timedOut: false, status: '', steps: words.home.desktop.live.steps, pannable: false,
        loading: true, screenStyle: {}, openViewer: () => {},
      }),
    })
    for (const component of [
      'DownloadIcon',
      'DemoSplit',
      'FeatureShot',
      'ScenePreview',
    ]) {
      app.component(component, emptyDecoration)
    }

    // SSR runs without mount hooks: no browser frame can make the hero visible here.
    const html = await renderToString(app)
    const escapeHtml = (text) => text.replaceAll('&', '&amp;')
    assert.match(html, /<h1[^>]*>[^<]+<\/h1>/)
    assert.ok(html.includes(words.home.hero.title))
    assert.match(html, /href="\/download"/)
    // 服务端认不出设备：按钮一律指向下载页，不替用户选包、也不带 download 属性
    assert.ok(html.includes(words.home.hero.download))
    assert.doesNotMatch(html, /\sdownload="/)
    assert.equal(html.match(/href="\/download"/g)?.length, 1)
    for (const chapter of words.home.features.scenes) {
      assert.ok(html.includes(`href="${chapter.link}"`))
      assert.ok(html.includes(escapeHtml(chapter.tab)))
      assert.ok(html.includes(`src="/apps/${chapter.icon ?? chapter.app}.svg"`))
      assert.ok(readFileSync(new URL(`../docs/public/apps/${chapter.icon ?? chapter.app}.svg`, import.meta.url)).length)
      assert.ok(html.includes(escapeHtml(chapter.caption)))
    }
    for (const task of words.home.desktop.tasks) {
      assert.ok(html.includes(escapeHtml(task.text)))
      assert.ok(html.includes(`href="${task.link}"`))
    }
    const faq = html.match(/<section id="faq"[\s\S]*?<\/section>/)[0]
    const panels = [...faq.matchAll(/<details name="home-faq">([\s\S]*?)<\/details>/g)]
    assert.equal(panels.length, 6)
    assert.equal(panels.length, words.home.faq.items.length)
    words.home.faq.items.forEach(({ q, a, link, label }, index) => {
      const panel = panels[index][1]
      assert.ok(panel.includes(`<summary>${escapeHtml(q)}</summary>`))
      assert.ok(panel.includes(`<p>${escapeHtml(a)}</p>`), '在本页直接展示答案')
      assert.ok(panel.includes(`href="${link}">${escapeHtml(label)}</a>`))
    })
    assert.equal(faq.match(/<code>/g)?.length, 3)
    assert.ok(faq.includes(`href="${words.links.support}">${words.home.faq.moreLink}</a>`))
    for (const line of words.home.hero.lede) assert.ok(html.includes(escapeHtml(line)))
    assert.doesNotMatch(html, /home-download__menu/)
    assert.ok(html.includes(`href="${words.links.quickStart}"`), `缺少快速上手链接：${words.links.quickStart}`)
    assert.doesNotMatch(html, /预设演示|Scripted demo/)
    const hero = html.match(/<section class="lp-hero">[\s\S]*?<\/section>/)[0]
    const skies = [...hero.matchAll(/(?:srcset|src)="(\/img\/[^"]+\.webp)"/g)]
    assert.equal(new Set(skies.map(match => match[1])).size, 3)
    for (const [, src] of skies) assert.ok(readFileSync(new URL(`../docs/public${src}`, import.meta.url)).length)
    assert.match(hero, /class="landscape"[\s\S]*id="demo"/)
    assert.doesNotMatch(hero, /class="(?:lens|photon|disk|near-stars|middle-stars)"/)
    assert.match(html, /<\/section>\s*<div id="features"/, '演示窗之后直接展示功能')
    assert.equal(html.match(/class="chapter"/g)?.length, 6)
    assert.match(html, /id="desktop-landscape"[^>]*aria-hidden="true"/)
    assert.match(html, /loading="lazy"[^>]*src="\/demo\/wallpapers\/study-os\/mountain-mist.webp"/)
    assert.ok(html.includes(`data-text="${escapeHtml(words.home.desktop.live.hint)}"`))
    assert.match(html, /id="desktop"/)
    assert.ok(html.includes(words.home.desktop.title))
    assert.ok(html.includes(`href="${words.home.desktop.link}"`))
    assert.doesNotMatch(html, /class="desktop-actions"/)
    // 壳内先铺真实界面截图，所以首屏 HTML 里有图，而不是等 JS 再画
    const expectedPoster = locale === 'en-US' ? '/demo-poster-en.webp' : '/demo-poster.webp'
    assert.match(html, new RegExp(`<img[^>]+src="${expectedPoster.replace('.', '\\.')}"[^>]+alt="[^"]+"`))
    assert.doesNotMatch(html, /<iframe\b/)
  })
}

test('hero ships every poster variant so no layout is left without a real screenshot', async () => {
  for (const [locale, prefix] of [['zh-CN', '/demo-poster'], ['en-US', '/demo-poster-en']]) {
    const html = await renderToString(shellOnly(locale))
    for (const src of [
      `${prefix}.webp`,
      `${prefix}-dark.webp`,
      `${prefix}-mobile@3x.webp`,
      `${prefix}-mobile-dark@3x.webp`
    ]) {
      assert.ok(html.includes(src), `[${locale}] 缺少截图：${src}`)
    }
    // 深浅色各配一张，靠 prefers-color-scheme 选，不额外发请求
    assert.match(html, /media="\(prefers-color-scheme: dark\)"/)
    assert.match(html, /media="\(max-width: 767px\) and \(prefers-color-scheme: dark\)"/)
    // 截图铺在 iframe 那一块上，铺满内屏
    assert.match(html, /class="sh__poster"/)
    // 替代文字要说清这张图是什么（截图与实时演示是同一个界面）
    assert.ok(html.includes(messages[locale].appShell.posterAlt))
  }
})

test('landing visibility does not depend on mounted state or transparent window animation', () => {
  assert.doesNotMatch(home.descriptor.scriptSetup.content, /heroShown/)
  const styles = shell.descriptor.styles.map(({ content }) => content).join('\n')
  const rise = styles.match(/@keyframes sh-rise\s*\{[\s\S]*?\n\}/)?.[0] ?? ''
  assert.doesNotMatch(rise, /opacity\s*:\s*0/)
})

test('预览保留演示说明，只有明确操作才加载应用', () => {
  assert.doesNotMatch(shell.descriptor.scriptSetup.content, /afterPageLoad|observeNearViewport/)
  assert.doesNotMatch(shell.descriptor.template.content, /@pointerenter|@focusin/)
  const caption = shell.descriptor.template.content.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/)[1]
  assert.match(caption, /<button\s+v-if="canEmbed && !showFrame"[^>]*@click="startDemo\(\)"/)
  assert.match(shell.descriptor.template.content, /class="sh__tap"[^>]*@click="startDemo\(\)"/)
  assert.match(shell.descriptor.template.content, /v-if="timedOut".*?@click="startDemo\(\)"/)
  assert.match(caption, /:aria-label="t\('appShell.start'\)"/)
})

/*
 * 居中标题的视觉校正（custom.css 的 .lp-optical）：只认末尾的全角标点。
 * 判错方向很关键 —— 漏判只是校正没做，误判会把一句没有标点的标题也推歪。
 */
test('居中标题的视觉校正只认末尾的全角标点', () => {
  for (const text of ['从读到记，装进同一个窗口。', '数据默认存在本机。', '来自用它的人。']) {
    assert.equal(needsOpticalCenter(text), true, `漏判：${text}`)
  }
  // 逗号、顿号的墨迹同样偏左下，只要收尾就要校正 —— 「…就够了，」这种也认。
  assert.equal(needsOpticalCenter('只专注学习本身，'), true, '漏判（逗号收尾）')
  // 断行写在文案里（`\n` + pre-line）：末行以标点收尾，字符串末尾却是换行符。
  // 判定必须剥掉换行才认得出来 —— 手机/网课那两栏的标题都靠这一条。
  for (const text of ['电脑上整理，\n手机上接着学。', '从收资料到复习，\n每一步都有对应的应用。']) {
    assert.equal(needsOpticalCenter(text), true, `漏判（换行收尾）：${JSON.stringify(text)}`)
  }
  for (const text of [
    '常见问题',
    // 中间有换行、但末行没有标点：只剥末尾换行，不能顺手把首行也算进来
    '开放的终身学习空间\n开源、本地优先',
    // 英文收尾是半角句号，本身就窄，偏心量在半个像素以内
    'From reading to remembering, in one window.',
    // 数组（Hero 导语那种分行写法）末行不在最后一个元素里，判不准就不校正
    ['第一行，', '第二行。'],
    undefined,
    null
  ]) {
    assert.equal(needsOpticalCenter(text), false, `误判：${JSON.stringify(text)}`)
  }
})

test('both theme entry points keep unused bundled fonts out of the system-font site', () => {
  for (const file of ['index.js', 'Layout.vue']) {
    const source = readFileSync(new URL(`../docs/.vitepress/theme/${file}`, import.meta.url), 'utf8')
    assert.match(source, /from ['"]vitepress\/theme-without-fonts['"]/)
    assert.doesNotMatch(source, /from ['"]vitepress\/theme['"]/)
  }
})

test('Tailwind excludes the independently styled demo mirror from site class scanning', () => {
  const css = readFileSync(new URL('../docs/.vitepress/theme/custom.css', import.meta.url), 'utf8')
  assert.match(css, /@source not ['"]\.\.\/\.\.\/public\/demo['"];?/)
})
