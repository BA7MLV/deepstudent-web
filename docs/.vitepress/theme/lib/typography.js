const headings = 'h1, h2, h3'
const prose = '.vp-doc > div > p:lang(zh)'
const labels = '.dl-row__note, .ha__name, .VPDocOutlineItem .outline-link'
const targets = `${headings}, ${labels}, p, li`
const skip = 'code, pre, kbd, samp, svg, math, .katex, [contenteditable], .header-anchor, .dl-copy__code'
const units = /(\d) +(?=(?:[KMGT]?i?B|GHz|MHz|Hz|ms|px|kg|km|分钟|小时|秒|天|年|页|次|步|个|家|条|张|份|段|道|种|章)(?![a-zA-Z]))/gu
const parsers = new Map()

async function segment(el) {
  // 品牌页只用短标题，交给 CSS 换行，避免下载分词模型。
  if (el.closest('.brand-kit')) return
  const lang = el.closest('[lang]')?.lang || ''
  if (!/^(zh|ja)\b/i.test(lang)) return
  const models = await import('budoux').catch(() => null)
  if (!models) return
  if (!el.isConnected || el.querySelector('wbr')) return
  const load = /^ja/i.test(lang) ? models.loadDefaultJapaneseParser
    : /-(TW|HK|MO|Hant)\b/i.test(lang) ? models.loadDefaultTraditionalChineseParser
      : models.loadDefaultSimplifiedChineseParser
  if (!parsers.has(load)) parsers.set(load, load())
  for (const node of textNodes(el)) {
    const parts = parsers.get(load).parse(node.data)
    if (parts.length < 2 || parts.join('') !== node.data) continue
    const fragment = document.createDocumentFragment()
    parts.forEach((part, i) => {
      if (i) fragment.append(document.createElement('wbr'))
      fragment.append(part)
    })
    node.replaceWith(fragment)
  }
}

function textNodes(el) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) {
    if (!walker.currentNode.parentElement.closest(skip)) nodes.push(walker.currentNode)
  }
  return nodes
}

export function installTypography() {
  const sizes = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      if (target.matches(labels)) {
        if (target.scrollWidth > target.clientWidth) target.title = target.textContent.trim()
        else target.removeAttribute('title')
      } else {
        const em = parseFloat(getComputedStyle(target).fontSize)
        target.classList.toggle('zh-prose', contentRect.width >= 15 * em)
      }
    }
  })

  function enhance(el) {
    if (el.closest(skip)) return
    if (el.matches(labels)) {
      sizes?.unobserve(el)
      sizes?.observe(el)
      return
    }
    if (el.matches('p, li') && !el.querySelector('p, li, button, input')) {
      for (const node of textNodes(el)) {
        const joined = node.data.replace(/— +(?=\S)/gu, '—\u00a0').replace(units, '$1\u00a0')
        if (joined !== node.data) node.data = joined
      }
    }
    if (el.matches(headings)) void segment(el)
    if (el.matches(prose)) {
      const text = el.textContent.trim()
      const han = text.match(/\p{Script=Han}/gu)?.length || 0
      if (han >= 20 && han > text.length / 2 && !el.querySelector('img, br, button')) {
        sizes?.observe(el)
      } else {
        sizes?.unobserve(el)
        el.classList.remove('zh-prose')
      }
    }
  }

  function visit(root, fn) {
    if (root.nodeType !== Node.ELEMENT_NODE) return
    if (root.matches(targets)) fn(root)
    root.querySelectorAll(targets).forEach(fn)
  }
  visit(document.body, enhance)
  const changes = new MutationObserver(records => {
    const pending = new Set()
    for (const record of records) {
      const parent = record.target.parentElement
      const el = (record.target.nodeType === Node.TEXT_NODE ? parent : record.target)?.closest(targets)
      if (el) pending.add(el)
      record.addedNodes.forEach(node => visit(node, item => pending.add(item)))
      record.removedNodes.forEach(node => visit(node, item => sizes?.unobserve(item)))
    }
    pending.forEach(enhance)
  })
  changes.observe(document.body, { childList: true, subtree: true, characterData: true })
  return () => {
    changes.disconnect()
    sizes?.disconnect()
  }
}
