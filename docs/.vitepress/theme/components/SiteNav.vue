<script setup>
import { translationsFor } from '../i18n/routes.js'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { useI18n } from '../i18n/index.js'
import LanguageSwitch from './LanguageSwitch.vue'
import BrandMark from './BrandMark.vue'

const { isDark, frontmatter, lang } = useData()
const route = useRoute()
const { t } = useI18n()
const isEnglish = computed(() => lang.value === 'en-US' || (route.path || '').startsWith('/en/'))

/**
 * 顶栏导航：**一条通栏（左=品牌，中=漂浮白胶囊导航，右=工具与下载键）**。
 *
 * 三段：品牌贴左沿；导航是一颗**居中的白色胶囊**，里面几个导航项等距排开；
 * 右侧是工具（文档页：搜索 / 主题 / 语言）与一颗下载键 —— 那颗键与首屏
 * 「下载 macOS 版」同一套实体键材质（theme/styles/key.css 的 .dlk），深色下自动换成浅色键面。
 * 顶栏本体在页面顶端透明，内容滚到下面才浮出底色与发丝线（见 <style>）。
 *
 * **落地页和文档页是两套 header**，按页面类型切换：
 *
 * · 落地页（`frontmatter.layout === 'home'`）：导航只留「文档 / 支持」两个出口；
 *   右侧只有「语言 + 下载」，搜索与主题工具不出现。
 * · 文档页：导航是路由（文档 / 路线图 / QA / 支持）；
 *   右侧是「搜索 + 主题 + 语言 + 下载」。
 *
 * 语言开关只在存在互译版本的页面出现（两处引用都带 `v-if="isTranslatedPage"`）：
 * 首页提供四种语言，快速上手、指南总览与更新说明提供中英文，
 * 其余文档页仍只有中文，避免给一个「切了语言但正在读的页没了」的开关。
 *
 * 导航数据、工具栏是两个变体，改一边不会牵动另一边。
 * 文档搜索的 ⌘K / Ctrl+K 由 VitePress 全局注册，落地页没有搜索图标也不影响文档页。
 * < 860px：右侧一丛收敛为「三个横线」，点击展开面板（面板里保留主题切换）。
 *
 * 备注：落地页各 section 仍带 id（flow / features / privacy / faq，定义在 HomePage.vue），
 * 顶栏已经不用它们，但 `/#faq` 这类深链仍然有效（`.lp-block` 上留了 scroll-margin-top）。
 */
const isLanding = computed(() => frontmatter.value?.layout === 'home')

const isTranslatedPage = computed(() => Boolean(translationsFor(route.path)))

const isExternal = (href) => /^https?:\/\//.test(href || '')

const downloadHref = computed(() => t('links.download'))

/**
 * 导航项结构（href / match 是路由信息，与语言无关），文案统一走 i18n 的 nav.*。
 * 新增语言不需要动这里，只要在 messages/<lang>.js 里补 nav.landing / nav.docPage。
 */
const NAV_DOCS = [
  { key: 'docs', href: '/what-is-deepstudent', enHref: '/en/user-guide/', match: ['/what-is-deepstudent', '/start', '/en/start', '/user-guide', '/en/user-guide', '/guide', '/about', '/developers'] },
  { key: 'roadmap', href: '/timeline', match: ['/timeline'] },
  { key: 'qa', href: '/A-Q', match: ['/A-Q'] },
  { key: 'support', hrefKey: 'links.support', match: ['/support'] },
]

/**
 * 落地页导航：只留两个出口（不出现页内锚点、路线图、QA）。
 * 英文页的文档出口指向英文用户指南（/en/user-guide/），支持页走 GitHub Discussions。
 */
const NAV_LANDING = [
  { key: 'docs', href: '/what-is-deepstudent', enHref: '/en/user-guide/' },
  { key: 'support', hrefKey: 'links.support' },
]

/**
 * 落地页顶栏中间那颗导航胶囊（版式照参考稿：品牌居左、导航居中、下载居右）。
 * 内容与 NAV_LANDING 同一套文案（nav.landing.*），只是多铺两个出口：
 * 文档 / 路线图 / 问答 / 支持 进胶囊，「下载」仍是右侧那颗实体键。
 * 落地页不再渲染右侧那丛里的文字导航（见模板），免得同一组链接出现两遍。
 */
