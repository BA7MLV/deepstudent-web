import { fileURLToPath } from 'node:url'
import { syncHistory } from './lib/changelog.mjs'

const path = fileURLToPath(new URL('../docs/.vitepress/data/releases.json', import.meta.url))
try {
  const count = await syncHistory(path, fetch, process.env.GITHUB_TOKEN || process.env.GH_TOKEN)
  console.log(`[changelog] ${count} published releases`)
} catch (error) {
  if (process.argv.includes('--strict')) throw error
  console.warn(`[changelog] Keeping cached releases: ${error.message}`)
}
