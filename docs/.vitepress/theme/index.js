import { useData, useRoute } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import { defineAsyncComponent, nextTick, onMounted, onUnmounted, watch } from 'vue'
import Layout from './Layout.vue'
import HomePage from './components/HomePage.vue'
import { scheduleAnalytics } from './lib/analytics.js'
import './custom.css'
import { installTypography } from './lib/typography.js'

let mediumZoomLoader

const loadMediumZoom = async () => {
  if (!mediumZoomLoader) {
    mediumZoomLoader = import('medium-zoom').then((module) => module.default)
  }

  return mediumZoomLoader
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
    app.component('MermaidDiagram', defineAsyncComponent(() => import('./components/MermaidDiagram.vue')))
    // 指南截图仍参与 SSR，首页不再加载两种语言的截图清单。
    app.component('GuideDemo', defineAsyncComponent(() => import('./components/GuideDemo.vue')))
  },
  setup() {
    const route = useRoute()
    const { isDark } = useData()
    let zoomInstance = null
    let zoomRevision = 0

    // 初始化图片缩放功能
    const initZoom = async () => {
      if (typeof document === 'undefined') return
      const revision = ++zoomRevision

      const zoomTargets = [
        '.vp-doc p > img:not(.no-zoom):not([data-no-zoom])',
        '.vp-doc li > img:not(.no-zoom):not([data-no-zoom])',
        '.vp-doc td > img:not(.no-zoom):not([data-no-zoom])',
        '.vp-doc .gd__img:not(.no-zoom):not([data-no-zoom])'
      ].join(', ')
      const hasTargets = document.querySelector(zoomTargets)

      if (!hasTargets) {
        zoomInstance?.detach()
        zoomInstance = null
        return
      }

      const mediumZoom = await loadMediumZoom()
      if (revision !== zoomRevision) return

      zoomInstance?.detach()
      zoomInstance = mediumZoom(zoomTargets, {
        background: isDark.value ? 'rgba(10, 10, 12, 0.95)' : 'rgba(255, 255, 255, 0.95)'
      })
    }

    // 更新 meta theme-color
    const updateThemeColor = () => {
      if (typeof document === 'undefined') return
      const meta = document.querySelector('meta[name="theme-color"]:not([media])')
      if (meta) {
        meta.setAttribute('content', isDark.value ? '#0a0a0c' : '#f5f5f7')
      }
    }

    const onZoomRefresh = () => {
      nextTick(() => initZoom())
    }

    let stopTypography
    onMounted(() => {
      stopTypography = installTypography()
      scheduleAnalytics(import.meta.env.VITE_LA_CONFIG)
      window.addEventListener('ds-docs-zoom-refresh', onZoomRefresh)
      nextTick(() => {
        initZoom()
        updateThemeColor()
      })
    })

    watch(() => route.path, onZoomRefresh)

    onUnmounted(() => {
      stopTypography?.()
      if (typeof window !== 'undefined') {
        window.removeEventListener('ds-docs-zoom-refresh', onZoomRefresh)
      }
      zoomRevision++
      zoomInstance?.detach()
      zoomInstance = null
    })

    // 监听主题变化更新 theme-color
    watch(isDark, () => {
      updateThemeColor()
      // 重新初始化 zoom 以更新背景色
      nextTick(() => initZoom())
    })
  }
}
