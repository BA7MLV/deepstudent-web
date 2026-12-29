/**
 * 运行期的词断点：只查表，不加载分词模型。
 *
 * 表由 scripts/gen-word-breaks.mjs 在构建前生成（见 word-breaks-data.js）。
 * 这里决定「哪段文案可以插 <wbr>」以及「怎么插」，规则与构建期那套
 * （docs/.vitepress/typography.mjs）是同一份实现，避免两处判断打架。
 */
import { HAN, isChinese, isTraditional, sliceAt, joinUnits } from '../../typography.mjs'
import table from './word-breaks-data.js'

/** 表里没有的文案：给出空数组，调用方按「不能断」处理，布局退回正常换行 */
const lookup = (text, locale) => table[locale]?.[text] ?? table['zh-CN']?.[text] ?? []

/**
 * 把一段文案切成若干可断片段。
 *
 * 返回 `<span>` 里要依次渲染的片段：片段之间插入 `<wbr>`。
 * 返回空数组表示「这句不能断」—— 调用方应当原样渲染，**不要**给它加
 * `.text-word-breaks`（那个类带 keep-all，没有断点的中文会变成一整块长词）。
 *
 * 每一片都会过一遍 `joinUnits`：把「数字 + 单位」「破折号 + 名字」之间的
 * 普通空格换成 U+00A0。切片用的是码点偏移，一个换行/空格换成 U+00A0
 * 不改变长度，所以切片之后再做这件事是安全的。
 *
 * @param {string} text i18n 取出的原文
 * @param {string} locale 当前语言，如 'zh-CN'
 * @returns {string[]}
 */
export function splitWordBreaks(text, locale) {
  if (typeof text !== 'string' || !text || !isChinese(locale) || !HAN.test(text)) return []
  const offsets = lookup(text, locale)
  if (!offsets.length) return []
  const parts = sliceAt(text, offsets)
  return parts.length > 1 ? parts.map((part) => joinUnits(part)) : []
}

/** 当前语言该不该按繁体分词（表里 zh-TW 单独一份） */
export const prefersTraditional = isTraditional

/**
 * 这句文案能不能安全地打开 keep-all：必须真的拿到了断点。
 * 组件里用它决定要不要挂 `.text-word-breaks`。
 */
export const canWordBreak = (text, locale) => splitWordBreaks(text, locale).length > 0
