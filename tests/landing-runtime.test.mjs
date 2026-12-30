import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { computed, effectScope, markRaw, nextTick, ref, watch } from 'vue'
import { parse } from '@vue/compiler-sfc'

/** Execute the actual setup script with Vue reactivity and controllable browser deliveries. */
const component = (t, name, exports, {
  props = {}, demoUrl = '', media = false, observeNearViewport = () => () => {},
} = {}) => {
  const filename = new URL(`../docs/.vitepress/theme/components/${name}.vue`, import.meta.url)
  const { descriptor } = parse(readFileSync(filename, 'utf8'))
  const shared = readFileSync(new URL('../docs/.vitepress/theme/lib/use-demo-frame.js', import.meta.url), 'utf8')
  const source = (shared.replace('export function', 'function') + '\n' + descriptor.scriptSetup.content)
    .replace(/^import .*\n/gm, '')
    .replaceAll('import.meta.env.VITE_DEMO_URL', 'DEMO_URL')
  const mounted = []
  const unmounted = []
  const frames = new Map()
  const timers = new Map()
  const deferred = []
  const observers = []
  const isDark = ref(false)
  const locale = ref('zh-CN')
  let id = 0
  let now = 0
  let disposed = false
  const events = (extra = {}) => ({
    ...extra,
    listeners: new Map(),
    addEventListener(name, callback) { this.listeners.set(name, callback) },
    removeEventListener(name, callback) {
      if (this.listeners.get(name) === callback) this.listeners.delete(name)
    },
  })
  const motionQuery = events({ matches: media })
  const window = events({
    location: { protocol: 'https:', href: 'https://site.test/', origin: 'https://site.test' },
    innerHeight: 100,
    scrollY: 0,
    matchMedia: () => motionQuery,
  })
  const document = events({ hidden: false })
  const scope = effectScope()
  const tracked = []
  const context = vm.createContext({
    console, URL, URLSearchParams, computed, ref, watch, nextTick,
    window, document, DEMO_URL: demoUrl,
    track: (event, props) => tracked.push([event, props]),
    featureShot: (shot, dark, loc) => `${loc === 'en-US' ? '/features/en' : '/features'}/${shot}-${dark ? 'dark' : 'light'}.webp`,
    performance: { now: () => now },
    defineProps: () => ({ src: '', anchor: null, blocker: null, ...props }),
    defineEmits: () => () => {},
    useData: () => ({ isDark }),
    useI18n: () => ({ t: (key) => key, locale }),
    onMounted: (callback) => mounted.push(callback),
    onUnmounted: (callback) => unmounted.push(callback),
    afterPageLoad: (callback) => {
      const task = { callback, cancelled: false }
      deferred.push(task)
      return () => { task.cancelled = true }
    },
    observeNearViewport,
    requestAnimationFrame: (callback) => { frames.set(++id, callback); return id },
    cancelAnimationFrame: (key) => frames.delete(key),
    setTimeout: (callback, delay) => { timers.set(++id, { callback, delay }); return id },
    clearTimeout: (key) => timers.delete(key),
    Image: class { removeAttribute() {} },
    IntersectionObserver: class {
      constructor(callback) { this.callback = callback; observers.push(this) }
      observe() {}
      disconnect() { this.disconnected = true }
    },
  })
  const api = scope.run(() => vm.runInContext(
    `(function () { ${source}\nreturn { ${exports.join(', ')} } })()`,
    context,
    { filename: filename.pathname }
  ))
  api.onMessage = event => window.listeners.get('message')?.(event)
  const unmount = () => {
    if (disposed) return
    disposed = true
    scope.stop()
    unmounted.forEach((callback) => callback())
  }
  t.after(unmount)
  return {
    api, isDark, locale, frames, timers, observers, window, document, motionQuery, unmount, tracked,
    mount: () => mounted.forEach((callback) => callback()),
    afterLoad: () => deferred.filter((task) => !task.cancelled).forEach(({ callback }) => callback()),
    frame: () => {
      const callbacks = [...frames.values()]
      frames.clear()
      now += 40
      callbacks.forEach((callback) => callback(now))
    },
    timeout: (delay) => {
      for (const [key, task] of timers) {
        if (task.delay !== delay) continue
        timers.delete(key)
        task.callback()
      }
    },
  }
}

