<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'
import { useI18n } from '../i18n/index.js'
import { useDemoFrame } from '../lib/use-demo-frame.js'

/**
 * 应用演示壳。
 * 视觉与行为复刻自团队提供的演示页（47.88.78.106:8010 的那套壳）：
 *   · 无边框窗壳，靠 ::after 做「顶缘受光、底缘回暗」的物理窗沿
 *   · 内屏按应用真实窗口尺寸 1112×773 渲染，再等比缩放到窗壳宽度
 *     —— 这样应用永远走桌面布局，不会被 768 断点切到移动端
 *   · 红绿灯放在内屏里跟着一起缩放（应用顶栏预留了空位）
 *   · iframe 就绪前铺一张真实界面截图（不是灰条骨架）
 *
 * 演示产物是同源镜像（scripts/sync-demo.mjs 抓进 docs/public/demo/），
 * 不是远程地址 —— 远程 iframe 有三个绕不过的坑：
 *   · https 站点嵌 http 演示会被浏览器按混合内容直接拦掉，线上只能退回截图；
 *   · 演示源站慢或挂，首页就白一块；
 *   · 跨域 iframe 的 touch 事件在子文档里被吃掉，手指落在演示上滑不动页面。
 * props.src / VITE_DEMO_URL 仍可覆盖成绝对地址，方便对着远程改版调试。
 *
 * 截图（docs/public/demo-poster*.webp）就是演示的真实界面。
 * 用本机 Chrome 的 headless 截图抓（--force-device-scale-factor 指定密度，
 * --virtual-time-budget 把演示脚本快进到「已生成 5 张卡片」那一屏）：
 *
 *   1. 临时在 docs/public/ 放一个只含单个 iframe 的页面，尺寸按下表，
 *      src 指向 /demo/index.html?theme=light|dark；
 *   2. 起一个能供静态资源的服务器（npm run dev 也行）；
 *   3. Chrome --headless --force-device-scale-factor=<密度>
 *      --window-size=<宽>,<高> --virtual-time-budget=40000
 *      --screenshot=<落点.png> "http://localhost:5174/__poster.html?w=<宽>&h=<高>&theme=<主题>"
 *   4. 编码成 WebP：桌面 q76，手机 q76。
 *
 * 密度不是越高越好，是算过账的（tests/poster-density.test.mjs 守着这条线）：
 *   桌面 2× —— 3× 要 119 KB（+51 KB），而 DPR 3 的桌面屏极少，不值；
 *   手机 3× —— 44 KB，比 2× 的 37 KB 只多 7 KB，而手机几乎全是 3× 屏，
 *             2× 时正好欠 1.5×，文字发虚。这 7 KB 换的是多数人的清晰度。
 * 演示镜像同步过（demo-mirror.json 的 signature 变了）就该重拍一次，
 * 否则截图和真应用对不上。
 *
 *   POSTER_VIEWPORT = { 桌面: 1112×773, 手机: 296×569 }
 */
const NATIVE_W = 1112

const props = defineProps({
  /** 覆盖演示地址；不传则用 VITE_DEMO_URL / 同源镜像 */
  src: { type: String, default: '' }
})

const { isDark } = useData()
const { t, locale } = useI18n()

const windowEl = ref(null)
const screenEl = ref(null)
const measured = ref(false)
const {
  mounted, canEmbed, showFrame, loading, timedOut, frameEl, frameKey, frameSrc,
  setFrame, startDemo: startFrame, exitDemo, onFrameLoad
} = useDemoFrame({
  isDark, locale, src: () => props.src,
  onReady(source, origin) {
    allowPageScroll()
    source.postMessage({ type: 'demo:activate' }, origin)
  }
})

let observer
let inputQuery

const previewStatus = computed(() => {
  if (timedOut.value) return t('appShell.delayed')
  if (showFrame.value) return loading.value ? t('appShell.opening') : ''
  if (mounted.value && !canEmbed.value) return t('appShell.unavailable')
  return ''
})

