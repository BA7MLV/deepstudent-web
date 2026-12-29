/**
 * 排版用的纯文本工具：只改「在哪儿能断开」「哪些两个字符要粘住」，
 * 不碰文案本身。
 *
 * 为什么单独一个文件：构建期（markdown-it 插件、生成词断点表）与运行期
 * （组件、i18n 取词）都要用同一套规则。放两处就会有一天两边不一致。
 * 这个文件不依赖 Vue / VitePress，测试可以直接 import。
 */

/**
 * 允许被 U+00A0 粘住的「数字 + 单位」。
 *
 * 只收真正会被读成一体的单位：体积、时长、频率、长度、质量、百分比与角度。
 * 刻意不收「个 / 项 / 张」这类量词 —— 量词在中文里断行是正常的，
 * 粘住反而让一行的字距被撑开（见 custom.css 里 text-autospace 那段）。
 */
/** 以西文字母收尾的单位：后面还得跟一个词边界，否则「MB」会匹配到「MBps」这类更长单位里 */
const LATIN_UNITS = [
  'KiB', 'MiB', 'GiB', 'TiB', 'KB', 'MB', 'GB', 'TB', 'B',
  'ms', 'fps', 'px', 'GHz', 'MHz', 'kHz', 'Hz',
  'mm', 'cm', 'km', 'mg', 'kg', '°C', '°F'
].join('|')

/** 以汉字收尾的单位没有词边界可用，单独列一份 */
const HAN_UNITS = ['秒', '分钟', '小时', '天', '位'].join('|')

/** 「8 秒」「220.6 MB」：数字与单位的空隙换成不换行空格，不让它们分到两行 */
const NUMBER_UNIT = new RegExp(`(\\d) (?=(?:${LATIN_UNITS})\\b|(?:${HAN_UNITS}))`, 'gu')

/**
 * 「——被翻开」这类破折号 + 名字：破折号不许留在行末、名字跑到下一行。
 * 只管全角破折号后面紧跟汉字或大写字母的情形；英文里「— and」本来就可以断。
 *
 * 两种写法分开处理：
 *   · 中间已有空格 → 换成 U+00A0（同样的宽度，但不再可断）；
 *   · 中间本来没有空格 → 插 U+2060 WORD JOINER。这里**不能**用 U+00A0，
 *     那会凭空多出半个字宽的空格，文案就变样了；word joiner 零宽，只负责不放行断点。
 */
const EM_DASH_SPACE = /(—) (?=[\p{Lu}\p{Script=Han}])/gu
const EM_DASH_TIGHT = /(—)(?=[\p{Lu}\p{Script=Han}])/gu
const WORD_JOINER = '\u2060'

/**
 * 把必须粘在一起的字符对用 U+00A0 连起来。
 *
 * 只在**渲染时**跑，不改源文案：翻译文件、Markdown 里仍然写普通空格，
 * 复制出来的文本也还是普通空格。已经是不换行空格的不会再被替换一次
 * （U+00A0 不是空格，两个正则都不匹配它）。
 */
export function joinUnits(text) {
  if (typeof text !== 'string' || !text) return text
  return text
    .replace(NUMBER_UNIT, '$1\u00a0')
    .replace(EM_DASH_SPACE, '$1\u00a0')
    .replace(EM_DASH_TIGHT, `$1${WORD_JOINER}`)
}

/** 文案里有没有汉字（没有就完全不必分词） */
export const HAN = /\p{Script=Han}/u

/** 当前语言是不是中文 */
export const isChinese = (lang) => /^zh(?:-|$)/i.test(String(lang ?? ''))

/**
 * 中文排版的两处分词差别：繁体模型 vs 简体模型。
 * 站点目前只有 zh-CN / zh-TW 两种落地语言，用 -Hant / -TW / -HK / -MO 区分。
 */
