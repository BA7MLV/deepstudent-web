<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '../i18n/index.js'
import { entriesFor, pageNumbers, selectPage } from '../utils/changelog.js'
import summaries from '../../data/changelog.js'
import releases from '../../data/releases.json'
import ReleaseChanges from './ReleaseChanges.vue'

const { locale, t } = useI18n()
const archive = 'https://github.com/helixnow/deep-student/releases'
const entries = computed(() => entriesFor(releases, summaries, locale.value))
const format = computed(() => new Intl.DateTimeFormat(locale.value, {
  dateStyle: 'long', timeZone: 'UTC'
}))
const params = ref(new URLSearchParams())
const anchor = ref('')
const view = computed(() => selectPage(entries.value, params.value, anchor.value))
const opened = computed(() => new Set(params.value.getAll('open')))
const list = ref(null)
const offline = ref(false)

function updateConnection() {
  offline.value = !navigator.onLine
}

function savePosition() {
  history.replaceState({ ...history.state, scrollPosition: window.scrollY }, '')
}

// 刷新时浏览器可能已快照 history.state，pagehide 再写 history 会太晚。
const positionKey = 'ds:changelog:position'
function saveReloadPosition() {
  try {
    sessionStorage.setItem(positionKey, JSON.stringify({ href: location.href, y: window.scrollY }))
  } catch { /* 禁用存储时仍保留 URL 和浏览器历史。 */ }
}

function reloadPosition() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(positionKey))
    sessionStorage.removeItem(positionKey)
    const type = performance.getEntriesByType('navigation')[0]?.type
    if (saved?.href === location.href && (type === 'reload' || type === 'back_forward')) {
      return saved.y
    }
  } catch { /* 存储不可用。 */ }
}

function pageUrl(page, query = view.value.query) {
  const search = new URLSearchParams()
  if (query) search.set('q', query)
  if (view.value.from) search.set('from', view.value.from)
  search.set('page', page)
  return '?' + search
}

async function readLocation(restoreReload = false) {
  params.value = new URLSearchParams(location.search)
  try { anchor.value = decodeURIComponent(location.hash.slice(1)) } catch { anchor.value = '' }
  const { page } = view.value
  if (params.value.has('page') && params.value.get('page') !== String(page)) {
    params.value.set('page', page)
    history.replaceState(history.state, '', '?' + params.value + location.hash)
  }
  const y = (restoreReload === true ? reloadPosition() : undefined) ?? history.state?.scrollPosition
  await nextTick()
  // VitePress 的初次路由定位早于带参数的列表渲染。
  requestAnimationFrame(() => {
    if (!list.value) return
    if (Number.isFinite(y)) window.scrollTo({ top: y, behavior: 'instant' })
    else if (anchor.value) document.getElementById(anchor.value)?.scrollIntoView()
  })
}

function changePage(page) {
  savePosition()
  history.pushState({}, '', pageUrl(page))
  readLocation()
  list.value.focus({ preventScroll: true })
  list.value.scrollIntoView({ block: 'start', behavior: 'instant' })
}

function search(query) {
  history.replaceState({}, '', pageUrl(1, query))
  readLocation()
}

function toggle(version) {
  const next = new URLSearchParams(params.value)
  if (opened.value.has(version)) next.delete('open', version)
  else next.append('open', version)
  next.set('from', view.value.from)
  next.set('page', view.value.page)
  params.value = next
  history.replaceState({}, '', '?' + next + location.hash)
}

onMounted(() => {
  updateConnection()
  readLocation(true)
  window.addEventListener('pagehide', saveReloadPosition)
  window.addEventListener('popstate', readLocation)
  window.addEventListener('hashchange', readLocation)
  window.addEventListener('online', updateConnection)
  window.addEventListener('offline', updateConnection)
})
onUnmounted(() => {
  window.removeEventListener('pagehide', saveReloadPosition)
  window.removeEventListener('popstate', readLocation)
  window.removeEventListener('hashchange', readLocation)
  window.removeEventListener('online', updateConnection)
  window.removeEventListener('offline', updateConnection)
})
</script>

