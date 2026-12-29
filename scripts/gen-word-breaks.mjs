#!/usr/bin/env node
/**
 * 生成 i18n 文案的词断点表（BudouX，简体 / 繁体各一份）。
 *
 * 为什么要有这一步：中文标题靠 `word-break: keep-all` 只在**词与词之间**断行，
 * 而中文没有空格，断点得先算出来（见 docs/.vitepress/typography.mjs）。
 * 标题文案全部来自 messages/*.js，是静态的 —— 在构建机上算一次、存成表，
 * 运行期只查表，浏览器里不用加载分词模型（那份模型压缩后约 30 KB）。
 *
 * 输出：docs/.vitepress/theme/utils/word-breaks-data.js
 *   形如 { 'zh-CN': { '一张学习桌面，应用并排摆开。': [2, 4, 7] }, 'zh-TW': { … } }
 *   值是「可以插 <wbr> 的码点偏移」。没有安全断点的字符串不进表。
 *
 * 用法：
 *   node scripts/gen-word-breaks.mjs           # 生成 / 覆盖
 *   node scripts/gen-word-breaks.mjs --check   # 只检查是否与文案同步（CI / npm test 用）
 */
import { readFile, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Parser, zhHansModel, zhHantModel } from 'budoux'
import { HAN, breakOffsets, isTraditional } from '../docs/.vitepress/typography.mjs'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const MESSAGES_DIR = resolve(ROOT, 'docs/.vitepress/theme/i18n/messages')
const OUTPUT = resolve(ROOT, 'docs/.vitepress/theme/utils/word-breaks-data.js')

/** 标题用不到很长的整句；超长的多半是正文，进表只是白占字节 */
const MAX_LENGTH = 40

const parsers = {
  hans: new Parser(zhHansModel),
  hant: new Parser(zhHantModel)
}

/** 词断点表的语言键 → messages 里的文件名；只有中文需要分词 */
const LOCALES = {
  'zh-CN': 'zh-CN',
  'zh-TW': 'zh-TW'
}

const collect = (value, into) => {
  if (typeof value === 'string') into.push(value)
  else if (Array.isArray(value)) value.forEach((item) => collect(item, into))
  else if (value && typeof value === 'object') Object.values(value).forEach((item) => collect(item, into))
  return into
}

/**
 * 一段文案的断点偏移。
 * 含换行的文案（首屏口号那种 `\n` 固定断行）按行分别算，行内的偏移要加上
 * 前面所有行的长度 —— 表里存的是相对整串的位置，运行期直接按码点切。
 */
export function offsetsFor(text, traditional = false) {
  const parser = parsers[traditional ? 'hant' : 'hans']
  const offsets = []
  let consumed = 0
  for (const line of text.split('\n')) {
    if (line.length > 1 && HAN.test(line)) {
      for (const at of breakOffsets(parser.parse(line))) offsets.push(consumed + at)
    }
    consumed += line.length + 1 // +1 是被 split 吃掉的那个换行
  }
  return offsets
}

async function build() {
  const table = {}
  for (const [locale, file] of Object.entries(LOCALES)) {
    let messages
    try {
      messages = (await import(`${MESSAGES_DIR}/${file}.js`)).default
    } catch {
      continue // 该语言还没有消息表
    }
    const strings = collect(messages, [])
      .filter((text) => text.length > 1 && text.length <= MAX_LENGTH && HAN.test(text))
    const entries = {}
    for (const text of new Set(strings)) {
      const offsets = offsetsFor(text, isTraditional(locale))
      if (offsets.length) entries[text] = offsets
    }
    table[locale] = entries
  }
  return table
}

const serialize = (table) => `/**
 * 词断点表 —— **由 scripts/gen-word-breaks.mjs 生成，不要手改**。
 *
 * 键是 i18n 文案原文，值是可以插 <wbr> 的码点偏移。
 * 文案改了就重跑生成脚本（npm run gen:word-breaks），tests/word-breaks.test.mjs 会检查是否同步。
 * 没有进表的字符串不是错：说明 BudouX 在那句里找不到安全的断点，整句按正常规则换行。
 */
export default ${JSON.stringify(table)}
`

const table = await build()

if (process.argv.includes('--check')) {
  const stale = await readFile(OUTPUT, 'utf-8').catch(() => '')
  const fresh = serialize(table)
  if (stale !== fresh) {
    console.error('词断点表与 i18n 文案不同步：npm run gen:word-breaks')
    process.exit(1)
  }
  console.log('词断点表已同步')
} else {
  await writeFile(OUTPUT, serialize(table), 'utf-8')
  const total = Object.values(table).reduce((sum, entries) => sum + Object.keys(entries).length, 0)
  console.log(`词断点表已写入 ${OUTPUT.replace(`${ROOT}/`, '')}：${total} 条`)
}
