<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { observeNearViewport } from '../lib/deferred-work.js'
import { useI18n } from '../i18n/index.js'
import { featureShot, shotSize } from '../utils/feature-shot.js'

/**
 * 一张真实界面截图：scripts/gen-features-live.mjs 在演示里截下的取景框，深浅色各一张，都是 2 倍图。
 *
 * 两张都写进 SSR，只靠 <html> 上的 .dark 类显示其中一张 —— VitePress 在首帧前就按偏好挂好这个类，
 * 深色访客不会先闪一下浅色图；藏起来那张是 display: none 加 loading="lazy"，浏览器不会去下载。
 * 原生懒加载的预取距离可能超过一屏，先用等比例的 picture 占位。进入预取范围后
 * 仅加载可见的主题，随后停止观察。禁用脚本仍由浏览器选择主题和尺寸。
 */
const props = defineProps({
  /** 对应 features/<name>-light|dark.webp */
  name: { type: String, required: true },
  alt: { type: String, default: '' },
  fallback: { type: String, default: '' }
})

const { locale } = useI18n()
const size = computed(() => shotSize(props.name))
const frame = ref(null)
const pending = ref(true)
let stop
onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') {
    pending.value = false
    return
  }
  stop = observeNearViewport(frame.value, near => {
    if (!near) return
    pending.value = false
    stop()
  }, 240)
})
onUnmounted(() => stop?.())
</script>

<template>
  <span ref="frame" class="fs" :class="{ 'fs--pending': pending }">
    <picture
      v-for="dark in [false, true]"
      :key="`${locale}-${dark}`"
      :class="dark ? 'fs__dark' : 'fs__light'"
      :data-fallback="fallback || undefined"
      :style="{ aspectRatio: `${size.width} / ${size.height}` }"
    >
      <source
        v-if="name === 'workbench'"
        media="(max-width: 767px), (max-resolution: 1.25dppx)"
        :srcset="featureShot('workbench-small', dark, locale)"
      />
      <img
        class="fs__img"
        :src="featureShot(name, dark, locale)"
        :alt="alt"
        :width="size.width"
        :height="size.height"
        loading="lazy"
        fetchpriority="low"
        decoding="async"
        @error="$event.currentTarget.hidden = Boolean(fallback)"
        @load="$event.currentTarget.hidden = false"
      />
    </picture>
  </span>
</template>

<style scoped>
.fs, .fs picture {
  display: block;
}

.fs__img {
  display: block;
  width: 100%;
  height: auto;
}
.fs__img[hidden] { display: none; }

/* 入口不依赖截图。加载中或图片缺失时，仍能看见同一个操作。 */
.fs picture[data-fallback], [data-fallback] img { position: relative; }
.fs [data-fallback]::before {
  content: attr(data-fallback);
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #84a9df26, transparent 58%, #e3ac8826);
  border-radius: var(--lp-radius-button);
  color: var(--muted);
  font-size: 15px;
  font-weight: 550;
}

.fs .fs__dark,
.dark .fs .fs__light {
  display: none;
}

.dark .fs .fs__dark {
  display: block;
}
@media (scripting: enabled) {
  .fs--pending .fs__img { display: none; }
}
</style>
