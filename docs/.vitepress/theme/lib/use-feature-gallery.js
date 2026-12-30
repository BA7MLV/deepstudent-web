import { onMounted, onUnmounted } from 'vue'

// 默认原生横滑。整组内容放得进导航栏下方时才固定，文字放大后同样适用。
export function useFeatureGallery(features) {
  let dispose
  onMounted(() => {
    if (!window.ResizeObserver || !CSS.supports('height: 100svh')) return
    const section = features.value
    const content = section.querySelector('.gallery-content')
    const viewport = section.querySelector('.gallery-window')
    const track = section.querySelector('.gallery-track')
    const eligible = matchMedia(
      '(min-width: 768px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)'
    )
    const native = CSS.supports('animation-timeline: view()') &&
      CSS.supports('animation-range: contain') && CSS.supports('view-timeline-inset: 1px')
    section.classList.toggle('has-timeline', native)
    let distance = 0
    let frame = 0
    let top = 0

    function offset() {
      return top - section.getBoundingClientRect().top
    }

    function render() {
      frame = 0
      const x = Math.max(0, Math.min(distance, offset()))
      section.style.setProperty('--shift', -x + 'px')
      section.style.setProperty('--progress', x / distance)
    }

    function requestRender() {
      if (!frame) frame = requestAnimationFrame(render)
    }

    function reset() {
      window.removeEventListener('scroll', requestRender)
      cancelAnimationFrame(frame)
      frame = 0
    }

    function measure() {
      top = parseFloat(getComputedStyle(section).scrollMarginTop)
      const travel = track.offsetWidth - viewport.clientWidth
      const fits = content.offsetHeight + 32 <= document.documentElement.clientHeight - top
      distance = eligible.matches && fits ? Math.max(0, travel) : 0
      section.classList.toggle('is-pinned', distance > 0)
      section.style.setProperty('--travel', distance + 'px')
      if (distance) viewport.scrollLeft = 0
      reset()
      if (distance && !native) {
        window.addEventListener('scroll', requestRender, { passive: true })
        render()
      }
    }

    // Tab 跳到画面外的卡片时，按同一比例移动页面。
    function reveal(event) {
      const card = event.target.closest('.chapter')
      if (!card || !event.target.matches(':focus-visible')) return
      const left = card.offsetLeft
      const right = left + card.offsetWidth - viewport.clientWidth
      // 浏览器可能认为只露出一角的链接已可见，补齐整张卡。
      if (!distance) {
        if (viewport.scrollLeft < right - 1 || viewport.scrollLeft > left + 1) {
          viewport.scrollTo({ left, behavior: 'instant' })
        }
        return
      }
      const current = offset()
      const target = Math.min(left, Math.max(right, current))
      if (Math.abs(current - target) > 1) {
        window.scrollBy({ top: target - current, behavior: 'instant' })
      }
    }

    // 工具栏收放只会改变动态视口，不重新计算行程。卡片实际变宽或变高由观察器处理。
    let width = window.innerWidth
    let height = window.innerHeight
    function resize() {
      if (width === window.innerWidth && Math.abs(height - window.innerHeight) < 120) return
      width = window.innerWidth
      height = window.innerHeight
      measure()
    }

    const observer = new ResizeObserver(measure)
    observer.observe(content)
    observer.observe(track)
    eligible.addEventListener('change', measure)
    window.addEventListener('resize', resize)
    track.addEventListener('focusin', reveal)
    measure()
    dispose = () => {
      observer.disconnect()
      eligible.removeEventListener('change', measure)
      window.removeEventListener('resize', resize)
      track.removeEventListener('focusin', reveal)
      reset()
    }
  })
  onUnmounted(() => dispose?.())
}
