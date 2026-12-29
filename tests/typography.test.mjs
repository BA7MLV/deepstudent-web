/**
 * 排版规则的单元测试：词断点、避头尾、两端对齐门槛、U+00A0 粘连。
 *
 * 这些规则出错时页面不会「报错」，只会悄悄变成难看的排版 ——
 * 比如 keep-all 少了 <wbr>、断点落在西文单词中间，所以每一条都要单独钉住。
 */
import test from 'node:test'
import assert from 'node:assert/strict'

import {
  breakOffsets,
  isChinese,
  isTraditional,
  joinUnits,
  sliceAt
} from '../docs/.vitepress/typography.mjs'
import { Parser, zhHansModel } from 'budoux'
import { withWordBreaks, shouldJustify } from '../docs/.vitepress/typography-markdown.mjs'
import { splitWordBreaks } from '../docs/.vitepress/theme/utils/word-breaks.js'
import table from '../docs/.vitepress/theme/utils/word-breaks-data.js'
import messages from '../docs/.vitepress/theme/i18n/messages/index.js'

/** 把带 <wbr> 的 HTML 还原成原文（用来验证「只插断点、不改字」） */
const stripBreaks = (html) => html.replaceAll('<wbr>', '')

test('词断点只插在汉字与汉字之间，不改动任何字符', () => {
  for (const text of [
    '一张学习桌面，应用并排摆开。',
    '用 AI 生成一张导图',
    '参数、上下文与 API Max Tokens 限制',
    '从 0.11.x 升级到 0.20.x 数据会丢吗？'
  ]) {
    const marked = withWordBreaks(text)
    assert.equal(stripBreaks(marked), text, `字符被改动了：${text}`)

    // 每个断点的左右两侧都必须是汉字
    const points = Array.from(text)
    for (const at of breakOffsets(new Parser(zhHansModel).parse(text))) {
      if (!marked.includes('<wbr>')) continue
      assert.match(points[at - 1] ?? '', /\p{Script=Han}/u, `断点左侧不是汉字：${text} @ ${at}`)
      assert.match(points[at] ?? '', /\p{Script=Han}/u, `断点右侧不是汉字：${text} @ ${at}`)
    }
  }
})

test('词断点不落在开括号后、闭括号前，也不落在括号本身旁边', () => {
  for (const text of ['背诵模式（节点遮挡自测）', '「一键遮住要点」：保留中心主题', '整理：文件夹、移动、重命名']) {
    const points = Array.from(text)
    for (const at of breakOffsets(new Parser(zhHansModel).parse(text))) {
      assert.doesNotMatch(points[at - 1] ?? '', /[\p{Ps}\p{Pi}]/u, `断点前是开括号：${text}`)
      assert.doesNotMatch(points[at] ?? '', /[\p{Pe}\p{Pf}、。，．！？：；…—]/u, `断点后是闭括号：${text}`)
    }
  }
})

test('没有安全断点的文案原样返回，绝不能挂 keep-all', () => {
  // 单字、纯数字 / 纯英文、标点：没有「汉字与汉字之间」的位置可断
  for (const text of ['你', '123', 'Hello world', '', '。', 'AI']) {
    assert.equal(withWordBreaks(text), text, `不该插断点：${text}`)
  }
  // 纯英文 / 单字：运行期也必须给出「不能断」
  for (const text of ['Hello world', '你', '']) {
    assert.deepEqual(splitWordBreaks(text, 'zh-CN'), [], `不该能断：${text}`)
  }
  // 非中文语言：一律不切
  assert.deepEqual(splitWordBreaks('一张学习桌面，应用并排摆开。', 'en-US'), [])
})

test('breakOffsets 丢弃「两侧都是西文 / 空格」的断点，只留汉字之间', () => {
  // BudouX 可能给出 ['用 ', 'AI ', '生成']：断点两侧都是空格，丢掉
  assert.deepEqual(breakOffsets(['用 ', 'AI ', '生成']), [])
  // 西文与汉字相接（AI | 生成）：断点右侧是汉字、左侧是西文，也不留 ——
  // 在中西文之间插 <wbr> 没有意义，那一处本来就可以断
  assert.deepEqual(breakOffsets(['AI', '生成']), [])
  // 纯汉字词组照常保留
  assert.deepEqual(breakOffsets(['一张', '学习', '桌面']), [2, 4])
})

test('sliceAt 越界、重复、非整数的偏移一律跳过，不会劈开码点', () => {
  const text = '一张学习桌面'
  assert.deepEqual(sliceAt(text, [2, 4]), ['一张', '学习', '桌面'])
  assert.deepEqual(sliceAt(text, []), [text])
  assert.deepEqual(sliceAt(text, [0, 999, -1, 2.5, 2, 2]), ['一张', '学习桌面'])
})

