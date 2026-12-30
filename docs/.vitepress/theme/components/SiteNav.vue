<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { useI18n } from '../i18n/index.js'
import { translationsFor } from '../i18n/routes.js'
import RepoLink from './RepoLink.vue'
import LanguageSwitch from './LanguageSwitch.vue'

const { isDark, frontmatter, lang } = useData()
const route = useRoute()
const { t } = useI18n()
const isEnglish = computed(() => lang.value === 'en-US' || (route.path || '').startsWith('/en/'))

// 首页的语言切换放在 SiteFooter；有互译的文档仍在顶栏切换。
const isLanding = computed(() => frontmatter.value?.layout === 'home')

const isTranslatedPage = computed(() => !isLanding.value && !!translationsFor(route.path))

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
  { key: 'changelog', href: '/changelog', enHref: '/en/changelog', match: ['/changelog', '/en/changelog'] },
  { key: 'support', hrefKey: 'links.support', match: ['/support'] },
]

const NAV_LANDING = [
  { key: 'features', href: '#features' },
  { key: 'desktop', href: '#desktop' },
  { key: 'docs', href: '/what-is-deepstudent', enHref: '/en/user-guide/' },
  { key: 'changelog', href: '/changelog', enHref: '/en/changelog', match: ['/changelog', '/en/changelog'] },
  { key: 'support', hrefKey: 'links.support' },
]

const links = computed(() => {
  const variant = isLanding.value ? 'landing' : 'docPage'
  const table = isLanding.value ? NAV_LANDING : NAV_DOCS
  return table.map((link) => ({
    ...link,
    href: link.hrefKey ? t(link.hrefKey) : (isEnglish.value && link.enHref ? link.enHref : link.href),
    text: t(`nav.${variant}.${link.key}`)
  }))
})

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
}

const onScroll = () => {
  if (!scrollRaf) scrollRaf = requestAnimationFrame(readScroll)
}

/** 文档页显示搜索和主题，首页显示仓库入口。 */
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

