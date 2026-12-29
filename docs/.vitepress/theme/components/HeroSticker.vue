<script setup>
import { computed } from 'vue'
import { useI18n } from '../i18n/index.js'
import { featureShot, shotSize } from '../utils/feature-shot.js'
import BrandMark from './BrandMark.vue'

/**
 * 首屏口号里贴着的两枚小图，与文字同一条基线、跟着字号缩放。
 *
 * 两种贴纸，尺寸都按 `em` 定 —— 标题字号是 `clamp(2.25rem, 6.4vw, 5rem)`，
 * 用 em 写尺寸和圆角，手机和桌面是同一个构图，不用各调一遍。
 *
 * · shot：一张**真实界面截图的取景框**（拿 art 名，深浅两套由 .dark 切换，
 *   与功能区那六扇窗同一份图片，不另存一份小图）。裁成 2.4:1 的圆角小卡，
 *   像一枚贴纸压在句子中间。
 * · brand：DeepStudent 的图形标，**裸标**（不套底、不套圆角贴片）——
 *   图形标本身就是一枚带圆角的 D，再包一层圆角矩形只是多一道重复的框，
 *   而且那圈框的大小是死的、D 的空隙又不对称，看起来像裁歪了。
 *   直接标出 currentColor 的字色，深浅两套都不用另存图片。
 *
 * 截图那枚仍然是一张圆角小卡：它是照片，需要一个边才立得住；
 * 品牌标是图形，不需要。
 */
const props = defineProps({
  /** 'shot' | 'brand' */
  kind: { type: String, required: true },
  /** 截图贴纸用哪张真实界面：features/<art>-light|dark.webp */
  art: { type: String, default: '' },
  /** 给读屏的说明；纯装饰时为空的（由标题本身的文字承担语义） */
  alt: { type: String, default: '' }
})

const { locale } = useI18n()
const size = computed(() => shotSize(props.art))
</script>

<template>
  <span v-if="kind === 'brand'" class="hs hs--brand" aria-hidden="true">
    <BrandMark class="hs__mark" />
  </span>

  <span v-else-if="art" class="hs hs--shot">
    <img
      v-for="dark in [false, true]"
      :key="`${locale}-${dark}`"
      :class="['hs__img', dark ? 'hs__img--dark' : 'hs__img--light']"
      :src="featureShot(art, dark, locale)"
      :srcset="`${featureShot(art, dark, locale)} 2x`"
      :alt="alt"
      :width="size.width"
      :height="size.height"
      loading="lazy"
      decoding="async"
    />
  </span>
</template>

<style scoped>
/*
 * 贴纸坐在基线上：`vertical-align` 用一个负值把它往下压，
 * 压到字的中宫附近，看起来像「贴在句子中间」，而不是一枚飘在行外的徽章。
 * 高度给 .82em：比汉字略矮一点，纸面才不会喧宾夺主。
 */
.hs {
  display: inline-block;
  vertical-align: -0.14em;
  height: 0.82em;
  margin: 0 0.14em;
  /* 纸面边缘的细亮线跟着字号缩：行高矮的地方也不至于糊成一条黑边 */
  box-shadow:
    0 0 0 max(1px, 0.012em) var(--hs-ring),
    0 0.02em 0.05em rgba(0, 0, 0, 0.06),
    0 0.12em 0.3em -0.12em rgba(0, 0, 0, 0.34);
}

/* 截图：裁成 2.4:1 的横向小卡，取景框居中对齐，裁掉的只是上下两侧的空白 */
.hs--shot {
  aspect-ratio: 2.4 / 1;
  overflow: hidden;
  border-radius: 0.18em;
  background: var(--hs-paper);
}

.hs__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 45%;
}

.hs__img--dark,
.dark .hs__img--light {
  display: none;
}

.dark .hs__img--dark {
  display: block;
}

/*
 * 品牌标：裸标。没有贴片底、没有圆角、没有投影 ——
 * 图形标自己就是一枚圆角方块，字色是什么它就是什么，和句子里的字同色同重。
 * 只把 .hs 的那圈投影撤掉：那是给截图用的纸边，标用不上。
 */
.hs--brand {
  width: 0.82em;
  /* 顶到字的上沿：0.82em 的方块居中在字号上，留出一点上伸部的余量 */
  vertical-align: -0.06em;
  box-shadow: none;
  color: var(--hs-brand-ink);
}

.hs__mark {
  display: block;
  width: 100%;
  height: 100%;
}

/* ── 亮色：白纸截图 / 正文色的标 ── */
.hs {
  --hs-ring: rgba(0, 0, 0, 0.09);
  --hs-paper: #fff;
  --hs-brand-ink: #1a1a1a;
}

/* ── 深色：深纸截图 / 反号后的正文色 ── */
.dark .hs {
  --hs-ring: rgba(255, 255, 255, 0.16);
  --hs-paper: #1d1d1f;
  --hs-brand-ink: #f5f5f7;
}
</style>
