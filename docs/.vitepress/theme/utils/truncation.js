/**
 * 截断文本的悬停提示：只有**真的被截掉**才补 title。
 *
 * 为什么要在运行期做：截没截断取决于容器宽度、字号、字体 —— 同一句
 * 「下载完 macOS 提示「已损坏」，打不开」在桌面上放得下，在 390px 手机上
 * 就只剩前半句。CSS 只知道「要不要画省略号」，不知道结果；
 * 判据是 `scrollWidth > clientWidth`（两端取整，差一个像素不算）。
 *
 * 为什么不在每个格子上都写死 title：那样没截断的格子也会弹出一模一样的
 * 提示，读起来像重复了一遍可见文字，还挡住旁边的内容。
 *
 * 监听方式：pointerover / focusin 时按事件目标就近找，不做全站扫描，
 * 也不挂 MutationObserver —— 页面滚到底时一次最多命中一个元素。
 */
const TRUNCATED = '.text-truncate'

/**
 * 事件目标 → 需要补 title 的那个「可交互容器」。
 *
 * 顺序有讲究：先找链接 / 按钮 / 行（悬停整行都能看到全文），
 * 找不到才退回截断元素自己。不能把 `.text-truncate-item` 混进这一组选择器 ——
 * 它常常和 `.text-truncate` 挂在同一个元素上，`closest` 会命中它自己，
 * title 就落在文字上、而不是整行了。
 */
const targetOf = (node) =>
  node?.closest?.('a, button, [role="button"], li') ??
  node?.closest?.('.text-truncate-item') ??
  node

/** 文字被截断了吗（允许 1px 的亚像素误差） */
export const isTruncated = (el) => Boolean(el) && el.scrollWidth - el.clientWidth > 1

/**
 * 挑出该挂 title 的元素：自己有 .text-truncate 就看它，
 * 否则看容器里的第一个（列表行是 li > span.text-truncate 这种结构）。
 */
const truncatable = (event) => {
  const node = event?.target
  // 不用 `instanceof Element`：那是浏览器全局，Node 里（测试、SSR）没有，
  // 直接看「有没有找元素的那两个方法」就够判断了。
  if (!node || typeof node.querySelector !== 'function' || typeof node.matches !== 'function') return null
  if (node.matches(TRUNCATED)) return node
  const inside = node.querySelector(TRUNCATED)
  if (inside) return inside
  const box = node.closest(TRUNCATED) ?? node.closest('.text-truncate-item')?.querySelector(TRUNCATED)
  return box ?? null
}

/**
 * 按需同步 title。
 *
 * · 文本被截断 → 容器（链接 / 按钮 / 行）的 title 设为全文；
 * · 没被截断 → 把 title 摘掉。
 *
 * title 挂在容器而不是文字上：悬停省略号所在的任意位置都能看到全文，
 * 链接本身的语义（去哪儿）由 href / aria-label 表达，不受影响。
 */
export function syncTruncationTitle(event) {
  const text = truncatable(event)
  if (!text) return
  const host = targetOf(text) ?? text
  const full = text.textContent?.trim() ?? ''
  if (full && isTruncated(text)) {
    if (host.getAttribute('title') !== full) host.setAttribute('title', full)
  } else if (host.hasAttribute('title')) {
    host.removeAttribute('title')
  }
}

/** 挂上全局监听，返回卸载函数（切路由不必重挂，这些事件代理在 document 上） */
export function observeTruncation() {
  if (typeof document === 'undefined') return () => {}
  document.addEventListener('pointerover', syncTruncationTitle)
  document.addEventListener('focusin', syncTruncationTitle)
  return () => {
    document.removeEventListener('pointerover', syncTruncationTitle)
    document.removeEventListener('focusin', syncTruncationTitle)
  }
}