const shell = (t, options) => component(t, 'AppShell', [
  'frameSrc', 'frameKey', 'frameEl', 'setFrame', 'startDemo', 'onFrameLoad',
  'loading', 'timedOut', 'showFrame', 'previewStatus', 'windowEl',
], options)

const frame = (name) => markRaw({
  contentWindow: { name, posted: [], postMessage(data, origin) { this.posted.push([data, origin]) } },
  contentDocument: null,
})
// 消息对象在 vm 里创建，原型不同于测试这边，先过一遍 JSON 再比
const plain = (value) => JSON.parse(JSON.stringify(value))
const ready = (source, origin = 'https://site.test') => ({
  source: source.contentWindow,
  origin,
  data: { type: 'demo-shell-ready' },
})

test('打开与切换预览都自动启动当前应用，只接受对应的就绪消息，失败后可以重试', (t) => {
  const env = component(t, 'ScenePreview', [
    'viewer', 'select', 'frameSrc', 'setFrame', 'startDemo', 'loading', 'showFrame', 'timedOut',
  ], {
    props: { items: [{ app: 'chat' }, { app: 'mindmap' }], initial: 1 },
    demoUrl: 'https://demo.test/shell.html',
  })
  const { api } = env
  let revealed = false
  api.viewer.value = {
    showModal() {},
    querySelector(selector) {
      assert.equal(selector, '[aria-pressed="true"]')
      return { scrollIntoView() { revealed = true } }
    }
  }
  env.locale.value = 'en-US'
  env.isDark.value = true
  assert.equal(api.showFrame.value, false)
  env.mount()
  assert.equal(revealed, true)
  assert.equal(api.showFrame.value, true)
  assert.equal(api.loading.value, true)
  assert.equal(env.timers.size, 1)
  const url = new URL(api.frameSrc.value)
  assert.equal(url.origin + url.pathname, 'https://site.test/demo/app.html')
  assert.deepEqual(Object.fromEntries(url.searchParams), { app: 'mindmap', theme: 'dark', lang: 'en' })
  const first = frame('first')
  api.setFrame(first)
  api.select(1)
  api.select(0)
  assert.equal(api.showFrame.value, true)
  assert.equal(env.timers.size, 1)
  assert.deepEqual(env.tracked.map(([, props]) => props.trigger), ['mindmap', 'chat'])
  assert.equal(new URL(api.frameSrc.value).searchParams.get('app'), 'chat')

  const second = frame('second')
  const message = (source, app = 'chat', type = 'demo-app-ready') => ({
    ...ready(source), data: { type, app },
  })
  api.setFrame(second)
  api.onMessage(ready(second))
  api.onMessage(message(first))
  api.onMessage(message(second, 'mindmap'))
  api.onMessage({ ...message(second), origin: 'https://unrelated.test' })
  assert.equal(api.loading.value, true)
  api.onMessage(message(second, 'chat', 'demo-app-error'))
  assert.equal(api.timedOut.value, true)
  assert.ok(api.startDemo())
  const retry = frame('retry')
  api.setFrame(retry)
  api.onMessage(message(second))
  assert.equal(api.loading.value, true)
  api.onMessage(message(retry))
  assert.equal(api.loading.value, false)
  env.unmount()
  assert.equal(env.timers.size, 0)
  assert.equal(env.window.listeners.size, 0)
})

test('demo URL overrides both themes without losing query values or fragments', async (t) => {
  const env = shell(t, {
    demoUrl: 'https://demo.test/demo.html?theme=dark&theme=light&source=home#intro',
  })
  env.mount()
  for (const dark of [false, true, false]) {
    env.isDark.value = dark
    await nextTick()
    const url = new URL(env.api.frameSrc.value)
    assert.deepEqual(url.searchParams.getAll('theme'), [dark ? 'dark' : 'light'])
    assert.equal(url.searchParams.get('source'), 'home')
    assert.equal(url.hash, '#intro')
    assert.equal(url.origin + url.pathname, 'https://demo.test/demo.html')
  }
})

