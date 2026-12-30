<script setup>
import { computed, defineAsyncComponent, onMounted, ref } from 'vue'
import { useI18n } from '../i18n/index.js'
import { track } from '../lib/analytics.js'
import { useFeatureGallery } from '../lib/use-feature-gallery.js'
import AppShell from './AppShell.vue'
import DesktopDemo from './DesktopDemo.vue'
import DesktopLandscape from './DesktopLandscape.vue'
import FeatureShot from './FeatureShot.vue'
import HomeDownload from './HomeDownload.vue'

const { t, tm, locale } = useI18n()
const chapters = computed(() => tm('home.features.scenes'))
const tasks = computed(() => tm('home.desktop.tasks'))
const features = ref(null)
useFeatureGallery(features)
const canPreview = ref(false)
const preview = ref(null)
const ScenePreview = defineAsyncComponent(async () => {
  try {
    return await import('./ScenePreview.vue')
  } catch {
    // 弹窗脚本丢失时恢复普通链接，由访客决定是否继续去指南。
    canPreview.value = false
    return () => null
  }
})
const failedApp = computed(() => !canPreview.value && preview.value?.items[preview.value.index].app)

onMounted(() => {
  canPreview.value = typeof document.createElement('dialog').showModal === 'function'
})

// 用固定的画框取坐标，只移动框内的图像。触屏按下时定位一次，滑动交给页面。
function lightSky(event) {
  if (event.pointerType === 'touch' && event.type === 'pointermove') return
  if (!event.isPrimary || event.button > 0) return
  if (window.matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)').matches) return
  const sky = event.currentTarget
  const rect = sky.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height
  // 标题星云伸出文字边界，限制位移，避免星云移出指针后反复触发悬停。
  const dx = Math.max(-.5, Math.min(.5, x - .5))
  const dy = Math.max(-.5, Math.min(.5, y - .5))
  sky.style.setProperty('--drift', `${dx * 24}px ${dy * 16}px`)
  if (sky.matches('h2')) {
    sky.style.setProperty('--tilt', `${dx * 20}deg`)
  } else {
    sky.style.setProperty('--star-x', `${x * 100}%`)
    sky.style.setProperty('--star-y', `${y * 100}%`)
  }
  // 星点从按下的位置散开，指针移走后仍留在原处。
  if (event.type === 'pointerdown') {
    sky.style.setProperty('--burst-x', `${x * 100}%`)
    sky.style.setProperty('--burst-y', `${y * 100}%`)
  }
}

// 同组的长答案收起后，浏览器可能把新问题移到顶栏背后。
function keepQuestionVisible(details) {
  if (!details.open) return
  const question = details.querySelector('summary')
  if (question.getBoundingClientRect().top < window.innerHeight) {
    question.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }
}

