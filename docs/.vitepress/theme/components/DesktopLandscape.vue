<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '../i18n/index.js'
import { observeNearViewport } from '../lib/deferred-work.js'

const { t } = useI18n()
const root = ref(null)
const stage = ref(null)
const edge = ref(null)
const typeSize = ref(null)
const near = ref(false)
const failed = ref(false)
let stop
let cleanup
let typeObserver

onMounted(() => {
  const el = root.value
  stop = observeNearViewport(el, visible => {
    if (!visible) return
    near.value = true
    stop?.()
  }, 480)

  // 标记与裁剪上沿同步。正文距顶还剩两倍栏高时开始滑回，抵达锚点时归位。
  const nav = document.querySelector('.SNav:not(.SNav--doc)')
  const desktop = el.nextElementSibling
  const resetPin = () => nav?.style.removeProperty('--mountain-shift')
  const readPin = () => {
    if (!nav || !desktop || !edge.value?.offsetHeight) return resetPin()
    const height = nav.offsetHeight
    const entering = edge.value.getBoundingClientRect().top - height - 2
    const leaving = height - desktop.getBoundingClientRect().top
    const shift = Math.round(Math.max(entering, leaving))
    if (shift >= 0) return resetPin()
    nav.style.setProperty('--mountain-shift', `0 ${shift}px`)
  }

  const nativeTimeline = CSS.supports('animation-timeline: view()') &&
    CSS.supports('animation-range: contain 0px contain 1px')
  const clamp = value => Math.max(0, Math.min(1, value))
  let frame = 0
  let start, height, distance
  const draw = () => {
    frame = 0
    if (nativeTimeline) return readPin()
    if (!distance) return resetPin()
    // 兼容模式先更新暂停的关键帧，再在同一帧读取上沿。
    const y = window.scrollY - start
    el.style.setProperty('--open', clamp(y / (.75 * distance)))
    el.style.setProperty('--hold', clamp(4 * y / distance - 3))
    el.style.setProperty('--progress', clamp(y / distance))
    el.style.setProperty('--exit', clamp((y - distance) / height))
    el.style.setProperty('--flat', clamp(1 + (y - distance - height) / 120))
    readPin()
  }
  const schedule = () => { if (!frame) frame = requestAnimationFrame(draw) }
  const measure = () => {
    if (nativeTimeline) return schedule()
    const style = getComputedStyle(stage.value)
    if (el.hidden || style.position !== 'sticky') {
      distance = 0
      return resetPin()
    }
    height = stage.value.getBoundingClientRect().height
    const bounds = el.getBoundingClientRect()
    distance = bounds.height - 2 * height
    start = bounds.top + window.scrollY - parseFloat(style.top)
    schedule()
  }
  if (window.ResizeObserver) {
    typeObserver = new ResizeObserver(entries => {
      // 单独放大文字时，山脊上的固定取景可能裁字。保留静态照片和下方真实标题。
      const type = entries.find(entry => entry.target === typeSize.value)
      if (type) el.classList.toggle('large-type', type.contentRect.height > 20)
      measure()
    })
    typeObserver.observe(typeSize.value)
    typeObserver.observe(el)
    typeObserver.observe(el.previousElementSibling)
  }
  const detach = () => {
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', measure)
    cancelAnimationFrame(frame)
    frame = 0
    resetPin()
  }
  const unwatch = observeNearViewport(el, visible => {
    if (!visible) return detach()
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
  })
  cleanup = () => {
    unwatch()
    detach()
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
  <div id="desktop-landscape" ref="root" aria-hidden="true" :hidden="failed">
    <span ref="typeSize" class="type-size" />
    <div ref="stage" class="mountain-stage">
      <span ref="edge" class="mountain-edge motion" />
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
.mountain-edge, .caption, .rise, .foreground, .meter, .sheet, .ridge { display: none; }
[data-text]::before { content: attr(data-text); }

@media (scripting: enabled) {
  .photo img.pending { display: none; }
}
@media screen and (scripting: enabled) and (min-height: 560px)
  and (prefers-reduced-motion: no-preference) and (forced-colors: none) {
  @supports (height: 100svh) and (clip-path: inset(0 round 8px)) {
    #desktop-landscape:not(.large-type) {
      /* 舞台占满整屏，也就把顶栏那一条也拿了进来：段落贴顶后山景一直吸到
       * 视口最上沿，照片铺到 0 而不是从栏下开始，顶栏才能干净地让出去。 */
      --stage: 100svh;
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
      /* 舞台现在吸在 0，时间线的上沿也跟着收到 0：
       * 否则动画要比吸附晚 --vp-nav-height 才开始，贴顶后先空转 64px。 */
      view-timeline-inset: 0 calc(100% - 100svh);
    }
    #desktop-landscape:not(.large-type) .mountain-stage {
      position: sticky;
      top: 0;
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
    #desktop-landscape:not(.large-type) .mountain-edge {
      display: block;
      position: absolute;
      inset: 0 auto 0 0;
      animation-name: track-edge;
    }
    .mountain-edge, .aperture {
      --edge: calc(50% - var(--frame) * .3 + var(--offset));
      animation-timing-function: var(--ease);
    }
    .aperture {
      --x: calc(50% - var(--frame) / 2);
      --y: calc(50% - var(--frame) * .3);
      animation-name: expand;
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
@keyframes track-edge {
  from { transform: translateY(var(--edge)); }
  to { transform: translateY(0); }
}
@keyframes expand {
  from {
    clip-path: inset(var(--edge) var(--x)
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