// 原位接上演示。启动按钮消失前把焦点交给窗口，下一次 Tab 可以进入应用。
const startDemo = (trigger = 'button') => {
  if (!startFrame(trigger)) return
  const win = windowEl.value
  win?.focus({ preventScroll: true })
  if (!inputQuery.matches) win?.scrollIntoView({ block: 'nearest' })
}

const resetLayout = () => {
  // 真实应用在桌面和手机之间切换布局时，回到对应尺寸的海报。
  if (showFrame.value) exitDemo()
  fit()
}

// 滚到应用边缘后把剩余滚动交还页面。
const allowPageScroll = () => {
  try {
    const doc = frameEl.value?.contentDocument
    if (!doc?.head) return

    const style = doc.createElement('style')
    // 应用内的对话、侧栏等独立滚动容器也会拦截滚轮。
    style.textContent = '* { overscroll-behavior-y: auto !important; }'
    doc.head.appendChild(style)
  } catch {
    // 跨域 demo 不允许读取 contentDocument，保留原有行为。
  }
}

/*
 * 只有 MOBILE 这一个断点要进 JS：内屏在 768 以下不再缩放
 * （缩完字太小），直接让应用走自己的移动端布局。
 * 手机壳的开关（≤639px）纯靠 CSS 媒体查询，不在 JS 里重复一份，
 * 那样 SSR 首屏就是手机壳，不会先渲染成普通窗壳再跳一下。
 */
const MOBILE_QUERY = '(max-width: 767px)'

/**
 * 内屏双模式（与演示页一致）：
 * 桌面——1112×773 等比缩放到窗壳宽度，窗壳高度由 aspect-ratio 兜住；
 * 手机——不缩放，iframe 以容器真实宽度渲染，走应用自己的移动端布局。
 */
const fit = () => {
  const win = windowEl.value
  const scr = screenEl.value
  if (!win || !scr) return

  if (inputQuery.matches) {
    scr.style.transform = ''
    return
  }

  scr.style.transform = `scale(${win.clientWidth / NATIVE_W})`
  measured.value = true
}

onMounted(() => {
  inputQuery = window.matchMedia(MOBILE_QUERY)
  inputQuery.addEventListener('change', resetLayout)
  fit()
  if (typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(fit)
    observer.observe(windowEl.value)
  } else window.addEventListener('resize', fit)
})

onUnmounted(() => {
  inputQuery?.removeEventListener('change', resetLayout)
  observer?.disconnect()
  window.removeEventListener('resize', fit)
})
</script>

