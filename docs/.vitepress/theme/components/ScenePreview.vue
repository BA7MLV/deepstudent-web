<script setup>
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { useI18n } from '../i18n/index.js'
import { useDemoFrame } from '../lib/use-demo-frame.js'
import { previewShot } from '../utils/feature-shot.js'
import DemoSplit from './DemoSplit.vue'

const props = defineProps({
  items: { type: Array, required: true },
  initial: { type: Number, required: true }
})
const emit = defineEmits(['close'])
const { t, locale } = useI18n()
const { isDark } = useData()
const viewer = ref(null)
const index = ref(props.initial)
const current = computed(() => props.items[index.value])
const title = computed(() => t('home.features.preview', {
  title: current.value.tab ?? current.value.text
}))
const shot = device => previewShot(current.value.app, device, isDark.value, locale.value)

const {
  showFrame, loading, timedOut, frameEl, frameKey, frameSrc,
  setFrame, startDemo, exitDemo, onFrameLoad
} = useDemoFrame({
  isDark, locale, app: () => current.value.app,
  onReady() {
    // 焦点在同源应用里时，外层 dialog 收不到按键。
    frameEl.value?.contentDocument?.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !event.defaultPrevented) viewer.value?.close()
    })
  }
})

function select(next) {
  if (index.value === next) return
  exitDemo()
  index.value = next
  startDemo(current.value.app)
}

const status = computed(() => {
  if (timedOut.value) return t('home.preview.unavailable')
  return loading.value ? t('appShell.opening') : ''
})

onMounted(() => {
  viewer.value.showModal()
  viewer.value.querySelector('[aria-pressed="true"]')?.scrollIntoView({
    inline: 'nearest', block: 'nearest', behavior: 'instant'
  })
  startDemo(current.value.app)
})
</script>

<template>
  <dialog ref="viewer" class="scene-preview demo-dialog" :aria-label="title"
    @close="emit('close')" @click.self="viewer.close()">
    <DemoSplit :title="current.tab ?? current.text" :intro="current.hint" :steps="current.steps"
      :link="current.link" :close-label="t('home.preview.close')" :status="status"
      :timed-out="timedOut" @retry="startDemo(current.app)" @close="viewer.close()">
      <div class="scene-stage" :aria-busy="loading">
        <iframe v-if="showFrame" :key="frameKey" :ref="setFrame" :src="frameSrc" :title="title"
          :inert="loading" @load="onFrameLoad" />
        <!-- 海报与应用并行加载。只等应用的就绪信号，图片迟到或失败都不挡操作。 -->
        <Transition name="scene-poster">
          <picture v-if="loading" :key="current.app" :data-loading="status">
            <source media="(max-width: 767px) and (orientation: portrait)" :srcset="shot('mobile')" />
            <img :src="shot('desktop')" alt="" decoding="async"
              @error="$event.currentTarget.hidden = true" @load="$event.currentTarget.hidden = false" />
          </picture>
        </Transition>
      </div>
      <template #switcher>
        <div class="scene-options">
          <button v-for="(item, i) in items" :key="item.app" type="button"
            :aria-pressed="i === index" @click="select(i)">
            <img :src="`/apps/${item.icon ?? item.app}.svg`" width="24" height="24" alt="" />
            {{ item.tab ?? item.text }}
          </button>
        </div>
      </template>
    </DemoSplit>
  </dialog>
</template>

<style scoped>
.scene-stage, .scene-stage picture { position: absolute; inset: 0; }
.scene-stage iframe, .scene-stage img { width: 100%; height: 100%; border: 0; }
.scene-stage picture {
  background: var(--vp-c-bg-soft);
  overflow: hidden;
  pointer-events: none;
}
.scene-stage picture::before {
  content: attr(data-loading);
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: var(--muted);
}
.scene-stage img { position: relative; object-fit: cover; object-position: top; filter: blur(2px); }
.scene-stage img[hidden] { display: none; }
.scene-options {
  display: flex;
  align-self: center;
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: thin;
  gap: 4px;
  padding: 4px;
  border-radius: 16px;
  background: #18181b12;
}
.dark .scene-options { background: #0003; }
.scene-options button {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  white-space: nowrap;
  gap: 8px;
  padding: 4px 16px;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 550;
  line-height: 1.3;
  color: var(--lp-text-2);
}
.scene-options button:hover { background: var(--sn-hover); }
.scene-options button[aria-pressed="true"] {
  color: var(--ink);
  background: var(--vp-c-bg);
  box-shadow: 0 1px 4px #0002;
}
@media (max-width: 900px) {
  .scene-options { width: 100%; gap: 2px; border-radius: 0; background: var(--vp-c-bg-soft); }
  .scene-options button { font-size: 14px; flex: 1; padding: 4px; }
  .scene-options img { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .scene-poster-leave-active { transition: opacity .2s ease; }
  .scene-poster-leave-to { opacity: 0; }
}
</style>
