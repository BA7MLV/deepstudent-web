export const pageSize = 25

// GitHub 的正文只以文本渲染，保留原始内容在缓存里，完整格式见发布链接。
export function releaseLines(body = '') {
  return body.split('\n').map(line => line.trim()
    .replace(/^(?:#{1,6}|[-*+])\s+/, '')
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, '$1')
    .replace(/\*\*|\x60/g, '')
    .replace(/ by @\S+ in https:\/\/github\.com\/helixnow\/deep-student\/pull\/(\d+)$/, ' (#$1)')
  ).filter(line => line && !/^(What's Changed|Full Changelog:.*|---)$/i.test(line))
}

export function entriesFor(history, summaries, locale) {
  const byVersion = new Map(summaries.map(item => [item.version, item[locale]]))
  return (history.length ? history : summaries).map(item => {
    const { version, prerelease, name, body, publishedAt } = item
    const summary = byVersion.get(version)
    const title = summary?.title || (name !== version && name) || ''
    const changes = summary?.changes || releaseLines(body)
    const date = publishedAt?.slice(0, 10) ?? item.date
    return {
      version, date, prerelease, title, changes,
      search: [version, date, title, name, body, ...changes].join(' ').toLowerCase()
    }
  })
}

// 查询参数保存首条版本号。新版本发布后，分享链接仍以原来的第一条为起点。
export function selectPage(entries, params, anchor = '') {
  const query = params.get('q') || ''
  const term = query.trim().toLowerCase()
  const from = Math.max(0, entries.findIndex(item => item.version === params.get('from')))
  const matches = entries.slice(from).filter(item => item.search.includes(term))
  const total = matches.length
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const index = matches.findIndex(item => item.version === anchor)
  const requested = index >= 0 ? Math.floor(index / pageSize) + 1 : Number(params.get('page'))
  const page = Number.isInteger(requested) ? Math.max(1, Math.min(requested, pages)) : 1
  const start = (page - 1) * pageSize
  return {
    query, page, pages, total, start, from: entries[from]?.version,
    rows: matches.slice(start, start + pageSize)
  }
}

export function pageNumbers(page, pages) {
  const range = (start, length) => Array.from({ length }, (_, i) => start + i)
  if (pages <= 7) return range(1, pages)
  if (page <= 4) return [...range(1, 5), null, pages]
  if (page >= pages - 3) return [1, null, ...range(pages - 4, 5)]
  return [1, null, page - 1, page, page + 1, null, pages]
}
