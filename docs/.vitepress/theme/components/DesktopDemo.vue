<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'
import { useI18n } from '../i18n/index.js'
import { useDemoFrame } from '../lib/use-demo-frame.js'
import DemoSplit from './DemoSplit.vue'
import FeatureShot from './FeatureShot.vue'

// 两扇窗需要桌面宽度。窄屏用可横向滚动的舞台，保持窗口可以点按。
const NATIVE_WIDTH = { min: 1440, max: 1920 }
const NATIVE_MIN_HEIGHT = 720

const props = defineProps({
  /** 海报截图，对应 features/<art>-light|dark.webp */
  art: { type: String, default: 'workbench' },
  alt: { type: String, default: '' }
})

const { isDark } = useData()
const { t, tm, locale } = useI18n()

const viewer = ref(null)
const viewerOpen = ref(false)
const stageEl = ref(null)
const pannable = ref(false)
const atLeft = ref(true)
const atRight = ref(false)
const stageSize = ref({ width: 0, height: 0 })
const steps = computed(() => {
  const items = tm('home.desktop.live.steps')
  return pannable.value ? [tm('home.desktop.live.narrowStep'), ...items.slice(1)] : items
})

const {
  mounted, canEmbed, showFrame, loading, timedOut, frameEl, frameKey, frameSrc,
  setFrame, startDemo, exitDemo, onFrameLoad
} = useDemoFrame({ isDark, locale, desktop: true, onReady: setupFrame })

/**
 * 应用的渲染尺寸：宽取舞台宽夹在 NATIVE_WIDTH 里，高不足 NATIVE_MIN_HEIGHT 时再按高缩，
 * 渲染框和舞台同比例，整体缩放进舞台
 */
const screenStyle = computed(() => {
  const { width, height } = stageSize.value
  if (!width || !height) return {}
  const nativeWidth = Math.min(Math.max(width, NATIVE_WIDTH.min), NATIVE_WIDTH.max)
  const scale = Math.min(width / nativeWidth, height / NATIVE_MIN_HEIGHT)
  return {
    width: `${Math.round(width / scale)}px`,
    height: `${Math.round(height / scale)}px`,
    transform: scale === 1 ? 'none' : `scale(${Number(scale.toFixed(4))})`
  }
})

const openViewer = () => {
  if (!canEmbed.value) return
  viewer.value.showModal()
  viewerOpen.value = true
  stageEl.value?.parentElement?.scrollTo?.({ left: 0, behavior: 'instant' })
  measure()
  startDemo()
}

const resetViewer = () => {
  // close 事件异步派发，忽略已经重新打开的弹窗。
  if (viewer.value?.open) return
  viewerOpen.value = false
  exitDemo()
}

const status = computed(() => {
  if (!canEmbed.value) return ''
  if (timedOut.value) return t('home.desktop.live.delayed')
  if (showFrame.value) return loading.value ? t('home.desktop.live.loading') : ''
  return t('home.desktop.live.waiting')
})

let resizeObserver = null

// 从对话进入闪卡时，浏览器可能把焦点退回外层页面，空格就会翻整页。
// 仅在鼠标仍在桌面上、没有新焦点时恢复当前窗口。快捷键由客户端处理。
const keepWindowFocus = ({ target, relatedTarget }) => {
  if (relatedTarget || !target.matches('.wb-window-focused')) return
  requestAnimationFrame(() => {
    if (!document.hasFocus() || document.activeElement !== document.body) return
    if (!frameEl.value?.matches(':hover') || target.ownerDocument !== frameEl.value.contentDocument) return
    if (target.isConnected && target.matches('.wb-window-focused')) {
      target.focus({ preventScroll: true })
    }
  })
}

function setupFrame() {
  try {
    const doc = frameEl.value?.contentDocument
    doc?.addEventListener('focusout', keepWindowFocus)
    doc?.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !event.defaultPrevented) viewer.value?.close()
    })
  } catch {
    // 跨域调试地址读不到 contentDocument，保持原样
  }
}

// 桌面应用会接管部分触摸手势，窄屏也提供左右按钮平移视野。
function pan(direction) {
  const viewport = stageEl.value.parentElement
  viewport.scrollBy({ left: direction * viewport.clientWidth * .8 })
}

function updatePan() {
  const viewport = stageEl.value?.parentElement
  if (!viewport) return
  const max = stageEl.value.clientWidth - viewport.clientWidth
  pannable.value = max > 1
  atLeft.value = viewport.scrollLeft <= 1
  atRight.value = viewport.scrollLeft >= max - 1
}

const measure = () => {
  const stage = stageEl.value
  if (!stage) return
  const width = Math.round(stage.clientWidth)
  const height = Math.round(stage.clientHeight)
  updatePan()
  if (width !== stageSize.value.width || height !== stageSize.value.height) stageSize.value = { width, height }
}

