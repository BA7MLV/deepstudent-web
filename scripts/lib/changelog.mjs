import { readFile, rename, rm, writeFile } from 'node:fs/promises'

const endpoint = 'https://api.github.com/repos/helixnow/deep-student/releases'

// GitHub 的默认发布列表包含预发布。即使 CI 令牌能查看草稿，也不对外输出。
export async function fetchHistory(fetchPage = fetch, token = '') {
  const byId = new Map()
  for (let page = 1; ; page++) {
    const response = await fetchPage(`${endpoint}?per_page=100&page=${page}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'ds-web-changelog',
        ...(token && { Authorization: 'Bearer ' + token })
      },
      signal: AbortSignal.timeout(30000)
    })
    if (!response.ok) throw new Error(`GitHub releases page ${page}: HTTP ${response.status}`)
    const rows = await response.json()
    if (!Array.isArray(rows) || !rows.length) throw new Error(`Empty release page ${page}`)
    const before = byId.size
    for (const row of rows) {
      if (row.draft) continue
      const { id, tag_name: version, published_at: publishedAt } = row
      if (!Number.isSafeInteger(id) || !version?.trim() || !Number.isFinite(Date.parse(publishedAt))) {
        throw new Error(`Invalid release on page ${page}`)
      }
      byId.set(id, {
        id, version, publishedAt,
        prerelease: Boolean(row.prerelease),
        name: row.name?.trim() || '',
        body: row.body?.replaceAll('\r\n', '\n').trim() || ''
      })
    }
    if (!response.headers.get('link')?.includes('rel="next"')) break
    if (before === byId.size && rows.some(row => !row.draft)) throw new Error('Repeated release page')
  }
  if (!byId.size) throw new Error('No published releases')
  return [...byId.values()].sort((a, b) =>
    Date.parse(b.publishedAt) - Date.parse(a.publishedAt) || b.id - a.id)
}

// 只有所有分页解析成功才原子替换缓存。不写抓取时间，避免无内容变化的提交。
export async function syncHistory(path, fetchPage, token) {
  const releases = await fetchHistory(fetchPage, token)
  const content = JSON.stringify(releases, null, 2) + '\n'
  const existing = await readFile(path, 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error
  })
  if (existing !== content) {
    const temp = path + '.' + process.pid + '.tmp'
    try {
      await writeFile(temp, content)
      await rename(temp, path)
    } finally {
      await rm(temp, { force: true })
    }
  }
  return releases.length
}