const NAV_LANDING_CENTER = [
  { key: 'docs', href: '/what-is-deepstudent', enHref: '/en/user-guide/', match: NAV_DOCS[0].match },
  { key: 'roadmap', href: '/timeline', match: ['/timeline'] },
  { key: 'qa', href: '/A-Q', match: ['/A-Q'] },
  { key: 'support', hrefKey: 'links.support', match: ['/support'] },
]

const resolveLink = (link, variant) => ({
  ...link,
  href: link.hrefKey ? t(link.hrefKey) : (isEnglish.value && link.enHref ? link.enHref : link.href),
  text: t(`nav.${variant}.${link.key}`)
})

const links = computed(() => {
  const variant = isLanding.value ? 'landing' : 'docPage'
  const table = isLanding.value ? NAV_LANDING : NAV_DOCS
  return table.map((link) => resolveLink(link, variant))
})

const centerLinks = computed(() =>
  NAV_LANDING_CENTER.map((link) => resolveLink(link, 'landing'))
)

/*
 * 中间胶囊只在「真的挤得开」时出现。
 *
 * 品牌标、胶囊、右侧那丛是三段各自贴边 / 居中：视口一窄，居中的胶囊就会和两端叠上。
 * 所以挂载后量一次：胶囊固有宽度 + 两端实际占宽 + 两侧各留 48px 呼吸，放不进栏宽就整个隐藏，
 * 导航照旧从右侧那丛和汉堡面板里走（内容一条不少）。窗口缩放、字体加载完都重算。
 *
 * 量宽度用的是挂在胶囊上的 ref 而不是选择器：`display: none` 之后 offsetWidth 是 0，
 * 所以只在「显示着」的那一次量，隐藏后保留结论，不反复在 0 与固有宽度之间跳。
 */
const centerShown = ref(true)
const barEl = ref(null)
const centerEl = ref(null)
let resizeObserver = null

const measureCenter = () => {
  // 胶囊在 860px 以下不渲染（CSS 收起），量出来的 0 宽度没有意义
  if (!isLanding.value || !window.matchMedia('(min-width: 860px)').matches) return
  const bar = barEl.value
  const pill = centerEl.value
  if (!bar || !pill) return
  const brand = bar.querySelector('.SNav__brand')
  const actions = bar.querySelector('.SNav__actions')
  const side = (brand?.offsetWidth ?? 0) + (actions?.offsetWidth ?? 0)
  if (!bar.clientWidth || !pill.offsetWidth) return
  const needed = side + pill.offsetWidth + 96
  // 两个方向都判：窗口拉宽回来时胶囊要自己回来，而不是藏过一次就再也不出现
  centerShown.value = needed <= bar.clientWidth
}

const norm = (p) => (p || '/').replace(/\.html$/, '').replace(/(.)\/$/, '$1')

const isActive = (link) => {
  if (!link.match) return false
  const path = norm(route.path)
  return link.match.some((m) => path === m || path.startsWith(`${m}/`))
}

/** 移动端面板里点导航要先关面板（顶栏里调一次也无害） */
const onNavClick = () => {
  closeMenu()
}

/* ── 滚动状态：只用来决定那条 1px 发丝线出不出现 ──
 * 顶栏本身在顶端时完全无分界，内容滚到条下面才浮出分隔线。
 * 滚动事件里不直接改 class，先落到 rAF 里合帧 ——
 * 滚动过程中 scroll 的触发密度远高于渲染帧，每次都写 DOM 是白烧。
 */
const scrolled = ref(false)
let scrollRaf = 0

const readScroll = () => {
  scrollRaf = 0
  scrolled.value = (window.scrollY || window.pageYOffset || 0) > 4
  // 上次量的时候胶囊还藏着（量不到宽度），现在滚了，再量一次看挤不挤得开
  if (!centerShown.value) measureCenter()
}

const onScroll = () => {
  if (!scrollRaf) scrollRaf = requestAnimationFrame(readScroll)
}

/** 搜索 / 主题入口只在文档页出现：落地页右侧保持「语言 + 下载」 */
const showTools = computed(() => !isLanding.value)

/** 唤起 VitePress 内置本地搜索（组件仍在挂载，仅视觉隐藏） */
const openSearch = () => {
  if (typeof document === 'undefined') return
  const btn = document.querySelector('#local-search button')
  if (btn) {
    btn.click()
    return
  }
  window.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true })
  )
}

const toggleTheme = () => {
  isDark.value = !isDark.value
}