onMounted(() => {
  if (typeof ResizeObserver !== 'undefined' && stageEl.value) {
    resizeObserver = new ResizeObserver(measure)
    resizeObserver.observe(stageEl.value)
    resizeObserver.observe(stageEl.value.parentElement)
  }
})

onUnmounted(() => {
  resizeObserver?.disconnect()
})
</script>

<template>
  <slot :canEmbed="canEmbed" :openViewer="openViewer" />
  <figure class="dd">
    <button type="button" class="dd__preview" aria-haspopup="dialog"
      :aria-label="t('home.desktop.live.start')"
      @click="openViewer">
      <FeatureShot :name="art" :alt="alt" :fallback="t('home.desktop.live.start')" />
      <span v-if="mounted" class="dd__launch" aria-hidden="true">
        <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
          <path d="M2 7V2h5m2 0h5v5m0 2v5H9m-2 0H2V9" />
        </svg>
      </span>
    </button>

    <dialog ref="viewer" class="dd-viewer demo-dialog"
      :aria-label="t('home.desktop.live.title')"
      @close="resetViewer" @click.self="viewer.close()">
      <DemoSplit :open="viewerOpen" :title="t('home.desktop.title')"
        :intro="t('home.desktop.live.hint')" :steps="steps"
        :link="t('home.desktop.link')" :close-label="t('home.desktop.live.close')"
        :status="status" :timed-out="timedOut" @close="viewer.close()" @retry="startDemo()">
        <template #tools>
          <template v-if="viewerOpen && pannable && !loading">
            <button v-for="direction in [-1, 1]" :key="direction" type="button"
              :disabled="direction < 0 ? atLeft : atRight"
              :aria-label="t(direction < 0 ? 'home.desktop.live.left' : 'home.desktop.live.right')"
              @click="pan(direction)">
              <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor"
                stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path :d="direction < 0 ? 'M12 5l-5 5 5 5' : 'M8 5l5 5-5 5'" />
              </svg>
            </button>
          </template>
        </template>
        <div class="dd-viewer__scroll" @scroll="updatePan">
          <div ref="stageEl" class="dd__stage" :aria-busy="showFrame && loading">
            <div class="dd__screen" :inert="loading" :style="screenStyle">
              <iframe
                v-if="showFrame"
                :key="frameKey"
                :ref="setFrame"
                class="dd__frame"
                :src="frameSrc"
                :title="t('home.desktop.live.title')"
                @load="onFrameLoad"
              />
            </div>
            <!-- 沿用页面上的桌面预览，应用准备好再接管画面。 -->
            <Transition name="dd-poster">
              <FeatureShot v-if="showFrame && loading" class="dd__poster" :name="art" alt=""
                :fallback="status" />
            </Transition>
          </div>
        </div>
      </DemoSplit>
    </dialog>
  </figure>
</template>

<style scoped>
.dd { margin: 0; min-width: 0; }
.dd__preview {
  position: relative;
  display: block;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--lp-hair);
  border-radius: var(--lp-radius-panel);
  box-shadow: 0 12px 40px #0001;
  cursor: pointer;
}
.dd__launch {
  position: absolute;
  bottom: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  height: 40px;
  gap: 8px;
  padding-inline: 12px;
  background: #18181bf2;
  color: white;
  font-size: 14px;
  line-height: 1.45;
  font-weight: 550;
  white-space: nowrap;
  border-radius: var(--lp-radius-pill);
  box-shadow: 0 3px 14px #0003;
}
.dd__preview:hover .dd__launch { background: #000; }
@media (max-width: 767px) {
  .dd__launch { bottom: 8px; right: 8px; height: 30px; font-size: 12px; padding-inline: 8px; }
}
.dd-viewer__scroll { position: absolute; inset: 0; overflow: auto; overscroll-behavior: contain; }
.dd__stage { position: relative; height: 100%; min-width: 100%; overflow: hidden; }
@media (max-width: 900px) {
  .dd__stage { aspect-ratio: 1440 / 900; max-width: 240%; }
}
@media (prefers-reduced-motion: no-preference) {
  .dd-viewer__scroll { scroll-behavior: smooth; }
}
.dd__screen { position: absolute; inset: 0; transform-origin: top left; }
.dd__frame { display: block; width: 100%; height: 100%; border: 0; }
.dd__poster {
  position: absolute;
  inset: -8px;
  background: var(--vp-c-bg-soft);
}
.dd__poster :deep(picture) { width: 100%; height: 100%; }
.dd__poster :deep(.fs__img) {
  position: absolute;
  inset: 0;
  height: 100%;
  filter: blur(3px);
  object-fit: cover;
  object-position: top;
}
.dd-poster-leave-active { pointer-events: none; }
@media (prefers-reduced-motion: no-preference) {
  .dd-poster-leave-active { transition: opacity .2s ease; }
  .dd-poster-leave-to { opacity: 0; }
}
</style>