<template>
  <figure class="sh sh--phone sh--embed" :class="{ 'sh--measured': measured }">
    <figcaption class="sh__touch">
      <span v-if="previewStatus" role="status">{{ previewStatus }}</span>
      <button
        v-if="canEmbed && !showFrame"
        type="button"
        :aria-label="t('appShell.start')"
        @click="startDemo()"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path fill="currentColor" d="M3 1 15 8 3 15Z" />
        </svg>
      </button>
      <button v-if="timedOut" type="button" @click="startDemo()">{{ t('appShell.retry') }}</button>
    </figcaption>
    <div ref="windowEl" class="sh__window" tabindex="-1">
      <div ref="screenEl" class="sh__screen">
        <div class="sh__stage">
          <iframe
            v-if="showFrame"
            :key="frameKey"
            :ref="setFrame"
            class="sh__frame"
            :inert="loading"
            :src="frameSrc"
            :title="t('appShell.title')"
            @load="onFrameLoad"
          />

          <!-- SSR 由系统配色选图，挂载后由页面主题接管。 -->
          <Transition name="sh-poster">
            <div v-if="loading" class="sh__poster">
              <picture>
                <source
                  v-if="!mounted"
                  media="(max-width: 767px) and (prefers-color-scheme: dark)"
                  :srcset="locale === 'en-US' ? '/demo-poster-en-mobile-dark@3x.webp' : '/demo-poster-mobile-dark@3x.webp'"
                />
                <source
                  v-if="!mounted"
                  media="(prefers-color-scheme: dark)"
                  :srcset="locale === 'en-US' ? '/demo-poster-en-dark.webp' : '/demo-poster-dark.webp'"
                />
                <source
                  media="(max-width: 767px)"
                  :srcset="
                    locale === 'en-US'
                      ? (mounted && isDark ? '/demo-poster-en-mobile-dark@3x.webp' : '/demo-poster-en-mobile@3x.webp')
                      : (mounted && isDark ? '/demo-poster-mobile-dark@3x.webp' : '/demo-poster-mobile@3x.webp')
                  "
                />
                <img
                  class="sh__poster-img"
                  :src="
                    locale === 'en-US'
                      ? (mounted && isDark ? '/demo-poster-en-dark.webp' : '/demo-poster-en.webp')
                      : (mounted && isDark ? '/demo-poster-dark.webp' : '/demo-poster.webp')
                  "
                  :alt="t('appShell.posterAlt')"
                  width="1112"
                  height="773"
                  decoding="async"
                  fetchpriority="high"
                />
              </picture>
            </div>
          </Transition>

          <button v-if="canEmbed && !showFrame" class="sh__tap" type="button" tabindex="-1"
            :aria-label="t('appShell.start')" @click="startDemo()" />

          <div class="sh__lights" aria-hidden="true">
            <i /><i /><i />
          </div>
        </div>

        <!--
         * 手机壳的状态栏：灵动岛在这里占掉一块真实高度，
         * 演示内容自然被推到下面 —— 跟 iOS 一样，应用不会跑到岛底下。
         * 靠 order: -1 放在演示区域前面。
         * 窄屏之外一律 display: none，所以桌面端看不到它。
         * -->
        <div class="sh__status" aria-hidden="true">
          <span class="sh__time">9:41</span>
          <span class="sh__island" />
          <svg class="sh__signals" viewBox="0 0 64 12" fill="currentColor">
            <path d="M0 11V8h3v3zm4.4 0V6h3v5zm4.4 0V3.5h3V11zm4.4 0V1h3v10z" />
            <path d="M20 4Q28-3 36 4l-1.6 1.7q-6.4-5.6-12.8 0zm2.8 3Q28 2.3 33.2 7l-1.6 1.6q-3.6-3.2-7.2 0zm2.9 2.9q2.3-2.2 4.6 0L28 12z" />
            <rect x="40.5" y="1" width="21" height="10" rx="3" fill="none" stroke="currentColor" opacity=".5" />
            <rect x="42" y="2.5" width="18" height="7" rx="1.6" />
            <path d="M63 4q2 2 0 4z" />
          </svg>
        </div>

        <!--
          * 底部安全区：手势条在演示之外独立占位。
         * 演示应用跑在 iframe 里，量不到 env(safe-area-inset-bottom)（恒为 0），
         * 它的输入框会一路贴到屏幕物理底边 —— 看着像被切掉了。
         * 所以这里真占一段高度把 iframe 顶上去，而不是画一条指示条盖在内容上
         * （盖上去的话内容该贴边还是贴边，只是被遮住了）。
         * 留白露出的是内屏底色，与真机安全区一样，应用背景自然延伸下来。
         * 放 DOM 末尾是为了排在 iframe 之后，靠 order 兜底。
         * -->
        <span class="sh__safe" aria-hidden="true" />
      </div>
    </div>
  </figure>
</template>