test('demo opens the poster scene unless the override already names one', (t) => {
  const mirror = shell(t)
  mirror.mount()
  const mirrorUrl = new URL(mirror.api.frameSrc.value, 'https://site.test')
  assert.equal(mirrorUrl.pathname, '/demo/index.html')
  assert.equal(mirrorUrl.searchParams.get('scene'), 'demo-anki-cards')

  const pinned = shell(t, { demoUrl: 'https://demo.test/demo.html?scene=demo-pdf-deepread' })
  pinned.mount()
  assert.deepEqual(new URL(pinned.api.frameSrc.value).searchParams.getAll('scene'), ['demo-pdf-deepread'])
})

test('demo interface follows the page language', async (t) => {
  const env = shell(t, { demoUrl: 'https://demo.test/demo.html?lang=en' })
  env.mount()
  assert.equal(new URL(env.api.frameSrc.value).searchParams.get('lang'), null)
  env.locale.value = 'en-US'
  await nextTick()
  assert.deepEqual(new URL(env.api.frameSrc.value).searchParams.getAll('lang'), ['en'])
})

test('ready starts playback only in the frame that reported it', async (t) => {
  const env = shell(t)
  env.mount()
  env.api.startDemo()
  const retired = frame('retired')
  env.api.setFrame(retired)
  env.isDark.value = true
  await nextTick()
  env.api.onMessage(ready(retired))
  assert.deepEqual(retired.contentWindow.posted, [])

  env.api.setFrame(null)
  const current = frame('current')
  env.api.setFrame(current)
  env.api.onMessage(ready(current, 'https://unrelated.test'))
  env.api.onMessage({ ...ready(current), data: { type: 'unrelated' } })
  assert.deepEqual(current.contentWindow.posted, [])
  assert.equal(env.api.loading.value, true)

  env.api.onMessage(ready(current))
  assert.equal(env.api.loading.value, false)
  assert.deepEqual(plain(current.contentWindow.posted), [[{ type: 'demo:activate' }, 'https://site.test']])
})

test('theme reload invalidates old ready messages before and after the DOM patch', async (t) => {
  const env = shell(t)
  env.mount()
  env.api.startDemo()
  const oldFrame = frame('light')
  env.api.setFrame(oldFrame)
  env.api.onMessage(ready(oldFrame))
  assert.equal(env.api.loading.value, false)
  const oldKey = env.api.frameKey.value

  env.isDark.value = true
  // No nextTick or ref replacement yet: the old iframe still occupies frameEl.
  assert.equal(env.api.frameEl.value, oldFrame)
  assert.equal(env.api.frameKey.value, oldKey + 1)
  assert.equal(env.api.loading.value, true)
  env.api.onMessage(ready(oldFrame))
  assert.equal(env.api.loading.value, true)
  await nextTick()
  env.api.onMessage(ready(oldFrame))
  assert.equal(env.api.loading.value, true)

  env.api.setFrame(null)
  const newFrame = frame('dark')
  env.api.setFrame(newFrame)
  env.api.onMessage(ready(oldFrame))
  env.api.onMessage(ready(newFrame, 'https://unrelated.test'))
  env.api.onMessage({ ...ready(newFrame), data: { type: 'unrelated' } })
  assert.equal(env.api.loading.value, true)
  env.api.onMessage(ready(newFrame))
  assert.equal(env.api.loading.value, false)
})

test('manual retry rejects the previous iframe and accepts current ready before load', async (t) => {
  const env = shell(t)
  env.mount()
  env.api.startDemo()
  const oldFrame = frame('timed-out')
  env.api.setFrame(oldFrame)
  env.timeout(15000)
  assert.equal(env.api.timedOut.value, true)

  env.api.startDemo()
  assert.equal(env.api.frameKey.value, 1)
  assert.equal(env.api.timedOut.value, false)
  env.api.onMessage(ready(oldFrame))
  assert.equal(env.api.loading.value, true)
  await nextTick()
  const currentFrame = frame('retry')
  env.api.setFrame(currentFrame)
  env.api.onMessage(ready(currentFrame))
  assert.equal(env.api.loading.value, false)
  env.api.onFrameLoad({ currentTarget: currentFrame })
  env.timeout(15000)
  assert.equal(env.api.timedOut.value, false)
  assert.equal(env.api.loading.value, false)
  assert.equal(env.timers.size, 0)
})

