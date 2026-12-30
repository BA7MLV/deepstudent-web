<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '../i18n/index.js'
import { observeNearViewport } from '../lib/deferred-work.js'

const { t } = useI18n()
const track = ref(null)
const stage = ref(null)
const typeSize = ref(null)
const near = ref(false)
const failed = ref(false)
let stop
let cleanup
let typeObserver

onMounted(() => {
  const el = track.value
  stop = observeNearViewport(el, visible => {
    if (!visible) return
    near.value = true
    stop?.()
  }, 480)

  // 单独放大文字时，山脊上的固定取景可能裁字。保留静态照片和下方真实标题。
  if (!window.ResizeObserver) return
  typeObserver = new ResizeObserver(([entry]) => {
    el.classList.toggle('large-type', entry.contentRect.height > 20)
  })
  typeObserver.observe(typeSize.value)

  if (CSS.supports('animation-timeline: view()') &&
    CSS.supports('animation-range: contain 0px contain 1px')) return

  // 不支持滚动时间线时，拖动同一组暂停的 CSS 关键帧。
  const clamp = value => Math.max(0, Math.min(1, value))
  let frame = 0
  let start, height, distance
  const draw = () => {
    frame = 0
    if (!distance) return
    const y = window.scrollY - start
    el.style.setProperty('--open', clamp(y / (.75 * distance)))
    el.style.setProperty('--hold', clamp(4 * y / distance - 3))
    el.style.setProperty('--progress', clamp(y / distance))
    el.style.setProperty('--exit', clamp((y - distance) / height))
    el.style.setProperty('--flat', clamp(1 + (y - distance - height) / 120))
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(draw) }
  const measure = () => {
    const style = getComputedStyle(stage.value)
    if (style.position !== 'sticky') {
      distance = 0
      return
    }
    height = stage.value.getBoundingClientRect().height
    const bounds = el.getBoundingClientRect()
    distance = bounds.height - 2 * height
    start = bounds.top + window.scrollY - parseFloat(style.top)
    schedule()
  }
  // 上方的窄屏功能卡可展开，随其高度重新定位。svh 不随地址栏收放。
  const observer = new ResizeObserver(measure)
  observer.observe(el)
  observer.observe(el.previousElementSibling)
  const unwatch = observeNearViewport(el, visible => {
    if (visible) {
      measure()
      window.addEventListener('scroll', schedule, { passive: true })
    } else {
      window.removeEventListener('scroll', schedule)
    }
  })
  cleanup = () => {
    unwatch()
    observer.disconnect()
    window.removeEventListener('scroll', schedule)
    cancelAnimationFrame(frame)
  }
})
onUnmounted(() => {
  stop?.()
  typeObserver?.disconnect()
  cleanup?.()
})
</script>

<template>
  <!-- 只作转场。真实标题、操作和 #desktop 锚点都留在后面的桌面区。 -->
  <div id="desktop-landscape" ref="track" aria-hidden="true" :hidden="failed">
    <span ref="typeSize" class="type-size" />
    <div ref="stage" class="mountain-stage">
      <span class="caption motion" :data-text="t('home.desktop.title')" />
      <div class="aperture motion">
        <div class="photo motion">
          <img :class="{ pending: !near }" loading="lazy" fetchpriority="low"
            src="/demo/wallpapers/study-os/mountain-mist.webp"
            width="2560" height="1440" alt="" decoding="async" @error="failed = true" />
          <div class="rise motion">
            <span class="summit motion" :data-text="t('home.desktop.title')" />
          </div>
          <div v-if="near" class="ridge" />
        </div>
        <div class="foreground motion">
          <span class="hint motion" :data-text="t('home.desktop.live.hint')" />
        </div>
        <div class="shade motion" />
      </div>
      <div class="meter"><div class="motion" /></div>
    </div>
    <div class="sheet motion" />
  </div>
</template>