<style scoped>
.sh {
  --sh-window-bg: hsl(0 0% 100%);
  --sh-window-border: hsl(0 0% 85%);
  --sh-window-shadow:
    0 1px 1px hsl(0 0% 0% / 0.04),
    0 12px 28px -12px hsl(0 0% 0% / 0.16),
    0 48px 96px -40px hsl(0 0% 0% / 0.22);

  /* 手机壳：深石墨中框，靠顶缘高光做出金属厚度 */
  --sh-phone-frame: #080808;
  --sh-phone-edge: #76736f;
  --sh-phone-island: hsl(220 8% 5%);
  --sh-phone-island-ring: rgba(255, 255, 255, 0.18);
  --sh-phone-shadow:
    0 1px 1px hsl(0 0% 0% / 0.16),
    0 18px 40px -16px hsl(0 0% 0% / 0.42),
    0 64px 104px -48px hsl(0 0% 0% / 0.44);
  --sh-phone-radius: 48px;
  --sh-phone-screen-radius: max(4px, calc(var(--sh-phone-radius) - var(--sh-phone-bezel)));

  /* 中框等宽（iPhone 那种窄边），灵动岛叠在内屏上、底部安全区占内屏内的真实高度 */
  --sh-phone-bezel: 8px;

  /* 内屏比例 = iPhone 15/16 Pro 的 393×852 pt */
  --sh-phone-screen-ratio: 393 / 852;

  /* 灵动岛随屏幕等比缩放。 */
  --sh-phone-island-w: 31%;
  --sh-phone-island-ratio: 3.45 / 1;
  --sh-phone-island-top: 8px;
  /* 岛下方的余量，加上岛高就得到状态栏总高（≈ 真机的 59pt 安全区） */
  --sh-phone-island-gap: 8px;

  --sh-phone-safe-h: min(7vw, 26px);

  margin: 0;
  scroll-margin-top: var(--vp-nav-height);
  width: 100%;
}

.dark .sh {
  --sh-window-bg: hsl(0 0% 9%);
  --sh-window-border: hsl(0 0% 21%);
  --sh-window-shadow:
    0 1px 1px hsl(0 0% 0% / 0.4),
    0 12px 32px -10px hsl(0 0% 0% / 0.55),
    0 56px 112px -32px hsl(0 0% 0% / 0.6);

  /* 深色下内屏是 9% 灰，岛比它更黑才看得出是个「洞」 */
  --sh-phone-island: hsl(220 10% 4%);
  --sh-phone-island-ring: rgba(255, 255, 255, 0.1);
  --sh-phone-shadow:
    0 1px 1px hsl(0 0% 0% / 0.5),
    0 18px 40px -14px hsl(0 0% 0% / 0.6),
    0 64px 104px -44px hsl(0 0% 0% / 0.65);
}

.sh__tap { position: absolute; z-index: 2; inset: 0; cursor: pointer; }
.sh__touch {
  /* 演示就绪后保留图注的间距，避免画面跳动。 */
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  min-height: 40px;
  gap: 4px 8px;
  margin-bottom: 8px;
  font-size: 14px;
  line-height: 1.4;
}
.sh__touch > * {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  min-height: 40px;
  border-radius: var(--lp-radius-pill);
  background: var(--paper);
}
.sh__touch button {
  color: var(--ink);
  font-weight: 550;
  box-shadow: inset 0 0 0 1px var(--lp-hair), 0 2px 7px #0001;
  cursor: pointer;
}
.sh__touch button:is(:hover,:focus-visible) {
  background: var(--ink);
  color: var(--paper);
}

.sh__window {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: var(--lp-radius-panel);
  border: 1px solid var(--sh-window-border);
  background: var(--sh-window-bg);
  box-shadow: var(--sh-window-shadow);
}

/* 窗沿边缘光：顶缘受光、底缘回暗 */
.sh__window::after {
  content: '';
  position: absolute;
  inset: 0;
  z-index: 3;
  border-radius: inherit;
  pointer-events: none;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.35),
    inset 0 -1px 0 rgba(0, 0, 0, 0.04);
}

.dark .sh__window::after {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.08),
    inset 0 -1px 0 rgba(0, 0, 0, 0.35);
}

.sh__screen {
  position: relative;
  width: 100%;
}

/* 嵌入模式：窗壳按真实窗口比例定高，内屏以 1112×773 渲染后缩放 */
.sh--embed .sh__window {
  aspect-ratio: 1112 / 773;
}

.sh--embed .sh__screen {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform-origin: top left;
}