let desktopQuery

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
  desktopQuery = window.matchMedia('(min-width: 860px)')
  desktopQuery.addEventListener('change', closeMenu)
  window.addEventListener('keydown', onKeydown)
  readScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  desktopQuery?.removeEventListener('change', closeMenu)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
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
  <header class="SNav" :class="{ 'is-scrolled': scrolled, 'SNav--doc': !isLanding }">
    <div class="SNav__bar">
      <!-- 首页始终显示品牌名，文档宽屏只留图标。 -->
      <a class="SNav__brand" :href="t('links.home')" aria-label="DeepStudent">
        <!--
          黑白标：路径数据取自主仓库 helixnow/deep-student 的 public/logo-black.svg。
          用 currentColor 而不是 <img>，颜色只由 --sn-mark 决定，
          不再依赖两套图片文件，也就不可能出现彩色版本。
        -->
        <svg
          class="SNav__mark"
          viewBox="0 0 126 126"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M107.394 31.3911C107.394 34.1859 105.11 36.4515 102.292 36.4515C99.475 36.4515 97.191 34.1859 97.191 31.3911C97.191 28.5963 99.475 26.3307 102.292 26.3307C105.11 26.3307 107.394 28.5963 107.394 31.3911Z"
            fill="currentColor"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M10 29.6379C10 22.764 10 19.327 11.3378 16.7015C12.5145 14.3921 14.3921 12.5145 16.7015 11.3378C19.327 10 22.764 10 29.6379 10H96.3621C103.236 10 106.673 10 109.298 11.3378C111.608 12.5145 113.486 14.3921 114.662 16.7015C116 19.327 116 22.764 116 29.6379V35.6632C116 63.7837 116 77.844 110.527 88.5846C105.714 98.0323 98.0323 105.714 88.5846 110.527C77.844 116 63.7837 116 35.6632 116H29.6379C22.764 116 19.327 116 16.7015 114.662C14.3921 113.486 12.5145 111.608 11.3378 109.298C10 106.673 10 103.236 10 96.3621V29.6379ZM32.6636 38.85H53.598C72.1285 38.85 87.1504 53.8719 87.1504 72.4024C87.1504 90.9329 72.1285 105.955 53.598 105.955H32.6636C32.3707 105.955 32.2242 105.955 32.1004 105.952C25.4999 105.819 20.181 100.5 20.048 93.9C20.0456 93.7761 20.0456 93.6297 20.0456 93.3368V51.468C20.0456 51.1751 20.0456 51.0286 20.048 50.9048C20.181 44.3043 25.4999 38.9854 32.1004 38.8524C32.2242 38.85 32.3707 38.85 32.6636 38.85ZM95.8062 44.6188C103.183 44.6188 109.163 38.6866 109.163 31.3688C109.163 24.0511 103.183 18.1188 95.8062 18.1188C88.4294 18.1188 82.4493 24.0511 82.4493 31.3688C82.4493 38.6866 88.4294 44.6188 95.8062 44.6188ZM107.394 31.3911C107.394 34.1859 105.11 36.4515 102.292 36.4515C99.475 36.4515 97.191 34.1859 97.191 31.3911C97.191 28.5963 99.475 26.3307 102.292 26.3307C105.11 26.3307 107.394 28.5963 107.394 31.3911Z"
            fill="currentColor"
          />
        </svg>
        <span class="SNav__name">DeepStudent</span>
      </a>

      <div class="SNav__actions">
        <nav class="SNav__links" :aria-label="t('nav.primary')">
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
            语言开关只在有互译版本的页面出现，
            其余仍只有中文的文档页隐藏该控件，避免切语言后跳离当前阅读页。
          -->
          <!-- 星标只在落地页出现：文档页顶栏不给星数，免得把阅读页变成推广位 -->
          <RepoLink v-if="isLanding" />
          <LanguageSwitch v-if="isTranslatedPage" bare />
          <a
            v-if="!isLanding"
            class="SNav__cta"
            :href="downloadHref"
            :target="isExternal(downloadHref) ? '_blank' : undefined"
            :rel="isExternal(downloadHref) ? 'noopener noreferrer' : undefined"
          >{{ t('nav.download') }}</a>
        </div>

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
        <nav class="SNav__sheet-links" :aria-label="t('nav.primary')">
          <a
            v-for="link in links"
            :key="link.href"
            class="SNav__sheet-link"
            :class="{ 'is-active': isActive(link) }"
            :href="link.href"
            :target="isExternal(link.href) ? '_blank' : undefined"
            :rel="isExternal(link.href) ? 'noopener noreferrer' : undefined"
            @click="onNavClick"
          >{{ link.text }}</a>
        </nav>
        <div class="SNav__sheet-foot">
          <RepoLink v-if="isLanding" />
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
            v-if="!isLanding"
            class="SNav__cta"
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
.SNav {
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 30;
  height: var(--vp-nav-height);
}

.SNav__bar {
  display: flex;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;
  height: 100%;
  padding: 0 16px;
  pointer-events: auto;
  background: var(--sn-bar-bg);
  -webkit-backdrop-filter: var(--sn-blur);
  backdrop-filter: var(--sn-blur);
}

/*
 * 页面停在顶端（还没向下滑）时整条无色：落地页与文档页一样。
 * 模糊也一起关掉 —— 只把背景设透明、留着 backdrop-filter，首屏仍会横一道磨砂带。
 */
