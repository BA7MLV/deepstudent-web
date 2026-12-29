<script setup>
/**
 * 标题 / 卡片名里插入词断点的那个 `<span>`。
 *
 * 为什么要有组件：中文标题要在**词与词之间**断行（`word-break: keep-all`），
 * 断点不能写进 i18n 文案 —— 那样文案里混进 `<wbr>`，复制、搜索、
 * 翻译都会带上它。这里在渲染时按词断点表（构建期由 BudouX 生成）切开，
 * 片段之间插 `<wbr>`，外面套一层只在 `:lang(zh)` 下打开 keep-all 的类。
 *
 * 什么时候不插、也不套类：
 *   · 文案里查不到断点（表里没有、或 BudouX 认为整句是一个词）；
 *   · 当前语言不是中文。
 * 这时**必须**原样输出 —— 没有断点的中文套上 keep-all 会变成一整块
 * 不可断的长词（见 custom.css 第 9 条那句警告）。
 *
 * 「数字 + 单位」「破折号 + 名字」的 U+00A0 也在这一步加：同样属于
 * 「不许在这里断」的排版信息，不该写进文案。
 */
import { computed } from 'vue'
import { useData } from 'vitepress'
import { splitWordBreaks } from '../utils/word-breaks.js'
import { joinUnits } from '../../typography.mjs'

const props = defineProps({
  /** 文案原文（i18n 取出来的那一串） */
  text: { type: String, required: true }
})

const { lang } = useData()

/**
 * 先按原文查表切分，再对每一片粘「数字 + 单位」。
 * 顺序不能反：表是以原文为键的，先换成 U+00A0 就查不到了。
 */
const parts = computed(() => {
  const pieces = splitWordBreaks(props.text, lang.value)
  if (!pieces.length) return []
  return pieces.map((piece) => joinUnits(piece))
})
</script>

<template>
  <span v-if="parts.length" class="text-word-breaks">
    <template v-for="(piece, index) in parts" :key="index">
      <wbr v-if="index" />{{ piece }}
    </template>
  </span>
  <template v-else>{{ text }}</template>
</template>