@media (min-width: 768px) {
  /* 顶栏下留出播放栏（40 + 8px）和底部间距，海报与实时演示共用同一比例。 */
  .sh {
    --demo-gap: 16px;
    max-width: calc((100svh - var(--vp-nav-height) - 48px - var(--demo-gap)) * 1112 / 773);
    margin-inline: auto;
  }

  .sh__window {
    scroll-margin-block: calc(var(--vp-nav-height) + var(--demo-gap)) var(--demo-gap);
  }

  .sh--measured .sh__screen {
    width: 1112px;
    height: 773px;
  }
}

.sh__stage {
  position: relative;
  width: 100%;
  height: 100%;
}

.sh__frame {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

/*
 * 真实界面截图。
 *
 * 铺满 .sh__stage —— 也就是 iframe 实际占的那块：桌面下 stage 就是整块内屏，
 * 手机下 stage 是状态栏与安全区之间的那一段。截图按同样的尺寸抓（1112×773 /
 * 296×569），所以换帧时基本不重排。
 *
 */
.sh__poster {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: var(--sh-window-bg);
}

.sh__poster picture,
.sh__poster img {
  display: block;
  width: 100%;
  height: 100%;
}

.sh__poster img {
  object-fit: cover;
  object-position: center top;
  /* 截图自带界面配色，不参与主题反色 */
  user-select: none;
}

/* 截图淡出：真应用已经就位，交叉一下再撤，避免硬跳 */
.sh-poster-leave-active {
  pointer-events: none;
  transition: opacity 0.22s ease;
}

.sh-poster-leave-to {
  opacity: 0;
}

/* macOS 红绿灯：放在内屏里随应用一起缩放，与应用顶栏预留空位对齐 */
.sh__lights {
  position: absolute;
  top: 14px;
  left: 12px;
  z-index: 2;
  display: flex;
  gap: 8px;
  pointer-events: none;
}

.sh__lights i {
  display: block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  box-shadow: inset 0 0 1px rgba(0, 0, 0, 0.18);
}

.sh__lights i:nth-child(1) {
  background: #ff5f57;
}

.sh__lights i:nth-child(2) {
  background: #febc2e;
}

.sh__lights i:nth-child(3) {
  background: #28c840;
}

/*
 * 手机壳的状态栏与底部安全区：只在 ≤639px 的手机壳里存在，
 * 其余尺寸一律关掉，所以它们可以无条件写在模板里（SSR 也不会闪）。
 */
.sh__status,
.sh__safe {
  display: none;
}

.sh__safe {
  order: 1;
  flex: 0 0 auto;
  height: var(--sh-phone-safe-h);
  pointer-events: none;
}

/*
 * 平板 / 横屏手机仍用竖版界面，宽度随视口高度调整。
 * 窗口与海报同为 296:569，短屏允许向下滚动，保留完整的应用画面。
 */
@media (min-width: 640px) and (max-width: 767px) {
  .sh--embed .sh__window {
    width: min(100%, clamp(296px, 45svh, 354px));
    margin-inline: auto;
    aspect-ratio: 296 / 569;
  }

  .sh--embed .sh__screen {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    transform: none;
  }
}

/*
 * 红绿灯是「macOS 窗壳」的一部分：一旦离开桌面窗壳（≤767 去窗壳化、
 * ≤639 换成手机中框）就没有存在的理由。这条要独立于上面的高度规则，
 * 否则会被区间收窄漏掉，红绿灯就跑到手机屏里去了。
 */
@media (max-width: 767px) {
  .sh__lights {
    display: none;
  }
}

/*
 * 手机壳：把内屏装进设备中框。
 * 中框等宽（iPhone 那种窄边）；灵动岛不浮在内容上，而是占用状态栏的真实高度，
 * 内屏比例锁死 393×852，整体就是一台竖着的 iPhone。
 * 宽度封顶 380px：窄屏上填满，宽一点的窄屏上也不会被拉成横屏比例。
 *
 * 高度必须由内屏推出来（aspect-ratio + height: auto），
 * 这里显式写 height: auto 是为了把「高度归内屏管」这条约束钉死：
 * 一旦有更宽的媒体查询给 .sh__window 塞了固定高度，内屏就会被 overflow 裁掉底部。
 */
@media (max-width: 639px) {
  .sh--phone .sh__window {
    width: min(100%, 380px);
    margin-inline: auto;
    aspect-ratio: auto;
    height: auto;
    padding: var(--sh-phone-bezel);
    border: 0;
    border-radius: var(--sh-phone-radius);
    background: var(--sh-phone-frame);
    box-shadow: inset 0 0 0 1px var(--sh-phone-edge), var(--sh-phone-shadow);
  }

  /*
   * 状态栏：灵动岛在这里占掉一块真实高度，内屏剩下多少就给 iframe 多少。
   * 底色用 --sh-window-bg，与演示应用自己的画布同色，
   * 所以它看上去就是 iOS 那条状态栏，而不是一条硬边。
   */
  .sh--phone .sh__status {
    position: relative;
    z-index: 2;
    order: -1; /* DOM 里排在 iframe 之后，视觉上要在最上面 */
    display: flex;
    flex: 0 0 auto;
    justify-content: center;
    padding-top: var(--sh-phone-island-top);
    padding-bottom: var(--sh-phone-island-gap);
    background: var(--sh-window-bg);
  }

  .sh__time, .sh__signals { position: absolute; top: 50%; transform: translateY(-50%); }
  .sh__time { left: 12%; font: 650 min(4vw, 14px)/1 system-ui; letter-spacing: -.04em; }
  .sh__signals { right: 8%; width: 19%; }
  .sh--phone .sh__island {
    position: relative;
    display: block;
    width: var(--sh-phone-island-w);
    aspect-ratio: var(--sh-phone-island-ratio);
    border-radius: 999px;
    background: var(--sh-phone-island);
    box-shadow:
      inset 0 0 0 1px var(--sh-phone-island-ring),
      0 1px 2px rgba(0, 0, 0, 0.22);
  }

  .sh__island::after {
    content: '';
    position: absolute;
    right: 8%; top: 32%;
    height: 36%; aspect-ratio: 1;
    border-radius: 50%;
    background: radial-gradient(circle at 65% 30%, #353a54, #10111a 45%, #24242b);
  }

  /* 钛色外沿与内侧黑色屏幕边框。 */
  .sh--phone .sh__window::after {
    box-shadow: inset 0 0 0 1px var(--sh-phone-edge), inset 0 0 0 2px #dedbd5, inset 0 0 0 3.5px #777570;
  }

  /*
   * 内屏：比例锁死 iPhone 15/16 Pro 的 393×852，高度全部由宽度推出来，
   * 所以不管容器多宽，它都是一台竖着的 iPhone，不会被拉成横屏。
   * 内部改成纵向 flex：状态栏自适应 + 演示区吃掉剩余高度。
   */
  .sh--phone .sh__screen {
    position: relative;
    inset: auto;
    display: flex;
    flex-direction: column;
    width: 100%;
    aspect-ratio: var(--sh-phone-screen-ratio);
    height: auto;
    overflow: hidden;
    transform: none;
    border-radius: var(--sh-phone-screen-radius);
    /* 退回骨架时没有 iframe 铺底，内屏得自己给底色 */
    background: var(--sh-window-bg);
    /* 内屏与中框之间那道暗缝，不用 border 是为了不占内屏宽度 */
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.55);
  }

  /* 演示与截图共用同一块剩余空间，给状态栏和底部安全区让位。 */
  .sh--phone .sh__stage {
    flex: 1 1 auto;
    min-height: 0;
    width: 100%;
    height: auto;
  }

  .sh--phone .sh__safe {
    display: grid;
    place-items: end center;
    padding-bottom: 8px;
  }
  .sh__safe::after {
    content: '';
    width: 35%; height: 4px;
    border-radius: 4px;
    background: currentColor;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sh-poster-leave-active {
    transition: none;
  }
}
</style>
