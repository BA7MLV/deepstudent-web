import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { constants } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { buildDownloadsData, latestPreview } from './lib/release-downloads.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DOCS_OUTPUT_PATH = resolve(__dirname, '../docs/.vitepress/data/downloads.json')
const REPO_API_URL = 'https://api.github.com/repos/helixnow/deep-student'
const RELEASE_API_URL = REPO_API_URL + '/releases/latest'

async function fileExists(filePath) {
  try {
    await access(filePath, constants.F_OK)
    return true
  } catch {
    return false
  }
}

async function writeJsonFile(filePath, data) {
  await mkdir(dirname(filePath), { recursive: true })
  await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf-8')
}

async function fetchGitHub(url = RELEASE_API_URL) {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN
  const response = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'ds-web-release-sync',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  })

  if (!response.ok) {
    throw new Error(`GitHub API request failed: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

async function syncReleaseDownloads() {
  try {
    const release = await fetchGitHub()

    // Some GitHub "latest" releases can be published before assets are uploaded.
    // In that case, keeping the last known-good downloads metadata is better than
    // overwriting it with empty/null entries.
    if (!Array.isArray(release?.assets) || release.assets.length === 0) {
      throw new Error('Latest release has no assets')
    }

    const data = buildDownloadsData(release)
    await writeJsonFile(DOCS_OUTPUT_PATH, data)
    console.log(`[release-sync] Updated ${DOCS_OUTPUT_PATH} (${data.version})`)
    return
  } catch (error) {
    const hasCache = await fileExists(DOCS_OUTPUT_PATH)

    if (hasCache) {
      const cached = JSON.parse(await readFile(DOCS_OUTPUT_PATH, 'utf-8'))
      console.warn(`[release-sync] Failed to fetch latest release, using cached data (${cached.version || 'unknown'}).`)
      console.warn(`[release-sync] Reason: ${error.message}`)
      await writeJsonFile(DOCS_OUTPUT_PATH, cached)
      return
    }

    const fallbackData = buildDownloadsData({
      tag_name: 'unknown',
      html_url: 'https://github.com/helixnow/deep-student/releases/latest',
      assets: []
    })

    await writeJsonFile(DOCS_OUTPUT_PATH, fallbackData)
    console.warn('[release-sync] Failed to fetch latest release and no cache found. Wrote fallback data.')
    console.warn(`[release-sync] Reason: ${error.message}`)
  }
}

async function syncPreview() {
  const path = resolve(__dirname, '../docs/.vitepress/data/preview.json')
  try {
    const releases = await fetchGitHub(RELEASE_API_URL.replace('/latest', '?per_page=100'))
    const preview = latestPreview(releases)
    await writeJsonFile(path, { preview })
  } catch (error) {
    console.warn(`[release-sync] Preview unavailable: ${error.message}`)
    if (!(await fileExists(path))) await writeJsonFile(path, { preview: null })
  }
}

async function syncStars() {
  const path = resolve(__dirname, '../docs/.vitepress/data/repo.json')
  try {
    const { stargazers_count: stars } = await fetchGitHub(REPO_API_URL)
    if (!Number.isSafeInteger(stars) || stars < 0) throw new Error('Invalid star count')
    await writeJsonFile(path, { stars })
  } catch (error) {
    console.warn(`[release-sync] Keeping cached GitHub stars: ${error.message}`)
  }
}

await Promise.all([syncReleaseDownloads(), syncPreview(), syncStars()])
