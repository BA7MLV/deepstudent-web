<script setup>
/**
 * 下载页的按钮：一颗「上光按下」的实体键。
 *
 * 推荐位、平台行、「发送到电脑」三处原先各自写 `dl-btn` + 内联图标，
 * 抽到这里是为了让几种键共用同一套材质 —— 换一个值，几颗一起变。
 *
 * 材质本身（五层、各变体数值、深浅两套、悬停与按下）在 theme/styles/key.css：
 * 首页那颗「下载 macOS 版」也要吃同一份，那里还得再分两段，放进任一组件都会各长各的。
 * 这个文件只留「形」—— 整颗方键的摆法，以及图标、标签、尾箭这几个零件。
 *
 * 键只在**静态**时「不按」。选中、激活一律不算按下：这两个属性在这颗键上
 * 是给辅助技术看的（[aria-current] / aria-pressed），不该改变外观。
 */
import { computed } from 'vue'

const props = defineProps({
  /** 有 href 就渲染成 <a>，否则渲染成 <button> */
  href: { type: String, default: '' },
  /** 'primary'（最重的近黑槽面）| 'secondary'（抬起白键）| 'tertiary'（软灰键）| 'ghost'（无面，悬停才浮）| 'text'（只有下划线与箭头） */
  variant: {
    type: String,
    default: 'secondary',
    validator: (value) => ['primary', 'secondary', 'tertiary', 'ghost', 'text'].includes(value)
  },
  /** md：14px 字、40px 高；lg：16px 字、约 45.7px 高 */
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['md', 'lg'].includes(value)
  },
  /** 原生下载属性（只在 <a> 上有意义） */
  download: { type: String, default: undefined },
  /** 新窗口打开（只在 <a> 上有意义；站内链接本来就不走这里） */
  external: { type: Boolean, default: false }
})

const isLink = computed(() => Boolean(props.href))
</script>

<template>
  <component
    :is="isLink ? 'a' : 'button'"
    class="dlk"
    :class="[`dlk--${variant}`, `dlk--${size}`]"
    :type="isLink ? undefined : 'button'"
    :href="href || undefined"
    :target="isLink && external ? '_blank' : undefined"
    :rel="isLink && external ? 'noopener noreferrer' : undefined"
    :download="isLink ? download : undefined"
  >
    <span v-if="$slots.icon" class="dlk__icon" aria-hidden="true"><slot name="icon" /></span>
    <span class="dlk__label"><slot /></span>
    <span v-if="$slots.trail" class="dlk__trail" aria-hidden="true"><slot name="trail" /></span>
  </component>
</template>

<style scoped>
/*
 * 材质与状态都在 theme/styles/key.css（全局）：那里一套五层结构既服务这颗方键，
 * 也服务首页那颗分段胶囊。这里只补它俩共用的零件，以及本组件特有的收尾。
 */

.dlk__icon {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: var(--dlk-icon);
  height: var(--dlk-icon);
}

/* 图标墨占框的比例各不相同，各自按墨高收到同一视觉高度（见 DlIcon.vue） */
.dlk__icon :deep(svg) {
  width: 100%;
  height: 100%;
}

.dlk__label {
  display: inline-block;
}

.dlk__trail {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
}

/* 尾箭：悬停时往右挪一点，位移量也跟着 u 走 */
.dlk__trail :deep(svg) {
  width: calc(14 * var(--dlk-u));
  height: calc(14 * var(--dlk-u));
  transition: transform 120ms ease;
}

.dlk--text:hover .dlk__trail :deep(svg) {
  transform: translateX(calc(2 * var(--dlk-u)));
}

/*
 * 文档页里的那颗是链接 / 按钮，主题的 `.vp-doc a` 会给它加默认下划线；
 * key.css 里已经按 (0,2,1) 把颜色与字重按回去，这里只补「不是文字键就没有下划线」。
 */
.vp-doc a.dlk:not(.dlk--text),
.vp-doc button.dlk:not(.dlk--text) {
  text-decoration: none;
}

@media (prefers-reduced-motion: reduce) {
  .dlk__trail :deep(svg) {
    transition: none;
  }
}
</style>
