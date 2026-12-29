// 只有实际存在的译本才进入切换菜单、hreflang 和构建审计。
export const siteLocales = {
  root: { label: '简体中文', lang: 'zh-CN', link: '/' },
  en: { label: 'English', lang: 'en-US', link: '/en/' },
  ja: { label: '日本語', lang: 'ja-JP', link: '/ja/' },
  'zh-tw': { label: '繁體中文', lang: 'zh-TW', link: '/zh-tw/' }
}

export const landingRoutes = Object.fromEntries(
  Object.values(siteLocales).map(({ lang, link }) => [lang, link])
)

export const translationGroups = [
  landingRoutes,
  { 'zh-CN': '/start', 'en-US': '/en/start' },
  { 'zh-CN': '/user-guide/', 'en-US': '/en/user-guide/' },
  { 'zh-CN': '/user-guide/changes-0-20-27', 'en-US': '/en/user-guide/changes-0-20-27' }
]

const normalize = path => path.replace(/(?:\/index)?\.(?:html|md)$/, '').replace(/\/$/, '')
const translations = new Map(translationGroups.flatMap(group =>
  Object.values(group).map(path => [normalize(path), group])
))

export const translationsFor = path => translations.get(normalize(path))
export const languageFor = path => Object.values(siteLocales)
  .find(({ link }) => link !== '/' && (path + '/').startsWith(link))?.lang ?? siteLocales.root.lang
