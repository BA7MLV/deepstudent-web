/**
 * CSS 侧的排版规则必须真的落地（不只是写在注释里）。
 *
 * 这些规则都是「浏览器不认识就忽略」的增量增强，所以拼错一个属性名
 * 页面不会报错、也不会变红，只会悄悄退回旧排版。测试盯的是三件事：
 *   1. 每条必需的属性都在全局层；
 *   2. 中文规则都带 `:lang(zh)`，英文页不受影响；
 *   3. 全站没有 `line-break: anywhere` / `word-break: break-all`
 *      （它们会关掉浏览器的避头尾规则）。
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(fileURLToPath(new URL('../', import.meta.url)))
const css = readFileSync(join(ROOT, 'docs/.vitepress/theme/custom.css'), 'utf8')

/** 去掉注释再断言，免得注释里的示例被当成真规则 */
const ruleText = css.replace(/\/\*[\s\S]*?\*\//g, '')

const has = (pattern) => assert.match(ruleText, pattern)

test('全局层有 heading 的 balance 与正文的 pretty', () => {
  has(/:where\([^)]*h1[^)]*h2[^)]*h3[^)]*\)\s*\{\s*text-wrap:\s*balance/)
  has(/:where\(p,\s*li,[^)]*\)\s*\{\s*text-wrap:\s*pretty/)
})

test('会变的数字用 tabular-nums，但正文不在此列', () => {
  has(/font-variant-numeric:\s*tabular-nums/)
  // 正文段落不该拿等宽数字：比例数字在行文里更好读
  const numericRule = ruleText.match(/[^{}]*\{[^}]*font-variant-numeric:\s*tabular-nums[^}]*\}/)?.[0] ?? ''
  assert.doesNotMatch(numericRule, /(^|[\s,(])p(?:[\s,)]|$)/, '正文 p 不该等宽数字')
})

test('按钮标签不折行，且在一排里不参与压缩', () => {
  has(/white-space:\s*nowrap/)
  has(/flex-shrink:\s*0/)
})

test('截断是一对类：容器 min-width: 0，文字 overflow + 省略号', () => {
  has(/\.text-truncate-item\s*\{\s*min-width:\s*0;/)
  has(/\.text-truncate\s*\{[^}]*overflow:\s*hidden;[^}]*white-space:\s*nowrap;[^}]*text-overflow:\s*ellipsis;/)
})

test('中文正文两端对齐 + 整字行宽，且有窄栏护栏', () => {
  has(/p\.text-prose-cjk:lang\(zh\)\s*\{[^}]*text-align:\s*justify/)
  // 整字行宽：max-inline-size 用 round(down, 100%, 1em)，不是随便一个小数
  has(/max-inline-size:\s*min\(26em,\s*round\(down,\s*100%,\s*1em\)\)/)
  // 窄栏（每行不足 15 字）不许两端对齐
  has(/@container doc-typography \(min-width:\s*15em\)/)
})

test('中文规则都挂在 :lang(zh) 上，英文页不受影响', () => {
  for (const prop of ['text-autospace', 'text-spacing-trim']) {
    const blocks = [...ruleText.matchAll(new RegExp(`[^{}]*\\{[^}]*${prop}[^}]*\\}`, 'g'))]
      .map((match) => match[0])
    assert.ok(blocks.length > 0, `找不到 ${prop}`)
    for (const block of blocks) {
      const selector = block.slice(0, block.indexOf('{'))
      // 要么带 :lang(zh)，要么是明确的排除规则（no-autospace 给非中文 / 代码）
      assert.ok(
        /:lang\(zh\)/.test(selector) || /not\(:lang\(zh\)\)/.test(selector),
        `${prop} 的规则没有语言开关：${selector.trim()}`
      )
    }
  }
})

test('词断点类开着 keep-all，但只在有断点的元素上', () => {
  has(/\.text-word-breaks:lang\(zh\)\s*\{[^}]*word-break:\s*keep-all;[^}]*overflow-wrap:\s*anywhere;/)
})

test('全站没有 line-break: anywhere / word-break: break-all（会关掉避头尾）', () => {
  const offenders = []
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'demo') continue
      const path = join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(path)
        continue
      }
      if (!/\.(css|vue|js|mjs|md)$/.test(entry.name)) continue
      const source = readFileSync(path, 'utf8')
        // 注释里会引用这两个属性名来说明「不要用」，比对前先剥掉
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/(^|[^:])\/\/[^\n]*/g, '$1')
      if (/line-break:\s*anywhere/.test(source) || /word-break:\s*break-all/.test(source)) {
        offenders.push(path.replace(`${ROOT}/`, ''))
      }
    }
  }
  for (const dir of ['docs/.vitepress/theme', 'docs']) {
    walk(join(ROOT, dir))
  }
  assert.deepEqual([...new Set(offenders)], [], '这些文件用了会关掉避头尾的属性')
})