test('demo start, retry and readiness are tracked once each', async (t) => {
  const env = shell(t)
  env.mount()
  env.api.startDemo('pointer')
  env.api.startDemo('focus')
  env.timeout(15000)
  env.api.startDemo('button')
  await nextTick()
  const current = frame('tracked')
  env.api.setFrame(current)
  env.api.onMessage(ready(current))
  env.api.onMessage(ready(current))
  assert.deepEqual(JSON.parse(JSON.stringify(env.tracked)), [
    ['demo_start', { trigger: 'pointer' }],
    // 超时后再点是重试，不再算一次新的开始
    ['demo_start', { trigger: 'retry' }],
    ['demo_ready', { seconds: '0' }],
  ])
})

test('cross-origin load fallback ignores a retiring frame and safely handles access denial', (t) => {
  const env = shell(t, { demoUrl: 'https://demo.test/demo.html' })
  env.mount()
  env.api.startDemo()
  const oldFrame = frame('old-remote')
  env.api.setFrame(oldFrame)
  env.isDark.value = true
  env.api.onFrameLoad({ currentTarget: oldFrame })
  assert.equal([...env.timers.values()].some(({ delay }) => delay === 600), false)

  const currentFrame = markRaw({
    contentWindow: { postMessage() {} },
    get contentDocument() { throw new Error('SecurityError') },
  })
  env.api.setFrame(currentFrame)
  env.api.onFrameLoad({ currentTarget: oldFrame })
  assert.equal([...env.timers.values()].some(({ delay }) => delay === 600), false)
  assert.doesNotThrow(() => env.api.onFrameLoad({ currentTarget: currentFrame }))
  env.timeout(600)
  assert.equal(env.api.loading.value, false)
})

test('触屏上首屏只按需原位启动，离开页面后不再响应旧消息', (t) => {
  const env = shell(t, {
    media: true,
    observeNearViewport(_, deliver) {
      deliver(true)
      return () => {}
    },
  })
  env.mount()
  env.afterLoad()
  assert.equal(env.api.showFrame.value, false)
  let focused = false
  env.api.windowEl.value = markRaw({
    focus({ preventScroll }) { focused = preventScroll },
    parentElement: { scrollIntoView() { assert.fail('启动演示不应强制翻页') } }
  })
  env.api.startDemo()
  assert.equal(focused, true)
  assert.equal(env.api.showFrame.value, true)
  const live = frame('touch')
  env.api.setFrame(live)
  env.unmount()
  env.api.onMessage(ready(live))
  assert.deepEqual(live.contentWindow.posted, [])
  assert.equal(env.api.showFrame.value, false)
  assert.equal(env.timers.size, 0)
})

test('caption announces loading, clears once ready and exposes a retry after timeout', t => {
  const env = shell(t)
  env.mount()
  assert.equal(env.api.previewStatus.value, '')
  env.api.startDemo()
  assert.equal(env.api.previewStatus.value, 'appShell.opening')
  const live = frame('live')
  env.api.setFrame(live)
  env.api.onMessage(ready(live))
  assert.equal(env.api.previewStatus.value, '')

  const slow = shell(t)
  slow.mount()
  slow.api.startDemo()
  slow.api.setFrame(frame('stuck'))
  slow.timeout(15000)
  assert.equal(slow.api.timedOut.value, true)
  assert.equal(slow.api.previewStatus.value, 'appShell.delayed')

  // 图注里那行是按状态渲染的：空串必须真的不占位，否则留下一条空的 role="status"
  const template = parse(
    readFileSync(new URL('../docs/.vitepress/theme/components/AppShell.vue', import.meta.url), 'utf8')
  ).descriptor.template.content
  assert.match(template, /<span v-if="previewStatus" role="status">/)
})

const desktop = (t, options = {}) => component(t, 'DesktopDemo', [
  'viewer', 'viewerOpen', 'openViewer', 'resetViewer', 'stageEl', 'pannable',
  'frameSrc', 'setFrame', 'startDemo', 'loading', 'showFrame', 'status', 'stageSize', 'screenStyle', 'keepWindowFocus',
], { media: true, props: { art: 'workbench', alt: '' }, ...options })

