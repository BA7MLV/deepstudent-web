// 只有互译页面可以原地切换语言。导航、页脚和 SEO 共用同一份清单。
export const translatedPairs = [
  'index.md', 'changelog.md', 'start.md', 'user-guide/index.md', 'user-guide/changes-0-20-27.md'
].map(zh => ({ zh, en: `en/${zh}` }))

const route = file => '/' + file.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
const routes = new Map()
for (const { zh, en } of translatedPairs) {
  const pair = { root: route(zh), en: route(en) }
  for (const path of Object.values(pair)) routes.set(path.replace(/\/$/, ''), pair)
}

export function translationsFor(path) {
  const key = path.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '').replace(/\/$/, '')
  return routes.get(key)
}
