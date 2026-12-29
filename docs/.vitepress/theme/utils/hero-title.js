import { joinUnits } from '../../typography.mjs'
import { splitWordBreaks } from './word-breaks.js'

/**
 * 首屏口号的分段：词断点（`<wbr>`）与内联贴纸（截图小卡、品牌标）合成一串 token。
 *
 * 为什么要单独一步：标题里要贴两枚小图 —— 但那条文案同时还是分享图的标题、
 * 词断点表的键、SSR 里要逐字比对的纯文字。所以**文案本身不动**，贴纸的位置
 * 单独写在 i18n 的 `home.hero.titleStickers`（贴在哪段字前面、是哪种贴纸），
 * 这里只负责把「整句 + 装饰位置」拆成模板能直接 v-for 的片段。
 *
 * 断点仍走 `splitWordBreaks`（与 WordBreaks 组件同一份规则）：贴纸正好落在一个
 * 词断点上时（「学习只需|专心」正是这种），`<wbr>` 排在贴纸前面 ——
 * 断点是词与词的交界，贴纸属于后一个词。
 *
 * token 形如：
 *   { text: '学习只需' }        —— 一段文字
 *   { br: true }                —— 这里可以断行（渲染成 <wbr>）
 *   { mark: 'shot' | 'brand' }  —— 一枚贴纸
 *
 * 锚点在文案里找不到、或出现不止一次时，那一枚直接跳过：少一张装饰图不影响读，
 * 但把标题劈错地方就整句读不通。
 *
 * 贴在哪一侧由 `side` 决定：默认贴在锚点**前面**；`side: 'after'` 贴在锚点**后面**，
 * 用于把标收在句末标点之后这类位置。
 *
 * @param {string} text      i18n 里的整句口号
 * @param {Array} stickers   [{ at: '专心', kind: 'shot' }]，见 messages/zh-CN.js
 * @param {string} locale    当前语言，交给 splitWordBreaks 决定能不能断
 * @returns {{ tokens: Array, keepAll: boolean }}
 *   keepAll：是否给标题挂 `.text-word-breaks`（没有断点就别挂 keep-all）
 */
export function heroTitleTokens(text, stickers = [], locale = '') {
  if (typeof text !== 'string' || !text) return { tokens: [], keepAll: false }

  const chars = Array.from(text)

  /* 贴纸：锚点 → 码点偏移；同一处只认第一枚，锚点不唯一就不贴 */
  const marks = new Map()
  for (const sticker of Array.isArray(stickers) ? stickers : []) {
    const at = sticker?.at
    const kind = sticker?.kind
    if (typeof at !== 'string' || !at || typeof kind !== 'string' || !kind) continue
    const from = text.indexOf(at)
    if (from < 0 || text.indexOf(at, from + at.length) >= 0) continue
    const end = from + at.length
    /* side: 'after' 贴在锚点之后（如句末标点后），默认贴在锚点之前 */
    const offset = Array.from(sticker.side === 'after' ? text.slice(0, end) : text.slice(0, from)).length
    if (!marks.has(offset)) marks.set(offset, kind)
  }

  /* 词断点：切成几片就有几个断点，落在片与片之间 */
  const pieces = splitWordBreaks(text, locale)
  const keepAll = pieces.length > 1
  const breaks = new Set()
  let walked = 0
  for (const piece of keepAll ? pieces.slice(0, -1) : []) {
    walked += Array.from(piece).length
    breaks.add(walked)
  }

  const edges = [...new Set([0, chars.length, ...breaks, ...marks.keys()])]
    .filter((at) => Number.isInteger(at) && at >= 0 && at <= chars.length)
    .sort((a, b) => a - b)

  const tokens = []
  for (let index = 0; index < edges.length; index += 1) {
    const at = edges[index]
    if (breaks.has(at)) tokens.push({ br: true })
    if (marks.has(at)) tokens.push({ mark: marks.get(at) })
    const next = edges[index + 1]
    if (next == null || next <= at) continue
    tokens.push({ text: joinUnits(chars.slice(at, next).join('')) })
  }

  return { tokens, keepAll }
}