test('desktop waits for an explicit action and releases its frame and timeout on close', (t) => {
  const env = desktop(t)
  let opened = false
  env.api.viewer.value = markRaw({ showModal() { opened = true } })
  env.api.stageEl.value = markRaw({ clientWidth: 1368, clientHeight: 780 })
  env.mount()
  env.afterLoad()
  assert.equal(env.api.showFrame.value, false)
  env.api.openViewer()
  assert.ok(opened)
  assert.equal(env.api.stageSize.value.width, 1368)
  assert.equal(env.api.showFrame.value, true)
  assert.equal(env.timers.size, 1)
  env.api.resetViewer()
  assert.equal(env.timers.size, 0)
  assert.equal(env.api.showFrame.value, false)
})

test('desktop demo opens the study desktop in the current theme', async (t) => {
  const env = desktop(t)
  env.mount()
  for (const dark of [false, true]) {
    env.isDark.value = dark
    await nextTick()
    const url = new URL(env.api.frameSrc.value, 'https://site.test')
    assert.equal(url.pathname, '/demo/index.html')
    assert.equal(url.searchParams.get('desktop'), '1')
    assert.equal(url.searchParams.get('theme'), dark ? 'dark' : 'light')
    assert.equal(url.searchParams.get('scene'), 'demo-anki-cards')
  }
})

test('desktop demo opens the English interface on English pages', async (t) => {
  const env = desktop(t)
  env.mount()
  assert.equal(new URL(env.api.frameSrc.value, 'https://site.test').searchParams.get('lang'), null)
  env.locale.value = 'en-US'
  await nextTick()
  assert.equal(new URL(env.api.frameSrc.value, 'https://site.test').searchParams.get('lang'), 'en')
})

test('窄屏学习桌面在可横向滑动的区域里启动，无需等待图片加载', (t) => {
  const env = desktop(t, { media: false })
  env.mount()
  env.afterLoad()
  env.api.viewer.value = markRaw({ showModal() {} })
  env.api.stageEl.value = markRaw({
    clientWidth: 896, clientHeight: 560, parentElement: { clientWidth: 390 },
  })
  env.api.openViewer()
  assert.equal(env.api.viewerOpen.value, true)
  assert.equal(env.api.showFrame.value, true)
  assert.equal(env.api.pannable.value, true)
  const live = frame('touch')
  env.api.setFrame(live)
  env.api.onMessage(ready(live))
  assert.equal(env.api.loading.value, false)
  assert.equal(env.api.status.value, '')
})

test('desktop demo only trusts ready from the frame it is showing', async (t) => {
  const env = desktop(t)
  env.mount()
  assert.equal(env.api.status.value, 'home.desktop.live.waiting')
  env.api.startDemo()
  assert.equal(env.api.status.value, 'home.desktop.live.loading')
  const light = frame('light')
  env.api.setFrame(light)
  // 换主题就是换一份演示，旧 iframe 的 ready 不算
  env.isDark.value = true
  await nextTick()
  env.api.onMessage(ready(light))
  assert.equal(env.api.loading.value, true)

  env.api.setFrame(null)
  const dark = frame('dark')
  env.api.setFrame(dark)
  env.api.onMessage(ready(dark, 'https://unrelated.test'))
  assert.equal(env.api.loading.value, true)
  env.api.onMessage(ready(dark))
  assert.equal(env.api.loading.value, false)
  assert.equal(env.api.status.value, '')
})

test('the desktop keeps keyboard focus on window changes without taking it back from the page', (t) => {
  const env = desktop(t)
  const live = frame('desktop')
  live.contentDocument = {}
  live.matches = (selector) => selector === ':hover'
  env.api.setFrame(live)
  env.document.hasFocus = () => true
  env.document.body = {}
  env.document.activeElement = env.document.body
  const target = {
    isConnected: true,
    ownerDocument: live.contentDocument,
    matches: (selector) => selector === '.wb-window-focused',
    focus: ({ preventScroll }) => {
      assert.ok(preventScroll)
      env.document.activeElement = live
    },
  }
  env.api.keepWindowFocus({ target, relatedTarget: null })
  env.frame()
  assert.equal(env.document.activeElement, live)

  env.api.keepWindowFocus({ target, relatedTarget: null })
  const pageLink = {}
  env.document.activeElement = pageLink
  env.frame()
  assert.equal(env.document.activeElement, pageLink)

  env.document.activeElement = env.document.body
  env.api.keepWindowFocus({ target, relatedTarget: null })
  env.api.setFrame(null)
  env.frame()
  assert.equal(env.document.activeElement, env.document.body)
})

