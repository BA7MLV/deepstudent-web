import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fetchHistory, syncHistory } from '../scripts/lib/changelog.mjs'
import { entriesFor, pageNumbers, selectPage } from '../docs/.vitepress/theme/utils/changelog.js'
import assert from 'node:assert/strict'
import test from 'node:test'
import releases from '../docs/.vitepress/data/changelog.js'
import { translationsFor } from '../docs/.vitepress/theme/i18n/routes.js'

test('changelog has unique release anchors and matching translations in date order', () => {
  const tags = new Set()
  assert.ok(releases.length)
  for (const [index, release] of releases.entries()) {
    assert.match(release.version, /^v\d+\.\d+\.\d+$/)
    assert.ok(!tags.has(release.version))
    tags.add(release.version)
    assert.equal(new Date(release.date).toISOString().slice(0, 10), release.date)
    if (index) assert.ok(releases[index - 1].date >= release.date)
    for (const lang of ['zh-CN', 'en-US']) {
      const { title, changes } = release[lang]
      assert.ok(title.trim())
      assert.ok(changes.length && changes.every(change => change.trim()))
      assert.equal(changes.length, release['zh-CN'].changes.length)
    }
  }
  const pair = { root: '/changelog', en: '/en/changelog' }
  for (const path of Object.values(pair)) assert.deepEqual(translationsFor(path), pair)
})

const row = id => ({
  id, tag_name: 'v1.0.' + id, name: 'Release ' + id,
  published_at: '2026-12-27T20:00:00Z', body: '* fixes #' + id,
  prerelease: id === 2
})

function response(rows, next = false) {
  return Response.json(rows, { headers: next ? { Link: '<release>; rel="next"' } : {} })
}

test('history follows GitHub pagination, removes drafts, orders ties and deduplicates ids', async () => {
  const urls = []
  const releases = await fetchHistory(async url => {
    urls.push(url)
    return urls.length === 1
      ? response([row(1), row(2), { ...row(3), draft: true }], true)
      : response([row(1), { ...row(4), body: null }])
  })
  assert.deepEqual(releases.map(r => r.id), [4, 2, 1])
  assert.equal(releases[1].prerelease, true)
  assert.equal(releases[0].body, '')
  assert.match(urls[1], /per_page=100&page=2$/)
})

test('failed later pages, invalid data and empty responses keep the last complete cache', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'ds-releases-'))
  const path = join(dir, 'releases.json')
  try {
    await syncHistory(path, async () => response([row(1)]))
    const original = await readFile(path, 'utf8')
    for (const failure of [new Response('', { status: 429 }), response([]), response([{}])]) {
      await assert.rejects(syncHistory(path, async url =>
        url.endsWith('page=1') ? response([row(2)], true) : failure))
      assert.equal(await readFile(path, 'utf8'), original)
    }
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
})

test('empty, single, exact page, long histories, deep links and snapshots', () => {
  const entries = Array.from({ length: 1001 }, (_, i) => ({ version: 'v' + i, search: 'fix ' + i }))
  const select = (rows, query, anchor) => selectPage(rows, new URLSearchParams(query), anchor)
  for (const n of [0, 1, 25]) {
    const page = select(entries.slice(0, n), 'page=4')
    assert.equal(page.page, 1)
    assert.equal(page.rows.length, n)
  }
  const first = select(entries, 'page=4')
  assert.equal(first.start, 75)
  assert.equal(first.rows.length, 25)
  const newer = [{ version: 'latest', search: '' }, ...entries]
  assert.deepEqual(select(newer, 'page=4&from=v0'), first)
  assert.equal(select(entries, 'page=300').page, 41)
  assert.equal(select(entries, '', 'v83').page, 4)
  assert.equal(select(entries, 'q=missing').total, 0)
  assert.equal(select(entries, 'q=FIX+1000').total, 1)
  for (let page = 1; page <= 41; page++) {
    const numbers = pageNumbers(page, 41)
    assert.equal(numbers.length, 7)
    assert.ok(numbers.includes(page))
  }
})

test('curated summaries supplement release history and untrusted notes stay text', () => {
  const raw = [
    { ...row(2), version: 'v1.0.2', body: '## What\'s Changed\n* <img src=x>\n* Hello' },
    { ...row(1), version: releases[0].version }
  ]
  const entries = entriesFor(raw, releases, 'zh-CN')
  assert.deepEqual(entries[0].changes, ['<img src=x>', 'Hello'])
  assert.equal(entries[1].title, releases[0]['zh-CN'].title)
})
