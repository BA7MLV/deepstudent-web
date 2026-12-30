import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { track } from './analytics.js'

// SSR 只输出海报。开发环境须写全 index.html，避免 /demo/ 被文档路由接管。
function demoURL(src, desktop, dark, locale, app) {
  try {
    const entry = app ? '/demo/app.html' : src || import.meta.env.VITE_DEMO_URL || '/demo/index.html'
    const url = new URL(entry, window.location.href)
    if (!['https:', 'http:'].includes(url.protocol)) return null
    if (window.location.protocol === 'https:' && url.protocol === 'http:') return null
    const query = url.searchParams
    if (desktop) query.set('desktop', '1')
    query.set('theme', dark ? 'dark' : 'light')
    if (locale === 'en-US') query.set('lang', 'en')
    else query.delete('lang')
    if (app) query.set('app', app)
    else if (!query.has('scene')) query.set('scene', 'demo-anki-cards')
    return url
  } catch {
    return null
  }
}

/** 同一时间只接受当前 iframe 的一次 ready。超时后允许迟到的 ready，直到重试或退出。 */
export function useDemoFrame({ isDark, locale, src, app, desktop = false, enabled, onReady }) {
  const mounted = ref(false)
  const url = computed(() => mounted.value && (enabled?.value ?? true)
    ? demoURL(src?.(), desktop, isDark.value, locale.value, app?.()) : null)
  const frameSrc = computed(() => url.value?.href ?? '')
  const canEmbed = computed(() => !!frameSrc.value)
  const phase = ref('idle')
  const showFrame = computed(() => phase.value !== 'idle')
  const loading = computed(() => phase.value !== 'ready')
  const timedOut = computed(() => phase.value === 'timeout')
  const frameKey = ref(0)
  const frameEl = ref(null)
  const metric = app ? 'app_demo' : desktop ? 'desktop_demo' : 'demo'
  let source = null
  let timer
  let startedAt

  const setFrame = frame => {
    frameEl.value = frame
    source = frame?.contentWindow ?? null
  }

  function exitDemo() {
    clearTimeout(timer)
    window.removeEventListener('message', onMessage)
    source = null
    if (showFrame.value) frameKey.value++
    phase.value = 'idle'
  }

  function load() {
    exitDemo()
    if (!canEmbed.value) return
    startedAt = performance.now()
    phase.value = 'loading'
    window.addEventListener('message', onMessage)
    timer = setTimeout(() => { phase.value = 'timeout' }, desktop ? 20000 : 15000)
  }

  function startDemo(trigger = 'button') {
    if (!canEmbed.value || (showFrame.value && !timedOut.value)) return false
    track(`${metric}_start`, { trigger: timedOut.value ? 'retry' : trigger })
    load()
    return true
  }

  function ready() {
    if (!source || !showFrame.value || !loading.value) return
    clearTimeout(timer)
    window.removeEventListener('message', onMessage)
    phase.value = 'ready'
    track(`${metric}_ready`, { seconds: String(Math.round((performance.now() - startedAt) / 1000)) })
    onReady(source, url.value.origin)
  }

  function onMessage(event) {
    if (!source || event.source !== source || event.origin !== url.value?.origin) return
    const { type, app: id } = event.data ?? {}
    if (!app) {
      if (type === 'demo-shell-ready') ready()
      return
    }
    // 单应用演示有独立的消息协议，切换后不能让前一项的消息揭开海报。
    if (id !== app()) return
    if (type === 'demo-app-ready') ready()
    if (type === 'demo-app-error') {
      clearTimeout(timer)
      phase.value = 'timeout'
    }
  }

  // 同源镜像只认应用就绪消息；跨域调试收不到消息，才回退到 load。
  function onFrameLoad(event) {
    if (!source || event.currentTarget !== frameEl.value || !loading.value) return
    if (url.value.origin === window.location.origin) return
    clearTimeout(timer)
    timer = setTimeout(ready, 600)
  }

  // 同步撤销旧窗口，防止 DOM 更新之前收到旧文档的 ready。
  watch(frameSrc, () => { if (showFrame.value) load() }, { flush: 'sync' })
  onMounted(() => { mounted.value = true })
  onUnmounted(() => {
    mounted.value = false
    exitDemo()
  })
  return {
    mounted, canEmbed, showFrame, loading, timedOut, frameEl, frameKey, frameSrc,
    setFrame, startDemo, exitDemo, onFrameLoad
  }
}
