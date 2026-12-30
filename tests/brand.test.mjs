import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { translationsFor } from '../docs/.vitepress/theme/i18n/routes.js'
import messages from '../docs/.vitepress/theme/i18n/messages/index.js'

const read = name => readFileSync(new URL(`../docs/${name}`, import.meta.url))
const asset = name => read(`public/brand/${name}`)
const tokens = JSON.parse(read('.vitepress/data/brand.json'))

test('品牌变量与网站、下载文件一致，深浅模式覆盖相同用途', () => {
  assert.deepEqual(JSON.parse(asset('tokens.json')), tokens)
  assert.deepEqual(Object.keys(tokens.light), Object.keys(tokens.dark))
  const [light, dark] = asset('deepstudent.css').toString().split('.dark {')
  for (const [css, group] of [[light, { ...tokens.base, ...tokens.light }], [dark, tokens.dark]]) {
    for (const [name, value] of Object.entries(group)) {
      assert.ok(css.includes(`--ds-${name}: ${value};`), name)
    }
  }
  assert.match(read('.vitepress/theme/custom.css').toString(), /@import .*brand\/deepstudent\.css/)
})

test('标志复用官网原图，组合标无字体依赖，PNG 尺寸与透明通道正确', () => {
  for (const color of ['black', 'white']) {
    const source = read(`public/logo-${color}.svg`)
    assert.deepEqual(asset(`deepstudent-mark-${color}.svg`), source)
    const lockup = asset(`deepstudent-lockup-${color}.svg`).toString()
    assert.doesNotMatch(lockup, /<(?:text|image|script)\b/)
    assert.ok(lockup.includes(source.toString().match(/<path[\s\S]+(?=<\/svg>)/)[0]))
    for (const [name, width, height] of [['mark', 1024, 1024], ['lockup', 2048, 384]]) {
      const png = asset(`deepstudent-${name}-${color}.png`)
      assert.equal(png.toString('ascii', 1, 4), 'PNG')
      assert.equal(png.readUInt32BE(16), width)
      assert.equal(png.readUInt32BE(20), height)
      assert.equal(png[25], 6, 'RGBA')
    }
  }
})

test('品牌压缩包与单独下载的文件逐项一致', () => {
  const zip = fileURLToPath(new URL('../docs/public/brand/deepstudent-brand.zip', import.meta.url))
  const files = ['tokens.json', 'deepstudent.css', 'README.txt']
  for (const variant of ['mark-black', 'mark-white', 'lockup-black', 'lockup-white']) {
    for (const ext of ['png', 'svg']) files.push(`deepstudent-${variant}.${ext}`)
  }
  for (const file of files) assert.deepEqual(execFileSync('unzip', ['-p', zip, file]), asset(file))
})

test('各语言首页的品牌资源入口对应本地化页面及完整配色表', () => {
  const routes = translationsFor('/brand')
  for (const { links, brand } of Object.values(messages)) {
    const path = `${links.home}brand`
    assert.deepEqual(translationsFor(path), routes)
    assert.ok(read(`${path.slice(1)}.md`).toString().includes(`# ${brand.title}`))
    assert.deepEqual(Object.keys(brand.colors), Object.keys(tokens.light))
  }
})

test('四语品牌页用同一份 CSS 渲染笔记预览并展示可复制代码', () => {
  const component = read('.vitepress/theme/components/BrandExample.vue').toString()
  assert.match(component, /<style scoped src="\.\/brand-example\.css">/)
  const css = read('.vitepress/theme/components/brand-example.css').toString()
  for (const [, key] of css.matchAll(/var\(--ds-([\w-]+)\)/g)) {
    assert.ok(Object.hasOwn(tokens.base, key) || Object.hasOwn(tokens.light, key), key)
  }
  for (const { links } of Object.values(messages)) {
    const page = read(`${links.home.slice(1)}brand.md`).toString()
    assert.match(page, /<BrandExample>.+<\/BrandExample>/)
    assert.ok(page.includes('<<< @/.vitepress/theme/components/brand-example.css'))
  }
})

test('四语接入提示词可单独复制，引用实际发布的品牌包和变量文件', () => {
  for (const { links } of Object.values(messages)) {
    const page = read(`${links.home.slice(1)}brand.md`).toString()
    const prompt = page.match(/\x60{3}text\n([\s\S]+?)\n\x60{3}/)?.[1]
    assert.ok(prompt, links.home)
    assert.ok(prompt.includes('https://deepstudent.cn/brand/deepstudent-brand.zip'))
    for (const file of ['deepstudent.css', 'tokens.json']) {
      assert.ok(prompt.includes(file))
      assert.ok(asset(file).length)
    }
  }
})
