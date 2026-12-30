<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { useI18n } from '../i18n/index.js'
import { guideShotSizes } from '../utils/feature-shot.js'
import zhShots from '../../data/guide-shots.json'
import enShots from '../../data/guide-shots-en.json'

// Each guide can show one or more device and theme variants from the screenshot manifests.
const props = defineProps({
  /** 章节 slug；不给就取当前页网址的最后一段 */
  id: { type: String, default: '' }
})

const route = useRoute()
const { isDark, page } = useData()
const { locale, t } = useI18n()
const isEn = computed(() => locale.value === 'en-US')

const chapterId = computed(() => props.id || route.path.replace(/\.html$/, '').replace(/\/$/, '').split('/').pop())
const entry = computed(() => (isEn.value ? enShots : zhShots).chapters[chapterId.value])

const hasDesktop = computed(() => Boolean(entry.value?.desktop?.light || entry.value?.desktop?.dark))
const hasMobile = computed(() => Boolean(entry.value?.mobile?.light || entry.value?.mobile?.dark))
const hasBoth = computed(() => hasDesktop.value && hasMobile.value)

const mode = ref('desktop')

watch(
  [hasDesktop, hasMobile],
  ([desktop, mobile]) => {
    if (!desktop && mobile) mode.value = 'mobile'
    else if (desktop && !mobile) mode.value = 'desktop'
    else if (mode.value !== 'desktop' && mode.value !== 'mobile') mode.value = 'desktop'
  },
  { immediate: true }
)

const activeMode = computed(() => {
  if (mode.value === 'mobile' && hasMobile.value) return 'mobile'
  if (hasDesktop.value) return 'desktop'
  return 'mobile'
})

const isPhone = computed(() => activeMode.value === 'mobile')
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
  window.dispatchEvent(new CustomEvent('ds-docs-zoom-refresh'))
})
const size = computed(() => guideShotSizes[activeMode.value])
const title = computed(() => entry.value?.title || page.value?.title || '')

const imageSrc = (theme) => {
  const bucket = entry.value?.[activeMode.value]
  if (!bucket) return ''
  const file = bucket[theme] || bucket.light || bucket.dark || ''
  if (!file) return ''
  return isEn.value ? `/img/user-guide/en/${file}` : `/img/user-guide/${file}`
}

const imageAlt = computed(() => t('guideShot.alt', {
  title: title.value,
  device: t(isPhone.value ? 'guideShot.mobile' : 'guideShot.desktop')
}))

const switchMode = async (next) => {
  if (mode.value === next) return
  mode.value = next
  await nextTick()
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('ds-docs-zoom-refresh'))
  }
}
</script>

<template>
  <figure v-if="hasDesktop || hasMobile" class="gd" :class="{ 'gd--phone': isPhone }">
    <div v-if="hasBoth" class="gd__bar">
      <div class="gd__tabs" role="tablist" :aria-label="t('guideShot.switch', { title })">
        <button
          type="button"
          role="tab"
          class="gd__tab"
          :class="{ 'is-active': !isPhone }"
          :aria-selected="!isPhone"
          @click="switchMode('desktop')"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="4" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8" />
            <path d="M8 20h8M12 16v4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          {{ t('guideShot.desktop') }}
        </button>
        <button
          type="button"
          role="tab"
          class="gd__tab"
          :class="{ 'is-active': isPhone }"
          :aria-selected="isPhone"
          @click="switchMode('mobile')"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8" />
            <circle cx="12" cy="18.2" r="0.9" fill="currentColor" />
          </svg>
          {{ t('guideShot.mobile') }}
        </button>
      </div>
    </div>

    <!-- SSR 时浏览器还不知道用户是否覆盖了系统主题。有脚本时只用 VitePress 选定的地址；
         禁用脚本时由 picture 直接按系统偏好取图。 -->
    <picture class="gd__frame">
      <source media="(scripting: none) and (prefers-color-scheme: dark)" :srcset="imageSrc('dark')" />
      <source media="(scripting: none)" :srcset="imageSrc('light')" />
      <img
        class="gd__img"
        :src="mounted ? imageSrc(isDark ? 'dark' : 'light') : undefined"
        :width="size.width"
        :height="size.height"
        :style="{ aspectRatio: `${size.width} / ${size.height}` }"
        :alt="imageAlt"
        loading="lazy"
        decoding="async"
      />
    </picture>

    <figcaption class="gd__caption">
      {{ entry.caption }} <span class="gd__hint">{{ t('guideShot.zoom') }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.gd {
  margin: 20px 0 32px;
}

.gd__bar {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.gd__tabs {
  display: inline-flex;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
}

.gd__tab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 12px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.2;
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease, box-shadow 0.18s ease;
}

.gd__tab:hover {
  color: var(--vp-c-text-1);
}

.gd__tab.is-active {
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.gd__tab:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 1px;
}

.gd__tab svg {
  width: 14px;
  height: 14px;
}

.gd__frame {
  display: block;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04), 0 12px 32px rgba(0, 0, 0, 0.07);
}

.gd--phone .gd__frame {
  width: min(100%, 312px);
  margin: 0 auto;
  border-radius: 26px;
}

.gd__img {
  display: block;
  width: 100%;
  height: auto;
  margin: 0;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  cursor: zoom-in;
}

.gd__caption {
  margin-top: 10px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
  text-align: center;
}

@media (scripting: none) {
  .gd__bar, .gd__hint { display: none; }
  .gd__img { cursor: default; }
}
</style>