<template>
  <main class="release-log">
    <header>
      <h1>{{ t('changelog.title') }}</h1>
      <p>{{ t('changelog.description') }}</p>
    </header>
    <div class="tools release-controls">
      <input
        type="search" :value="view.query" :aria-label="t('changelog.search')"
        :placeholder="t('changelog.search')" @input="search($event.target.value)"
      />
      <span role="status">
        {{ view.total ? t('changelog.range', {
          start: view.start + 1, end: view.start + view.rows.length, total: view.total
        }) : t(entries.length ? 'changelog.noMatch' : 'changelog.empty') }}
      </span>
    </div>
    <div v-if="offline || !releases.length" class="notice" role="status">
      {{ t(offline ? 'changelog.offline' : 'changelog.fallback') }}
    </div>
    <ol ref="list" role="list" tabindex="-1" :start="view.start + 1">
      <li v-for="entry in view.rows" :id="entry.version" :key="entry.version">
        <div class="meta">
          <a :href="'#' + encodeURIComponent(entry.version)">{{ entry.version }}</a>
          <time :datetime="entry.date">{{ format.format(new Date(entry.date)) }}</time>
          <span v-if="entry.prerelease">{{ t('changelog.preview') }}</span>
        </div>
        <div class="notes">
          <div class="heading">
            <h2>{{ entry.title || t('changelog.release') }}</h2>
            <span v-if="entry.changes.length">
              {{ entry.changes.length === 1
                ? t('changelog.one')
                : t('changelog.count', { count: entry.changes.length }) }}
            </span>
          </div>
          <ReleaseChanges
            :changes="entry.changes" :expanded="opened.has(entry.version)"
            @toggle="toggle(entry.version)"
          />
          <a :href="archive + '/tag/' + encodeURIComponent(entry.version)" @click="savePosition">
            {{ t('changelog.more') }} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </li>
    </ol>
    <nav v-if="view.pages > 1" class="release-controls" :aria-label="t('changelog.pages')">
      <button
        :aria-label="t('changelog.prev')" :disabled="view.page === 1"
        @click="changePage(view.page - 1)"
      >←</button>
      <template v-for="(number, i) in pageNumbers(view.page, view.pages)" :key="i">
        <button
          v-if="number" :aria-label="t('changelog.page', { page: number })"
          :aria-current="view.page === number ? 'page' : undefined"
          @click="number !== view.page && changePage(number)"
        >{{ number }}</button>
        <span v-else aria-hidden="true">…</span>
      </template>
      <button
        :aria-label="t('changelog.next')" :disabled="view.page === view.pages"
        @click="changePage(view.page + 1)"
      >→</button>
    </nav>
    <a :href="archive" @click="savePosition">{{ t('changelog.archive') }} <span aria-hidden="true">↗</span></a>
  </main>
</template>

<style scoped>
.release-log {
  max-width: 960px;
  margin: auto;
  padding: clamp(64px, 8vw, 104px) 28px 88px;
  color: var(--vp-c-text-1);
  font-size: 15px;
  line-height: 1.8;
}
header { margin-bottom: 32px; }
h1, h2 { font-weight: 650; letter-spacing: -.035em; text-wrap: balance; }
h1 { font-size: clamp(36px, 5vw, 54px); line-height: 1.2; }
p { margin-top: 14px; color: var(--vp-c-text-2); font-size: 17px; }
ol { margin-bottom: 32px; border-bottom: 1px solid var(--vp-c-divider); }
ol > li {
  display: grid;
  grid-template-columns: 22% minmax(0, 1fr);
  padding-block: 38px;
  border-top: 1px solid var(--vp-c-divider);
  scroll-margin-top: var(--vp-nav-height);
}
.meta { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
a { color: var(--vp-c-brand-1); font-weight: 500; }
a:hover, a:focus-visible { text-decoration: underline; text-underline-offset: 4px; }
.meta a {
  font: 600 15px/28px var(--vp-font-family-mono);
  color: var(--vp-c-text-1);
}
ol > li:first-child .meta a, ol > li:target .meta a { color: var(--vp-c-brand-1); }
time, .heading span { color: var(--vp-c-text-2); font-size: 13px; }
.heading { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
h2 { font-size: clamp(20px, 2.5vw, 24px); line-height: 1.35; }
.heading span {
  flex-shrink: 0;
  padding: 1px 10px;
  background: var(--vp-c-default-soft);
  border-radius: 20px;
}
.notes a { font-size: 14px; }
@media (max-width: 700px) {
  .release-log { padding: 84px 22px 60px; }
  header { margin-bottom: 20px; }
  header p { font-size: 15px; margin-top: 8px; }
  ol > li { display: block; padding-block: 22px; }
  .meta { flex-direction: row; align-items: center; gap: 12px; margin-bottom: 10px; }
  .heading { align-items: flex-start; }
}
.meta, .notes { overflow-wrap: anywhere; }
.meta span, .notice, .tools { font-size: 14px; color: var(--vp-c-text-2); }
.tools, nav { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.tools { justify-content: space-between; margin-bottom: 18px; }
.notice { margin-bottom: 14px; }
input {
  padding: 8px 14px;
  width: min(100%, 360px);
  min-height: 44px;
  border-radius: 10px;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
}
input:focus-visible, button:focus-visible { outline: 2px solid var(--vp-c-brand-1); }
ol { scroll-margin-top: calc(var(--vp-nav-height) + 16px); outline: none; }
nav { min-height: 44px; gap: 4px; justify-content: center; margin-bottom: 24px; }
nav button, nav span {
  min-width: 28px;
  line-height: 28px;
  border-radius: 7px;
  text-align: center;
  font-size: 14px;
}
nav button:disabled { opacity: .4; }
nav button:enabled:hover { background: var(--vp-c-default-soft); }
nav button[aria-current], nav button[aria-current]:hover {
  background: var(--vp-c-text-1);
  color: var(--vp-c-bg);
}
@media (pointer: coarse), (max-width: 700px) {
  nav { gap: 0; margin-inline: -16px; }
  nav button { min-width: 44px; min-height: 44px; }
  nav span { min-width: 12px; }
  nav button:first-child, nav button:last-child { order: 1; width: 50%; }
  .meta { flex-wrap: wrap; }
  .tools { gap: 6px; margin-bottom: 12px; }
}
</style>