<style scoped>
#desktop-landscape {
  position: relative;
  pointer-events: none;
  scroll-margin-top: var(--vp-nav-height);
}
.type-size { position: absolute; font-size: 16px; line-height: 1; visibility: hidden; }
.type-size::before { content: "\00a0"; }
.mountain-stage {
  position: relative;
  height: 56.25vw;
  height: min(56.25vw, 60svh);
  overflow: hidden;
  background: linear-gradient(#eef1f2, #aab4bc 55%, #1e2924);
}
.photo, .aperture, .ridge, .shade { position: absolute; inset: 0; }
.photo img { width: 100%; height: 100%; object-fit: cover; }
.dark .photo { filter: brightness(.8); }
.caption, .rise, .foreground, .meter, .sheet, .ridge { display: none; }
[data-text]::before { content: attr(data-text); }

@media (scripting: enabled) {
  .photo img.pending { display: none; }
}
@media screen and (scripting: enabled) and (min-height: 560px)
  and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  @supports (height: 100svh) and (clip-path: inset(0 round 8px)) {
    #desktop-landscape:not(.large-type) {
      --stage: calc(100svh - var(--vp-nav-height));
      --hold-length: clamp(210px, 300 * 100svh / 896, 360px);
      --grow: calc(3 * var(--hold-length));
      --distance: calc(4 * var(--hold-length));
      --end: calc(var(--distance) + var(--stage));
      --gutter: max(20px, env(safe-area-inset-left), env(safe-area-inset-right));
      --frame: min(584px, 100vw - 2 * var(--gutter), var(--stage) * 1.08);
      --heading: clamp(36px, 7vw, 64px);
      --offset: calc(var(--heading) * .55 + 24px);
      --ease: cubic-bezier(.45, 0, .25, 1);
      /* 最后一屏和下方内容重叠，桌面从下方盖住仍在原位的山景。 */
      height: calc(var(--end) + var(--stage));
      margin-bottom: calc(-1 * var(--stage));
      view-timeline-name: --mountain;
      view-timeline-inset: var(--vp-nav-height) calc(100% - 100svh);
    }
    #desktop-landscape:not(.large-type) .mountain-stage {
      position: sticky;
      top: var(--vp-nav-height);
      height: var(--stage);
      background: transparent;
      text-align: center;
    }
    .large-type :is(.caption, .rise, .foreground, .meter, .sheet, .ridge, .shade),
    .large-type .aperture::before { display: none; }
    .large-type .motion { animation: none !important; }
    .large-type .photo { inset: 0; width: 100%; height: 100%; translate: none; }
    .motion {
      animation-duration: 1s;
      animation-fill-mode: both;
      animation-timing-function: linear;
      animation-play-state: paused;
      animation-delay: calc(-1s * var(--open, 0));
    }
    .caption {
      display: block;
      position: absolute;
      width: 100%;
      bottom: calc(50% - var(--offset) + var(--frame) * .3 + 48px);
      font-size: var(--heading);
      font-weight: 650;
      letter-spacing: -.035em;
      line-height: 1.1;
      animation-name: leave;
    }
    .caption:lang(en) { font-size: min(var(--heading), 12vw); }
    .aperture {
      --x: calc(50% - var(--frame) / 2);
      --y: calc(50% - var(--frame) * .3);
      animation-name: expand;
      animation-timing-function: var(--ease);
      background: linear-gradient(#eef1f2, #aab4bc 55%, #1e2924);
    }
    /* 图片、前景蒙版共用同一个 16:9 坐标系，竖屏也只裁一次。 */
    .photo {
      width: max(100%, var(--stage) * 16 / 9);
      height: max(100%, 56.25vw);
      inset: 50% auto auto 50%;
      translate: -50% -50%;
      animation-name: settle;
      animation-timing-function: var(--ease);
    }
    .ridge {
      display: block;
      background: url('/demo/wallpapers/study-os/mountain-mist.webp') center / 100% 100%;
      mask: url('/img/desktop-ridge.svg') center / 100% 100% no-repeat;
    }
    @supports not (mask: url("")) {
      .ridge { display: none; }
    }
    .rise, .foreground {
      display: block;
      position: absolute;
      width: 100%;
      --from: var(--grow);
      --to: var(--distance);
      animation-name: rise;
      animation-delay: calc(-1s * var(--hold, 0));
    }
    .rise {
      bottom: calc(53.5% - .23em);
      font-size: min(17vw, 19svh, 208px);
      color: #222b2d;
      --lift: calc(var(--hold-length) * -.25);
    }
    .rise:lang(en) {
      font-size: min(11vw, 16svh, 174px);
      bottom: calc(53.5% - .31em);
    }
    .summit, .hint {
      display: block;
      animation-name: appear;
      animation-timing-function: var(--ease);
      animation-delay: calc(-1s * var(--open, 0));
      --from: 0px;
      --to: var(--grow);
    }
    .summit {
      font-weight: 720;
      line-height: 1;
      letter-spacing: -.04em;
      --scale: 1.041667; /* 和照片的 1.2 倍叠加为 1.25 倍 */
    }
    .foreground {
      bottom: max(10%, 36px + env(safe-area-inset-bottom));
      --lift: calc(var(--hold-length) * -.5);
      color: white;
    }
    .hint {
      --scale: 1.4;
      margin-inline: auto;
      max-width: min(86%, 38em);
      text-wrap: balance;
      font-size: clamp(16px, 1.5vw, 22px);
      line-height: 1.6;
      font-weight: 550;
      text-shadow: 0 1px 8px #000b;
    }
    .aperture::before {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 1;
      background: linear-gradient(transparent 45%, #05100e88 67%, #05100e33);
    }
    .foreground, .shade { z-index: 2; }
    .shade {
      background: black;
      --from: var(--distance);
      --to: var(--end);
      animation-name: shade;
      animation-delay: calc(-1s * var(--exit, 0));
    }
    .meter {
      display: block;
      position: absolute;
      left: 50%;
      bottom: max(18px, env(safe-area-inset-bottom));
      transform: translateX(-50%);
      width: 76px;
      background: #8886;
      z-index: 3;
    }
    .meter div {
      height: 2px;
      background: #bbb;
      transform-origin: left;
      --to: var(--distance);
      animation-name: progress;
      animation-delay: calc(-1s * var(--progress, 0));
    }
    .sheet {
      display: block;
      position: absolute;
      inset: auto 0 0;
      height: var(--stage);
      background: var(--vp-c-bg);
      --from: calc(var(--end) - 120px);
      --to: var(--end);
      animation-name: flatten;
      animation-delay: calc(-1s * var(--flat, 0));
    }
    @supports (animation-timeline: view()) and (animation-range: contain 0px contain 1px) {
      #desktop-landscape .motion {
        animation-duration: auto;
        animation-delay: 0s;
        animation-play-state: running;
        animation-timeline: --mountain;
        animation-range: contain var(--from, 0px) contain var(--to, var(--grow));
      }
    }
  }
}
@keyframes expand {
  from {
    clip-path: inset(calc(var(--y) + var(--offset)) var(--x)
      calc(var(--y) - var(--offset)) round 8px);
  }
  to { clip-path: inset(0 round 0); }
}
@keyframes settle { from { transform: scale(1.2); } to { transform: scale(1); } }
@keyframes leave {
  from { opacity: 1; transform: none; }
  50%, to { opacity: 0; transform: translateY(-60px); }
}
@keyframes appear {
  from { transform: scale(var(--scale)); opacity: 0; }
  54% { opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
@keyframes rise { from { transform: none; } to { transform: translateY(var(--lift)); } }
@keyframes progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes shade { from { opacity: 0; } to { opacity: .35; } }
@keyframes flatten {
  from { clip-path: inset(0 round 28px 28px 0 0); }
  to { clip-path: inset(0 round 0); }
}
</style>
