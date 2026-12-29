/**
 * 截断提示：只有**真的被截掉**才补 title。
 *
 * 判据是 `scrollWidth > clientWidth`，不是「有没有省略号类」——
 * 同一句话在宽屏放得下、在手机放不下，静态 HTML 里看不出来。
 */
import test from 'node:test'
import assert from 'node:assert/strict'

import { isTruncated, syncTruncationTitle } from '../docs/.vitepress/theme/utils/truncation.js'

/** 造一个最小的假元素：只实现工具会碰到的那几个成员 */
const element = ({ text = '', truncated = false, attrs = {}, isTruncate = false, children = [], host = null } = {}) => {
  const attributes = new Map(Object.entries(attrs))
  const self = {
    scrollWidth: truncated ? 300 : 100,
    clientWidth: 100,
    textContent: text,
    matches: (selector) => isTruncate && selector.includes('text-truncate'),
    querySelector: (selector) => {
      if (selector.includes('text-truncate-item')) return children[0] ?? null
      if (selector.includes('text-truncate')) return children[0] ?? null
      return null
    },
    closest(selector) {
      // 精确区分：`.text-truncate-item` 不能当成 `.text-truncate` 命中
      const names = selector.split(',').map((part) => part.trim())
      if (isTruncate && names.includes('.text-truncate')) return self
      return host
    },
    getAttribute: (name) => attributes.get(name) ?? null,
    setAttribute: (name, value) => attributes.set(name, value),
    hasAttribute: (name) => attributes.has(name),
    removeAttribute: (name) => attributes.delete(name),
    _attrs: attributes
  }
  return self
}

test('真的截断了才补 title，且挂在容器而不是文字上', () => {
  const host = element({})
  const text = element({ text: '下载完 macOS 提示「已损坏」，打不开。', truncated: true, isTruncate: true, host })

  syncTruncationTitle({ target: text })
  assert.equal(host.getAttribute('title'), '下载完 macOS 提示「已损坏」，打不开。')
})

test('没截断就不加 title，已有的也摘掉', () => {
  const host = element({ attrs: { title: '旧提示' } })
  const text = element({ text: '短标签', truncated: false, isTruncate: true, host })

  syncTruncationTitle({ target: text })
  assert.equal(host.hasAttribute('title'), false)
})

test('事件落在行内其它元素上时，去行里找那个截断元素', () => {
  const host = element({})
  const text = element({ text: '该下 Apple Silicon 版还是 Intel 版？', truncated: true, isTruncate: true, host })
  // 事件目标是 <li>，本身不是 .text-truncate，但里面有
  const row = element({ children: [text], host })

  syncTruncationTitle({ target: row })
  assert.equal(host.getAttribute('title'), '该下 Apple Silicon 版还是 Intel 版？')
})

test('没有可截断元素、或目标不是元素时安静退出', () => {
  assert.equal(isTruncated(null), false)
  // 目标不是 Element
  assert.doesNotThrow(() => syncTruncationTitle({ target: { nodeType: 3 } }))
  // 目标元素里也没有 .text-truncate
  const plain = element({})
  plain.closest = () => null
  assert.doesNotThrow(() => syncTruncationTitle({ target: plain }))
})

test('允许 1px 的亚像素误差，不算截断', () => {
  assert.equal(isTruncated({ scrollWidth: 100, clientWidth: 100 }), false)
  assert.equal(isTruncated({ scrollWidth: 100.4, clientWidth: 100 }), false)
  assert.equal(isTruncated({ scrollWidth: 101.5, clientWidth: 100 }), true)
})