// target="_self" 让 VitePress 的捕获阶段路由跳过这组链接。保留原 href，
// 这样禁用脚本、复制链接和用修饰键打开新标签页时，仍能直达对应章节。
function openPreview(event, items, index) {
  if (!canPreview.value || event.defaultPrevented || event.button !== 0 ||
    event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  event.currentTarget.focus({ preventScroll: true })
  preview.value = { items, index }
}
</script>

<template>
  <div class="home-apple -mb-24 md:-mb-32">
    <div class="journey">
      <section class="lp-hero">
        <div class="horizon">
          <div class="intro">
            <h1 class="lp-hero__title">{{ t('home.hero.title') }}</h1>
            <p class="lp-hero__lede">
              <span v-for="line in tm('home.hero.lede')" :key="line">{{ line }}</span>
            </p>
            <div class="lp-hero__actions">
              <HomeDownload />
              <a :href="t('links.quickStart')" class="lp-hero__more key key--text key--lg"
                @click="track('quickstart', { from: 'hero', locale })">
                <span class="key__label">{{ t('home.hero.quickStart') }}</span><span class="key__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <picture class="landscape" aria-hidden="true"
            @pointermove="lightSky" @pointerdown="lightSky">
            <source media="(max-width: 639px)" srcset="/img/galaxy-512.webp" />
            <source
              media="(min-width: 2000px), (min-width: 1100px) and (min-aspect-ratio: 2/1)"
              srcset="/img/galaxy-1360.webp"
            />
            <img
              src="/img/galaxy-960.webp" alt="" width="960" height="600"
              decoding="async" fetchpriority="low"
            />
          </picture>
        </div>
        <div id="demo" class="lp-hero__demo"><AppShell /></div>
      </section>

      <div id="features" ref="features" role="region" aria-labelledby="gallery-title">
        <div class="gallery-pin">
          <div class="gallery-content">
            <h2 id="gallery-title" @pointermove="lightSky" @pointerdown="lightSky">
              {{ t('home.features.title') }}
            </h2>
            <div class="gallery-frame">
              <div class="gallery-window">
                <div class="gallery-track">
                  <section v-for="(chapter, i) in chapters" :key="chapter.art" class="chapter">
                    <FeatureShot
                      :id="`shot-${chapter.art}`"
                      class="chapter-shot"
                      :name="chapter.art"
                      :alt="chapter.alt"
                      :fallback="canPreview ? t('home.features.preview', { title: chapter.tab }) : ''"
                    />
                    <h3>
                      <a :class="canPreview ? 'preview-link' : 'guide-link'" :href="chapter.link"
                        target="_self" :aria-haspopup="canPreview ? 'dialog' : undefined"
                        :aria-label="canPreview ? t('home.features.preview', { title: chapter.tab }) : undefined"
                        @click="openPreview($event, chapters, i)">
                        <img :src="`/apps/${chapter.icon ?? chapter.app}.svg`" alt=""
                          width="38" height="38" loading="lazy" />
                        {{ chapter.tab }}
                        <span v-if="canPreview" class="preview-label" aria-hidden="true"
                          :data-label="t('home.preview.label')" />
                        <span v-else-if="failedApp === chapter.app" class="preview-error" role="status">
                          {{ t('home.preview.failed') }}
                        </span>
                      </a>
                    </h3>
                    <p>{{ chapter.caption }}</p>
                  </section>
                </div>
              </div>
              <span class="gallery-veil gallery-veil--start" aria-hidden="true" />
              <span class="gallery-veil gallery-veil--end" aria-hidden="true" />
            </div>
            <div class="gallery-progress" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </div>

    <DesktopLandscape />
    <div class="journey journey--desktop">
      <section id="desktop">
        <DesktopDemo v-slot="{ canEmbed, openViewer }"
          :art="t('home.desktop.art')" :alt="t('home.desktop.alt')">
          <div class="desktop-intro">
            <h2 id="desktop-title" @pointermove="lightSky" @pointerdown="lightSky">
              <template v-if="canEmbed">{{ t('home.desktop.title') }}</template>
              <a v-else class="guide-link" :href="t('home.desktop.link')">{{ t('home.desktop.title') }}</a>
            </h2>
            <div v-if="canEmbed" class="desktop-actions">
              <button class="key key--primary key--lg" type="button" aria-haspopup="dialog"
                aria-describedby="desktop-title" @click="openViewer">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
                  stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
                  <path d="m9 9 4 13 2.5-6.5L22 13Z M8 2v2 M2 8h2 M3.5 3.5 5 5 M13 5l1.5-1.5 M5 13l-1.5 1.5" />
                </svg>
                {{ t('home.desktop.live.try') }}
              </button>
              <a class="guide-link" :href="t('home.desktop.link')">{{ t('home.desktop.guide') }}</a>
            </div>
          </div>
        </DesktopDemo>
        <ul class="tasks">
          <li v-for="(task, i) in tasks" :key="task.icon">
            <a :class="canPreview ? 'preview-link' : 'guide-link'" :href="task.link" target="_self"
              :aria-haspopup="canPreview ? 'dialog' : undefined"
              :aria-label="canPreview ? t('home.features.preview', { title: task.text }) : undefined"
              @click="openPreview($event, tasks, i)">
              <img :src="`/apps/${task.icon}.svg`" alt="" width="32" height="32" loading="lazy" />
              {{ task.text }}
              <span v-if="canPreview" class="preview-label" aria-hidden="true" :data-label="t('home.preview.label')" />
              <span v-else-if="failedApp === task.app" class="preview-error" role="status">
                {{ t('home.preview.failed') }}
              </span>
            </a>
          </li>
        </ul>
      </section>

      <ScenePreview v-if="preview && canPreview" :items="preview.items" :initial="preview.index"
        @close="preview = null" />

      <section id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" @pointermove="lightSky" @pointerdown="lightSky">
          {{ t('home.faq.title') }}
        </h2>
        <div>
          <details v-for="faq in tm('home.faq.items')" :key="faq.q" name="home-faq"
            @toggle="keepQuestionVisible($event.currentTarget)">
            <summary>{{ faq.q }}</summary>
            <div class="faq-answer">
              <p>{{ faq.a }}</p>
              <dl v-if="faq.folders" class="faq-folders">
                <template v-for="(folder, platform) in faq.folders" :key="platform">
                  <dt>{{ platform }}</dt>
                  <dd><code>{{ folder }}</code></dd>
                </template>
              </dl>
              <a class="guide-link" :href="faq.link">{{ faq.label }}</a>
            </div>
          </details>
          <p class="faq-support">
            {{ t('home.faq.more') }}
            <a class="guide-link" :href="t('links.support')">{{ t('home.faq.moreLink') }}</a>
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped src="./journey.css"></style>