/* ── 移动端面板 ── */
const menuOpen = ref(false)
const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}
const closeMenu = () => {
  menuOpen.value = false
}

watch(
  () => route.path,
  () => closeMenu()
)

const onKeydown = (event) => {
  if (event.key === 'Escape') closeMenu()
}

watch(menuOpen, (open) => {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('sn-menu-open', open)
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  readScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  measureCenter()
  if (typeof ResizeObserver !== 'undefined' && barEl.value) {
    resizeObserver = new ResizeObserver(measureCenter)
    resizeObserver.observe(barEl.value)
  }
  // 字体晚到会把胶囊撑宽一截，加载完再量一次
  document.fonts?.ready?.then(measureCenter)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
  resizeObserver?.disconnect()
  if (scrollRaf) cancelAnimationFrame(scrollRaf)
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('sn-menu-open')
  }
})
</script>

<template>
  <!--
    `SNav--doc`：文档页的修饰类，窄屏整条不渲染（见 <style> 里 max-width: 859px）。
    CSS 判断不了页面类型（<html> 上没有落地页/文档页的标记），所以由这里挂出来；
    根元素是 SSR 出来的，class 随首屏 HTML 一起到，不会有「先渲染再消失」的一跳。
  -->
  <header
    class="SNav"
    :class="{ 'is-scrolled': scrolled, 'SNav--doc': !isLanding, 'is-landing': isLanding }"
  >
    <!--
      渐进模糊（只有落地页）：顶栏下面一层「背景模糊 + 底色」，蒙版让它自上而下淡出。
      白字厚标题、深色窗口之类的硬边滚到条下时，在这一层里被揉开、颜色收向页面底色，
      于是一张卡片能从顶栏底下「穿过去」而不是被一条硬线拦腰切掉 —— 做法见 <style>。
      与正在改的版式无关：通栏实心还是三段式，这一层都只是压在上面的一层磨砂。
    -->
    <div v-if="isLanding" class="SNav__veil" aria-hidden="true" />

    <div ref="barEl" class="SNav__bar">
      <!-- 左：品牌（PC 端只留图形标，与 Notion 一致；窄屏没有导航可让，补上字标） -->
      <a class="SNav__brand" :href="t('links.home')" aria-label="DeepStudent">
        <!--
          黑白标：BrandMark 的路径取自主仓库 helixnow/deep-student 的 public/logo-black.svg。
          用 currentColor 而不是 <img>，颜色只由 --sn-mark 决定，
          不再依赖两套图片文件，也就不可能出现彩色版本。
        -->
        <BrandMark class="SNav__mark" />
        <span class="SNav__name">DeepStudent</span>
      </a>

      <!--
        中：导航。绝对居中在整条顶栏的正中（不是占满剩余空间再往右推），
        两侧 flex: 0 0 auto。

        落地页是参考稿那颗**浮起来的白胶囊**（文档 / 路线图 / 问答 / 支持），
        挤不开时整颗收起，导航改走右侧那丛（见 centerShown）；
        文档页仍是朴素文字，不套底。
      -->
      <nav
        v-if="isLanding"
        v-show="centerShown"
        ref="centerEl"
        class="SNav__links SNav__links--pill"
        :aria-label="t('nav.primary')"
      >
        <a
          v-for="link in centerLinks"
          :key="link.href + link.text"
          class="SNav__link"
          :class="{ 'is-active': isActive(link) }"
          :href="link.href"
          :target="isExternal(link.href) ? '_blank' : undefined"
          :rel="isExternal(link.href) ? 'noopener noreferrer' : undefined"
          @click="onNavClick"
        >{{ link.text }}</a>
      </nav>
      <nav v-else class="SNav__links" :aria-label="t('nav.primary')">
        <a
          v-for="link in links"
          :key="link.href"
          class="SNav__link"
          :class="{ 'is-active': isActive(link) }"
          :href="link.href"
          :target="isExternal(link.href) ? '_blank' : undefined"
          :rel="isExternal(link.href) ? 'noopener noreferrer' : undefined"
          @click="onNavClick"
        >{{ link.text }}</a>
      </nav>

      <!--
        右：工具栏。文档页 =「搜索 + 主题 + 语言」+ 下载键；
        落地页只有「语言」+ 下载键，工具不出现（见 showTools）。
        下载键与首屏那颗「下载 macOS 版」同一材质（theme/styles/key.css 的 .dlk），
        只保留一句话、链到下载页 —— 顶栏里不展开版本清单，见 <style>。
      -->
      <div class="SNav__actions">
        <div class="SNav__desktop">
          <template v-if="showTools">
            <button
              class="SNav__icon"
              type="button"
              :aria-label="t('nav.search')"
              :title="t('nav.search')"
              @click="openSearch"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4.5 4.5" stroke-linecap="round" />
              </svg>
            </button>

            <button
              class="SNav__icon"
              type="button"
              :aria-label="t('nav.theme')"
              :title="t('nav.theme')"
              @click="toggleTheme"
            >
              <span class="t-icon-swap" :data-state="isDark ? 'a' : 'b'" aria-hidden="true">
                <svg class="t-icon" data-icon="a" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.2" />
                  <path
                    d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"
                    stroke-linecap="round"
                  />
                </svg>
                <svg class="t-icon" data-icon="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" stroke-linejoin="round" />
                </svg>
              </span>
            </button>
          </template>

          <!--
            语言开关只展示当前页面已有的译本，
            其余仍只有中文的文档页隐藏该控件，避免切语言后跳离当前阅读页。
          -->
          <LanguageSwitch v-if="isTranslatedPage" bare />
        </div>

        <a
          class="SNav__cta dlk dlk--primary dlk--lg"
          :href="downloadHref"
          :target="isExternal(downloadHref) ? '_blank' : undefined"
          :rel="isExternal(downloadHref) ? 'noopener noreferrer' : undefined"
        >{{ t('nav.download') }}</a>

        <button
          class="SNav__burger"
          :class="{ 'is-open': menuOpen }"
          type="button"
          :aria-label="t('nav.menu')"
          :aria-expanded="menuOpen"
          @click="toggleMenu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>

    <Transition name="sn-fade">
      <div v-if="menuOpen" class="SNav__backdrop" @click="closeMenu" />
    </Transition>

    <Transition name="sn-drop">
      <div v-if="menuOpen" class="SNav__sheet">
        <!-- 落地页面板里铺的是中间胶囊那四条（链路图 / 问答 / 支持都在） -->
        <nav class="SNav__sheet-links" :aria-label="t('nav.primary')">
          <a
            v-for="link in isLanding ? centerLinks : links"
            :key="link.href + link.text"
            class="SNav__sheet-link"
            :class="{ 'is-active': isActive(link) }"
            :href="link.href"
            :target="isExternal(link.href) ? '_blank' : undefined"
            :rel="isExternal(link.href) ? 'noopener noreferrer' : undefined"
            @click="onNavClick"
          >{{ link.text }}</a>
        </nav>
        <div class="SNav__sheet-foot">
          <LanguageSwitch v-if="isTranslatedPage" />
          <button
            class="SNav__icon"
            type="button"
            :aria-label="t('nav.theme')"
            @click="toggleTheme"
          >
            <span class="t-icon-swap" :data-state="isDark ? 'a' : 'b'" aria-hidden="true">
              <svg class="t-icon" data-icon="a" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" />
                <path
                  d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"
                  stroke-linecap="round"
                />
              </svg>
              <svg class="t-icon" data-icon="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5Z" stroke-linejoin="round" />
              </svg>
            </span>
          </button>
          <a
            class="SNav__cta dlk dlk--primary dlk--lg"
            :href="downloadHref"
            :target="isExternal(downloadHref) ? '_blank' : undefined"
            :rel="isExternal(downloadHref) ? 'noopener noreferrer' : undefined"
            @click="closeMenu"
          >{{ t('nav.download') }}</a>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