test('「数字 + 单位」用 U+00A0 粘住，「破折号 + 名字」按有无空格分两种', () => {
  const NBSP = '\u00a0'
  const WJ = '\u2060'

  assert.equal(joinUnits('8 秒超时'), `8${NBSP}秒超时`)
  assert.equal(joinUnits('220.6 MB'), `220.6${NBSP}MB`)
  assert.equal(joinUnits('1080 px 宽'), `1080${NBSP}px 宽`)
  // 破折号与名字之间本来就没有空格：只能插零宽的 word joiner，
  // 换成 NBSP 会凭空多出半个字宽的空格，文案就变样了
  assert.equal(joinUnits('——被翻开'), `——${WJ}被翻开`)
  assert.equal(joinUnits('—— 被翻开'), `——${NBSP}被翻开`)

  // 不命中：量词、普通短语、已有的不换行空格
  assert.equal(joinUnits('3 个应用'), '3 个应用')
  assert.equal(joinUnits('学习 桌面'), '学习 桌面')
  assert.equal(joinUnits(`8${NBSP}秒`), `8${NBSP}秒`)
  // 幂等：重复跑不会越粘越多
  assert.equal(joinUnits(joinUnits('220.6 MB')), `220.6${NBSP}MB`)
})

test('语言判定：只有 zh 系列吃中文规则，繁体单独一份', () => {
  assert.equal(isChinese('zh-CN'), true)
  assert.equal(isChinese('zh-TW'), true)
  assert.equal(isChinese('en-US'), false)
  assert.equal(isChinese(undefined), false)
  assert.equal(isTraditional('zh-TW'), true)
  assert.equal(isTraditional('zh-Hant'), true)
  assert.equal(isTraditional('zh-CN'), false)
})

test('两端对齐只在「汉字够多、西文不过半」的中文段落上开', () => {
  const long = '思维导图帮你把零散的知识整理成结构，这一句故意写得长一些，好让汉字数量超过三十个。'
  assert.equal(shouldJustify(long), true)

  // 短段：一两行就读完，撑开的字距比省下的毛边更显眼
  assert.equal(shouldJustify('思维导图帮你整理知识。'), false)
  // 西文过半：两端对齐只能去拉单词间的空格
  assert.equal(
    shouldJustify('DeepStudent uses Electron, Capacitor, WebUI and PWA to run on desktop and mobile in the same workspace.'),
    false
  )
  // 纯英文 / 空串
  assert.equal(shouldJustify('Short English paragraph that is definitely long enough to wrap around.'), false)
  assert.equal(shouldJustify(''), false)
  // 软换行不算「不是一段」：markdown 折行的段落仍按整段判断
  assert.equal(shouldJustify(`${long.slice(0, 40)}\n${long.slice(40)}`), true)
})

/*
 * 断点表必须与消息表同步。
 * 文案一改、表没重跑，标题就会退回「按字断」或更糟 —— 挂不上 keep-all，
 * 于是「学习」有可能被劈成两行。这条测试就是那道闸。
 */
test('词断点表与 i18n 文案同步，且每个偏移都落在合法位置', () => {
  const collect = (value, into = []) => {
    if (typeof value === 'string') into.push(value)
    else if (Array.isArray(value)) value.forEach((item) => collect(item, into))
    else if (value && typeof value === 'object') Object.values(value).forEach((item) => collect(item, into))
    return into
  }

  for (const [locale, entries] of Object.entries(table)) {
    assert.ok(Object.keys(messages).includes(locale), `词断点表里有未知语言：${locale}`)
    const strings = new Set(collect(messages[locale]))
    for (const [text, offsets] of Object.entries(entries)) {
      assert.ok(strings.has(text), `表里的文案已不在 ${locale} 中：${text}`)
      const points = Array.from(text)
      for (const at of offsets) {
        assert.ok(Number.isInteger(at) && at > 0 && at < points.length, `偏移越界：${text} @ ${at}`)
        assert.match(points[at - 1] ?? '', /\p{Script=Han}/u, `断点左侧不是汉字：${text}`)
        assert.match(points[at] ?? '', /\p{Script=Han}/u, `断点右侧不是汉字：${text}`)
      }
    }
  }

  // 反过来：文案里有汉字、够长、能分组词，就该在表里 —— 漏掉的会退回按字断
  for (const locale of Object.keys(table)) {
    for (const text of new Set(collect(messages[locale]))) {
      if (text.length < 2 || text.length > 40) continue
      if (!/\p{Script=Han}/u.test(text)) continue
      const offsets = table[locale][text]
      if (!offsets) continue // 分词器认为整句是一个词，不进表是允许的
      assert.ok(offsets.length > 0)
      // 运行期切出来的片段数 = 断点数 + 1
      assert.equal(splitWordBreaks(text, locale).length, offsets.length + 1, `切片数不对：${text}`)
    }
  }
})
