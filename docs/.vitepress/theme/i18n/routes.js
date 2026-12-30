// 只有互译页面可以原地切换语言。导航、页脚和 SEO 共用同一份清单。
export const translatedPairs = [
  'index.md', 'changelog.md', 'start.md', 'user-guide/index.md', 'user-guide/changes-0-20-27.md'
].map(zh => ({ zh, en: `en/${zh}` }))

export const localeTags = { zh: 'zh-CN', en: 'en-US', 'zh-tw': 'zh-TW', ja: 'ja-JP' }
Object.assign(translatedPairs[0], { 'zh-tw': 'zh-tw/index.md', ja: 'ja/index.md' })
translatedPairs.push({ zh: 'brand.md', en: 'en/brand.md', 'zh-tw': 'zh-tw/brand.md', ja: 'ja/brand.md' })

const route = file => '/' + file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
const routes = new Map()
for (const files of translatedPairs) {
  const pair = Object.fromEntries(Object.entries(files).map(([key, file]) =>
    [key === 'zh' ? 'root' : key, route(file)]))
  for (const path of Object.values(pair)) routes.set(path.replace(/\/$/, ''), pair)
}

export function translationsFor(path) {
  const key = path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/\/$/, '')
  return routes.get(key)
}