/*
 * 三段布局：品牌 · 居中导航胶囊 · 右侧工具与下载键。
 *
 * 状态只有两档，由 header 上的 .is-scrolled 决定（SiteNav 的 scroll 监听切换）：
 * · 页面在顶端：整条透明 —— 品牌、导航胶囊、下载键各自浮在页面上，
 *   没有通栏底色，也没有底部分界；
 * · 滚动之后：通栏浮出一层与胶囊同色的底 + 一条发丝线，
 *   让「压在内容上面的一条实心栏」读得出来。
 *
 * 导航胶囊**始终**是有底的白胶囊（不随滚动显隐）：它是这一版版式的正中一景，
 * 两档之间只有通栏底色在动，胶囊自身的几何与底色都不变 —— 滚动时零位移。
 *
 * 通栏：品牌贴视口左沿、右侧一丛贴右沿，导航胶囊绝对居中在整条上，
 * 与两侧内容各不相干；品牌落在 28px 上（16 + 12）。
 */
.SNav {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 30;
  height: var(--vp-nav-height);
  /* 整条不吃指针事件：真正接收点击的是品牌、导航胶囊与右侧一丛，空档留给页面内容 */
  pointer-events: none;
  transition:
    background-color var(--sn-capsule-dur) var(--sn-capsule-ease),
    box-shadow var(--sn-capsule-dur) var(--sn-capsule-ease);
}