.SNav:not(.is-scrolled) .SNav__bar {
  background: transparent;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
.SNav:not(.SNav--doc) .SNav__bar {
  /* 与 .journey 同一条竖线：内容栏 = min(--journey-width, --hero-max-width)，
   * 品牌标自带 12px 内距，减掉它 logo 才落在标题那一列上。 */
  --content-width: min(var(--journey-width), var(--hero-max-width));
  --bar-pad: max(0px, (100% - var(--content-width)) / 2 - 12px);
  padding-inline: var(--bar-pad);
}

.SNav:not(.SNav--doc) .SNav__links { gap: 4px; }
.SNav:not(.SNav--doc) .SNav__actions { gap: 8px; }
.SNav:not(.SNav--doc) .SNav__burger span { border-radius: var(--lp-radius-pill); }
.SNav:not(.SNav--doc) .SNav__sheet { top: calc(var(--vp-nav-height) + 8px); }
.SNav:not(.SNav--doc) .SNav__sheet-link { padding-inline: 12px; }
.SNav:not(.SNav--doc) .SNav__sheet-foot { gap: 8px; padding-bottom: 8px; }

.SNav.is-scrolled .SNav__bar {
  box-shadow: 0 1px 0 var(--sn-border);
}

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
  /* 黑白两态只由这里决定：浅色 #1a1a1a，深色 #ffffff */
  color: var(--sn-mark);
}

.SNav__name {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.012em;
  line-height: 1;
  color: var(--sn-text);
}

.SNav__links {
  display: none;
  align-items: center;
  gap: 2px;
}

.SNav__link {
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 12px;
  border-radius: var(--sn-radius-ctl);
  font-size: 15px;
  font-weight: 450;
  line-height: 1;
  color: var(--sn-link);
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.16s ease;
}

.SNav__link:is(:hover, :focus-visible, .is-active),
.SNav__sheet-link:is(:hover, :focus-visible, .is-active) {
  color: var(--sn-text);
}

.SNav__link:hover {
  background: var(--sn-hover);
}

.SNav__link.is-active {
  font-weight: 600;
}

.SNav__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex: 1;
  gap: 10px;
  padding: 0 12px;
}

.SNav:not(.SNav--doc) .SNav__links { margin-right: auto; }
.SNav:not(.SNav--doc) .SNav__name { font-size: 18px; }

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
 * 主按钮：圆角矩形（8px），不是全圆胶囊 —— Notion 的按钮语言就是这样，
 * 也把「顶栏的动作」和「落地页 Hero 的胶囊主按钮」在形状上分开。
 * 实心、无描边、无投影：扁平条上再叠一层投影只会显脏。
 */
.SNav__cta {
  display: none;
  align-items: center;
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--sn-radius-btn);
  font-size: 15px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: 0;
  text-decoration: none;
  color: var(--sn-cta-text);
  background: var(--sn-cta-bg);
  transition: opacity 0.16s ease;
}

.SNav__cta:hover {
  opacity: 0.86;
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
  max-height: calc(100dvh - var(--vp-nav-height) - 24px);
  padding: var(--lp-menu-pad, 8px);
  border-radius: var(--sn-radius-panel);
  /* 与顶栏同一张面：留一点透，压一层模糊；描边与投影仍负责和页面分开 */
  background: var(--sn-menu-bg);
  -webkit-backdrop-filter: var(--sn-blur);
  backdrop-filter: var(--sn-blur);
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
  color: var(--sn-link);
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
  flex-wrap: wrap;
  justify-content: space-between;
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

/* 移动端收窄通栏内边距。 */
@media (max-width: 259px) {
  .SNav .SNav__name { display: none; }
  .SNav .SNav__actions { padding-inline: 0; }
}
@media (max-width: 859px) {
  .SNav:not(.SNav--doc) .SNav__actions { padding-right: 0; }
  /* 落地页窄屏的品牌与标题同一内缩，交给 --bar-pad；这里只收文档页的通用内距 */
  .SNav--doc .SNav__bar {
    padding: 0 12px;
  }
}

@media (min-width: 860px) {
  .SNav--doc .SNav__name {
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
@media (min-width: 860px) and (max-width: 1050px) {
  .SNav__link { padding-inline: 6px; font-size: 14px; }
  /* 只收导航项的间距，条本身仍按内容栏内缩：否则 860–1050 之间 logo 会离开标题那条竖线 */
  .SNav:not(.SNav--doc) .SNav__name { display: none; }
}
</style>
