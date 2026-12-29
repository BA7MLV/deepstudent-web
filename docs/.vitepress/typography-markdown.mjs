/**
 * 中文标题的词断点（BudouX）与正文段落的整字行宽，都在 markdown 渲染期一次做完。
 *
 * 为什么放在构建期，而不是运行期：
 *   · 文档页的标题是静态文案，写完就不变 —— 没必要让每个访客下载分词模型、
 *     再在浏览器里把同一段文字算一遍；
 *   · 静态产物里直接带 <wbr>，爬虫、阅读模式、禁 JS 的环境拿到的也是能正确断行的标题；
 *   · 简体 + 繁体两份分词模型留在构建机里，不进客户端包。
 *
 * 运行期只剩一处用 BudouX：主题组件的 i18n 文案。词断点表由
 * scripts/gen-word-breaks.mjs 在构建前生成，运行期只查表（theme/utils/word-breaks.js）。
 *
 * 不做的事：
 *   · 不给正文插 <wbr>。正文每个字都能断，插了只是把 HTML 撑大；
 *     而 keep-all 会把长段落变成一堆换行点，两端对齐的空隙反而更难看。
 *   · 不把 <wbr> 插进行内代码 / 链接文字里 —— 会和语法高亮、链接下划线打架。
 *   · 不碰引用块：整段引言本来就短，按正文那套两端对齐会把它读成一块被撑开的墙。
 */
import { Parser, zhHansModel, zhHantModel } from 'budoux'
import { HAN, breakOffsets } from './typography.mjs'

const parsers = {
  hans: new Parser(zhHansModel),
  hant: new Parser(zhHantModel)
}

/** 只有「有汉字、不含换行」的纯文本才值得分词；单字或整串标点直接跳过 */
const splittable = (text) =>
  typeof text === 'string' && text.length > 1 && HAN.test(text) && !text.includes('\n')

/**
 * 给一段纯文本插 <wbr>，返回 HTML 片段。不含汉字、或没有安全的断点时原样返回。
 *
 * @param {string} text 纯文本（不能带标签）
 * @param {{ traditional?: boolean }} [options]
 */
export function withWordBreaks(text, { traditional = false } = {}) {
  if (!splittable(text) || text.includes('<')) return text
  const offsets = breakOffsets(parsers[traditional ? 'hant' : 'hans'].parse(text))
  if (!offsets.length) return text
  const points = Array.from(text)
  let out = ''
  let from = 0
  for (const at of offsets) {
    out += `${points.slice(from, at).join('')}<wbr>`
    from = at
  }
  return out + points.slice(from).join('')
}

/**
 * 只改 text token，不重建整段 HTML：行内代码、粗体、链接都是独立 token，
 * 改动落不到它们身上。
 *
 * @returns {boolean} 是否真的插了断点
 */
function splitInlineToken(inline) {
  if (!inline?.children?.length) return false
  const next = []
  let inserted = false
  for (const child of inline.children) {
    if (child.type !== 'text') {
      next.push(child)
      continue
    }
    const marked = withWordBreaks(child.content)
    if (marked === child.content) {
      next.push(child)
      continue
    }
    marked.split('<wbr>').forEach((piece, index) => {
      if (!piece) return
      if (index > 0) {
        next.push({ ...child, type: 'html_inline', content: '<wbr>', children: undefined })
      }
      next.push({ ...child, content: piece, children: undefined })
    })
    inserted = true
  }
  if (inserted) inline.children = next
  return inserted
}

/** 当前 token 是不是夹在 <blockquote> 里（往前扫到配对的 open） */
function insideBlockquote(tokens, index) {
  let depth = 0
  for (let at = index; at >= 0; at -= 1) {
    const type = tokens[at].type
    if (type === 'blockquote_close') depth += 1
    else if (type === 'blockquote_open') {
      if (depth === 0) return true
      depth -= 1
    }
  }
  return false
}

/**
 * 正文段落要不要两端对齐。
 *
 * 三条硬门槛，任一不满足就不加 —— 两端对齐只有「一行字够多」时才划算：
 *   1. 这一段本身是中文（没有汉字就没有两端对齐的必要）；
 *   2. 汉字至少 30 个：短段一两行就读完了，撑开的空隙比省下的毛边更显眼；
 *   3. 西文不超过汉字的 0.6 倍：西文一多，两端对齐只能去拉单词之间的空格，
 *      行里会出现一道道宽窄不一的沟。
 *
 * 软换行（markdown 里一段被折成多行）不算「不是一段」—— 渲染出来仍是同一段，
 * 只是中间那些换行变成一个空格，所以这里的判断允许 `\n`。
 * （词断点那边相反：跨行的文案要按行分别分词，见 typography.mjs。）
 */
export function shouldJustify(text) {
  if (typeof text !== 'string' || !HAN.test(text)) return false
  const han = (text.match(/\p{Script=Han}/gu) ?? []).length
  if (han < 30) return false
  const latin = (text.match(/[\p{Script=Latin}\p{N}]/gu) ?? []).length
  return latin <= han * 0.6
}

/**
 * markdown-it 插件。
 *
 * 1. 中文标题（h1–h3）插入 BudouX 断点，并挂上 `.text-word-breaks` ——
 *    CSS 里只有带这个类、且 `:lang(zh)` 时才打开 `keep-all`，
 *    没有断点的标题绝不会变成一整块不可断的长词。
 * 2. 够长的中文正文段落挂 `.text-prose-cjk`（两端对齐 + 整字行宽）。
 */
export function typographyMarkdown(md) {
  const tokenHtml = (tokens, index) => md.renderer.renderToken(tokens, index, {})

  md.renderer.rules.heading_open = (tokens, index) => {
    const open = tokens[index]
    if (/^h[1-3]$/.test(open.tag)) {
      const inline = tokens[index + 1]
      if (inline?.type === 'inline' && splitInlineToken(inline)) {
        open.attrJoin('class', 'text-word-breaks')
      }
    }
    return tokenHtml(tokens, index)
  }

  md.renderer.rules.paragraph_open = (tokens, index) => {
    const open = tokens[index]
    const inline = tokens[index + 1]
    if (
      inline?.type === 'inline' &&
      !insideBlockquote(tokens, index) &&
      shouldJustify(inline.content)
    ) {
      open.attrJoin('class', 'text-prose-cjk')
    }
    return tokenHtml(tokens, index)
  }
}