.SNav.is-scrolled {
  background: var(--sn-bar-bg);
  box-shadow: 0 1px 0 var(--sn-border);
}

.SNav__bar {
  position: relative;
  display: flex;
  align-items: center;
  /* 两端撑开：品牌贴左、工具贴右；导航靠绝对定位落在正中，不参与这条 flex */
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
  height: 100%;
  padding: 0 16px;
  pointer-events: none;
}

/* ── 右侧一丛（工具 + 语言 + 下载）：自己不铺底，与导航胶囊分开 ── */
.SNav__actions {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 48px;
  pointer-events: auto;
}

/*
 * 渐进模糊（只有落地页；文档页没有这一层 —— SiteNav--doc 另有一套整条实心顶栏）。
 *
 * 做法是 iOS / instant.page 那套「遮罩 + 背景模糊」：一层 backdrop-filter: blur()
 * 铺在顶栏下面的带子里，再用 mask 让**模糊强度**自上而下递减 ——
 * mask-image 管的是这一层（连同它的背景与 backdrop-filter 输出）的不透明度，
 * 于是贴近顶栏的几像素是实的、往下逐渐化开，而不是一条 blur 硬边。
 *
 * 带子比栏高多出一截（--sn-veil-fade），那一截是淡出区：
 * 顶栏本体 48px 高、居中在 64px 的 --vp-nav-height 里，所以实心区铺到栏底，
 * 之后再用半个栏高的距离化开。任何内容滚进来都不会在栏沿处「咔嚓」断一刀。
 *
 * 底色取页面底色（--vp-c-bg）而不是白色 / 黑色：两种主题各自把内容收向自己的底，
 * 深色下照抄一层白色渐隐，内容会先在条下泛出一片灰雾。
 * 底色同样走蒙版，所以它只在实心区压一点点，淡出区里几乎不改变内容。
 */
.SNav__veil {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: calc(var(--vp-nav-height) + var(--sn-veil-fade));
  pointer-events: none;
  /*
   * 淡出终点留 0.001 而不是 0：很多浏览器在蒙版最后完全归零时会整层跳变，
   * 留一个几乎看不见的值，过渡才是一路平滑地落到底。
   */
  --sn-veil-mask: linear-gradient(
    to bottom,
    #000 var(--vp-nav-height),
    rgb(0 0 0 / 0.001) calc(var(--vp-nav-height) + var(--sn-veil-fade))
  );
  background: linear-gradient(
    to bottom,
    color-mix(in srgb, var(--vp-c-bg) 12%, transparent),
    transparent
  );
  -webkit-mask-image: var(--sn-veil-mask);
  mask-image: var(--sn-veil-mask);
}

/*
 * 只在真的滚过内容之后才上模糊：页面在顶端时首屏标题就在这条带子里，
 * 没有东西「穿过」顶栏，先模糊反而把标题的鼻尖磨掉。
 * 状态切换走 header 上的 .is-scrolled，和整条通栏浮出底色是同一根线。
 */
.SNav.is-scrolled .SNav__veil {
  -webkit-backdrop-filter: blur(var(--sn-veil-blur)) saturate(1.6);
  backdrop-filter: blur(var(--sn-veil-blur)) saturate(1.6);
}

/*
 * 条里的字自己再上一层：小字号压在整条磨砂底下，即使蒙版全不透明，
 * 也会被下面的模糊吃掉一点笔画的锐角，读起来像「隔着玻璃」。给它单独建一层渲染上下文。
 * 导航胶囊是实心底，本来就不会被吃掉，这里只护住直接压在页面上那几块。
 */
.SNav__brand,
.SNav__actions,
.SNav__links {
  isolation: isolate;
}

/* ── 左：品牌。不是胶囊 —— 只给图形标本身，没有任何底与投影 ── */
.SNav__brand {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 8px;
  height: 48px;
  /* 内边距只为定位服务：图形标落在视口 28px 上（16 + 12），滚动前后都不动 */
  padding: 0 12px;
  pointer-events: auto;
  text-decoration: none;
}