test('desktop demo renders 1:1 on common stages, shrinks narrow or short ones and enlarges ultrawide ones', (t) => {
  const env = desktop(t)
  const style = (width, height) => {
    env.api.stageSize.value = { width, height }
    return plain(env.api.screenStyle.value)
  }
  // 笔记本到 1080p：舞台多大就开多大
  assert.deepEqual(style(1500, 800), { width: '1500px', height: '800px', transform: 'none' })
  // 窄舞台按 1440 宽渲染再缩小：两扇窗加小组件放得下
  assert.deepEqual(style(960, 600), { width: '1440px', height: '900px', transform: 'scale(0.6667)' })
  // 矮舞台按 720 高渲染：窗口不伸进 Dock 带
  assert.deepEqual(style(1300, 560), { width: '1671px', height: '720px', transform: 'scale(0.7778)' })
  // 超宽舞台按 1920 宽渲染再放大：不会只占左边一角
  assert.deepEqual(style(2400, 1200), { width: '1920px', height: '960px', transform: 'scale(1.25)' })
})

test('unsafe demo sources never create a frame, timer or message listener', t => {
  for (const demoUrl of ['http://demo.test/', 'data:text/html,hello', 'https://[']) {
    const env = shell(t, { demoUrl })
    env.mount()
    env.api.startDemo()
    assert.equal(env.api.previewStatus.value, 'appShell.unavailable')
    assert.equal(env.api.showFrame.value, false)
    assert.equal(env.window.listeners.has('message'), false)
    assert.equal(env.timers.size, 0)
  }
})

test('a late ready can recover a timeout but activates only once', t => {
  const env = shell(t)
  env.mount()
  env.api.startDemo()
  const live = frame('slow')
  env.api.setFrame(live)
  env.timeout(15000)
  env.api.onMessage(ready(live))
  env.api.onMessage(ready(live))
  assert.equal(env.api.loading.value, false)
  assert.equal(env.api.timedOut.value, false)
  assert.equal(live.contentWindow.posted.length, 1)
  assert.equal(env.window.listeners.has('message'), false)
})

test('a wide viewport stays on the poster until activated, even after resize', t => {
  const env = shell(t, { observeNearViewport(_, deliver) { deliver(true); return () => {} } })
  env.mount()
  env.afterLoad()
  for (const narrow of [true, false]) {
    env.motionQuery.matches = narrow
    env.motionQuery.listeners.get('change')()
    assert.equal(env.api.showFrame.value, false)
  }
  assert.equal(env.timers.size, 0)
  assert.equal(env.tracked.length, 0)
  env.api.startDemo()
  assert.equal(env.api.showFrame.value, true)
})

test('changing the demo layout releases its iframe and cancels pending callbacks', t => {
  const env = shell(t)
  env.mount()
  env.api.startDemo()
  const live = frame('wide')
  env.api.setFrame(live)
  assert.equal(env.api.showFrame.value, true)
  env.motionQuery.matches = true
  env.motionQuery.listeners.get('change')()
  env.api.onMessage(ready(live))
  assert.equal(env.api.showFrame.value, false)
  assert.equal(env.timers.size, 0)
  assert.equal(live.contentWindow.posted.length, 0)
  env.unmount()
  assert.equal(env.window.listeners.size, 0)
  assert.equal(env.document.listeners.size, 0)
})

test('a queued close from the last dialog session cannot tear down the current frame', t => {
  const env = desktop(t)
  const viewer = markRaw({ open: false, showModal() { this.open = true } })
  env.api.viewer.value = viewer
  env.mount()
  env.api.openViewer()
  viewer.open = false
  env.api.resetViewer()
  env.api.openViewer()
  env.api.resetViewer()
  assert.equal(env.api.showFrame.value, true)
  env.unmount()
  assert.equal(env.timers.size, 0)
  assert.equal(env.window.listeners.size, 0)
})