export const isTraditional = (lang) => /^zh-(?:Hant|TW|HK|MO)(?:-|$)/i.test(String(lang ?? ''))

/** 行首禁则：开引号、开括号后面紧跟的断点要去掉（否则括号会单独挂在行末） */
const OPEN_PUNCT_END = /[\p{Ps}\p{Pi}]$/u

/** 行尾禁则：闭括号、句读、省略号、破折号不能出现在行首 */
const CLOSE_PUNCT_START = /^[\p{Pe}\p{Pf}、。，．！？：；…—,.!?;:%]/u

/** 西文与数字：两个之间断开会把一个单词切两半，这些断点一律丢掉 */
const LATIN_OR_DIGIT = /[\p{Script=Latin}\p{N}]/u

/** 空格两侧本来就是断点，不必再插 <wbr> */
const SPACE = /\s|\u00a0/u

/**
 * 只剩「两侧都是汉字」才算有效断点。
 *
 * 这个收紧有条件：BudouX 的输出偶尔会把西文、数字、装饰符号也当成一个词，
 * 于是断点落在「@」「x」这类字符旁边 —— 标出来既没有意义，还会让 keep-all
 * 把本来正常的一串西文切成两段。中文断词真正要管的只有字与字之间。
 */
const HAN_CHAR = /\p{Script=Han}/u

/**
 * 把分词结果整理成「可以安全插入 <wbr> 的位置」（码点偏移）。
 *
 * BudouX 给出的是词组，直接在每个词组之间插 <wbr> 会踩到三处：
 *   1. 开括号 / 开引号之后 —— 行末不能以它们收尾；
 *   2. 闭括号 / 句读之前 —— 行首不能以它们开头；
 *   3. 西文单词中间 —— 会把单词切两半。
 * 这些都跳过，剩下的才是真正可以断的地方。
 *
 * @param {string[]} chunks BudouX 的输出
 * @returns {number[]} 每个断点在字符串里的码点偏移（不含 0 与末尾）
 */
export function breakOffsets(chunks) {
  const offsets = []
  let cursor = 0
  for (let index = 0; index < chunks.length - 1; index += 1) {
    cursor += chunks[index].length
    const before = chunks[index].slice(-1)
    const after = chunks[index + 1].slice(0, 1)
    if (!before || !after) continue
    // 行首禁止出现的字符（闭括号、句读）与行尾禁止出现的字符（开括号、开引号）
    if (OPEN_PUNCT_END.test(before)) continue
    if (CLOSE_PUNCT_START.test(after)) continue
    // 断点落在空格旁边没有意义：空格本身就是一个断点，
    // 再接一个 <wbr> 只会让「用 <wbr>AI」这种位置看起来像有意分隔
    if (SPACE.test(before) || SPACE.test(after)) continue
    // 西文字母 / 数字之间断开会把一个单词切两半
    if (LATIN_OR_DIGIT.test(before) && LATIN_OR_DIGIT.test(after)) continue
    // 断点必须落在两个汉字之间：贴着西文、数字或符号的断点没有意义
    if (!HAN_CHAR.test(before) || !HAN_CHAR.test(after)) continue
    offsets.push(cursor)
  }
  return offsets
}

/**
 * 按码点偏移把字符串切成若干段。偏移不合法（越界、重复、不在字符边界）
 * 时直接跳过，绝不把一个码点劈成两半。
 *
 * @param {string} text
 * @param {number[]} offsets
 * @returns {string[]} 至少一段
 */
export function sliceAt(text, offsets) {
  const points = Array.from(text)
  const cuts = [...new Set(offsets)]
    .filter((at) => Number.isInteger(at) && at > 0 && at < points.length)
    .sort((a, b) => a - b)
  if (!cuts.length) return [text]
  const parts = []
  let from = 0
  for (const cut of cuts) {
    parts.push(points.slice(from, cut).join(''))
    from = cut
  }
  parts.push(points.slice(from).join(''))
  return parts
}