.SNav__mark {
  display: block;
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  /* 图形标不套底：它自己就是一枚圆角方块，外面再加圆角矩形只会把标记缩小又收一道边。
     黑白两态只由这里决定：浅色 #1a1a1a，深色 #ffffff */
  border-radius: 0;
  background: none;
  color: var(--sn-mark);
}

.SNav__name {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.012em;
  line-height: 1;
  color: var(--sn-text);
}

/* ── 中：导航胶囊。绝对居中，不参与两侧的 flex 分配 ── */
.SNav__links {
  /* 窄屏整条收起（那里只有品牌 + 下载键 + 汉堡） */
  display: none;
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  align-items: center;
  gap: var(--sn-nav-gap);
  height: 48px;
  box-sizing: border-box;
  padding: 0 var(--sn-nav-pad);
  border-radius: 999px;
  /* 一颗常驻的实心白胶囊：与页面底色分开，不靠描边（深色下同理） */
  background: var(--sn-capsule-bg);
  box-shadow: var(--sn-capsule-shadow);
  pointer-events: auto;
}

.SNav__link {
  display: inline-flex;
  align-items: center;
  height: 38px;
  padding: 0 8px;
  border-radius: var(--sn-radius-ctl);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  /*
   * 导航项同色同字重，靠 hover 底与「当前页加粗」区分。
   * 字号比旧版（在右侧一丛里）大一号：这一版导航是正中一景，字要撑得住胶囊。
   */
  color: var(--sn-text);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.16s ease;
}

.SNav__link:hover {
  background: var(--sn-hover);
}

.SNav__link.is-active {
  font-weight: 600;
}

/* 有底白胶囊里不能再用「浅灰底 hover」：那条 5% 的黑叠在白上几乎看不见，反而显脏。
   换成一档更实的灰，悬停才读得出来 */
.SNav__links--pill .SNav__link:hover {
  background: var(--sn-capsule-hover);
}

/* ── 右侧一丛：紧贴右沿 ── */
.SNav__actions {
  flex: 0 0 auto;
  padding: 0;
}

.SNav__desktop {
  display: none;
  align-items: center;
  gap: 4px;
}

.SNav__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: var(--sn-radius-ctl);
  background: transparent;
  color: var(--sn-text-muted);
  cursor: pointer;
  transition: color 0.16s ease, background-color 0.16s ease;
}

.SNav__icon:hover {
  color: var(--sn-text);
  background: var(--sn-hover);
}

.SNav__icon svg {
  width: 17px;
  height: 17px;
}

/*
 * 主按钮：与首屏那颗「下载 macOS 版」（HomeDownload.vue）**同一套材质与同一组几何** ——
 * 面、边、顶部高光、底部暗线、两层落地影、悬停抬一档、按下沉 1u 全在
 * theme/styles/key.css 的 `.dlk`，16px 字 / 45.7px 高 / 22u 内边距也与那颗对得上，
 * 深浅两套跟着它一起换。原先那颗独立配色的实心胶囊（--sn-cta-*）连同变量一起撤掉。
 *
 * 这里只写顶栏这一个位置的差别：圆角覆盖成胶囊（key.css 的 10u 是方键的角），
 * 与中间那颗导航胶囊同一条圆角语言；字距归零，跟导航项对齐。
 * 只给一句话、链到下载页：顶栏里不展开版本清单，重活留给首屏与下载页。
 */
.SNav__cta {
  display: none;
  --dlk-radius: calc(20 * var(--dlk-u));
  letter-spacing: 0;
}

/* ── 移动端「三个横线」 ── */
.SNav__burger {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: var(--sn-radius-btn);
  background: transparent;
  color: var(--sn-text);
  cursor: pointer;
  transition: background-color 0.16s ease;
}

.SNav__burger:hover {
  background: var(--sn-hover);
}

.SNav__burger span {
  display: block;
  width: 16px;
  height: 1.5px;
  border-radius: 2px;
  background: currentColor;
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}

.SNav__burger.is-open span:nth-child(1) {
  transform: translateY(5.5px) rotate(45deg);
}

.SNav__burger.is-open span:nth-child(2) {
  opacity: 0;
}

.SNav__burger.is-open span:nth-child(3) {
  transform: translateY(-5.5px) rotate(-45deg);
}

/* ── 移动端展开面板 ── */
.SNav__backdrop {
  position: fixed;
  inset: 0;
  z-index: 28;
  background: rgba(0, 0, 0, 0.28);
  pointer-events: auto;
}

.SNav__sheet {
  position: fixed;
  /*
   * 吸附在通栏下沿：栏高就是 --vp-nav-height，这里跟着变量走，
   * 不写死数字（旧版写死 60px，跟栏高 64px 差 4px，顶端看着像没贴住）。
   */
  top: calc(var(--vp-nav-height) + 6px);
  right: 12px;
  left: 12px;
  z-index: 29;
  box-sizing: border-box;
  max-height: calc(100vh - var(--vp-nav-height) - 24px);
  padding: 8px;
  border-radius: var(--sn-radius-panel);
  /* 与顶栏同一张实心面 + 描边 + 投影；上一版用的是 backdrop 模糊，那属于玻璃那一路的语言，这里不再用 */
  background: var(--sn-menu-bg);
  border: 1px solid var(--sn-border);
  box-shadow: var(--sn-menu-shadow);
  overflow-y: auto;
  overscroll-behavior: contain;
  pointer-events: auto;
}

.SNav__sheet-links {
  display: flex;
  flex-direction: column;
}

.SNav__sheet-link {
  padding: 12px 14px;
  border-radius: var(--sn-radius-ctl);
  font-size: 15px;
  font-weight: 450;
  color: var(--sn-text);
  text-decoration: none;
  transition: background-color 0.16s ease;
}

.SNav__sheet-link:hover {
  background: var(--sn-hover);
}

.SNav__sheet-link.is-active {
  font-weight: 600;
  background: var(--sn-hover);
}

.SNav__sheet-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 6px;
  padding: 12px 8px 6px;
  border-top: 1px solid var(--sn-border);
}

.SNav__sheet-foot .SNav__cta {
  display: inline-flex;
  margin-left: auto;
}

/* ── 过渡 ── */
.sn-fade-enter-active,
.sn-fade-leave-active {
  transition: opacity 0.28s ease;
}

.sn-fade-enter-from,
.sn-fade-leave-to {
  opacity: 0;
}

.sn-drop-enter-active {
  transition: opacity 0.3s ease, transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.sn-drop-leave-active {
  transition: opacity 0.2s ease, transform 0.22s ease;
}

.sn-drop-enter-from,
.sn-drop-leave-to {
  opacity: 0;
  transform: translateY(-10px) scale(0.985);
}

@media (prefers-reduced-motion: reduce) {
  .SNav__bar,
  .sn-fade-enter-active,
  .sn-fade-leave-active,
  .sn-drop-enter-active,
  .sn-drop-leave-active,
  .SNav__burger span {
    transition: none;
  }
}

/* 移动端：整条内边距收窄，两颗胶囊离视口边更近一点（左 12 + 12 = 24px） */
@media (max-width: 859px) {
  .SNav__bar {
    padding: 0 12px;
  }
}

/*
 * 空间紧一点时导航胶囊先收内边距：三项之间的空隙从 8px 收到 0、
 * 胶囊内边距从 16px 收到 8px。两侧的品牌与右侧一丛宽度不变，
 * 过程中胶囊只是变窄、仍然居中，不会碰到两侧。
 */
@media (max-width: 1080px) {
  .SNav__links {
    --sn-nav-pad: 8px;
    --sn-nav-gap: 0px;
  }
}

/* PC：展开主导航与下载按钮，收起汉堡 */
/* 窄屏滚过交互区时，给品牌和菜单共同的底色，避免图形或讲义文字透出来。 */
@media (max-width: 859px) {
  .SNav.is-scrolled:not(.SNav--doc) .SNav__bar {
    background: var(--sn-bar-bg);
    box-shadow: 0 1px 0 var(--vp-c-divider);
  }

  .SNav.is-scrolled:not(.SNav--doc) .SNav__actions { box-shadow: none; }
}

@media (min-width: 860px) {
  /* 胶囊里空间有限，图形标足够认品牌，PC 端不再出字标 */
  .SNav__name {
    display: none;
  }

  .SNav__links {
    display: flex;
  }

  .SNav__desktop {
    display: flex;
  }

  .SNav__cta {
    display: inline-flex;
  }

  .SNav__burger {
    display: none;
  }
}
</style>
