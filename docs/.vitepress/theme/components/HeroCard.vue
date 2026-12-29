<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import AppShell from './AppShell.vue'

/**
 * 首屏：一栏「标题 → 导语 → 按钮 → 演示窗」，直接铺在页面上。
 *
 * 没有面板、没有圆角：之前那一版是一整块圆角白卡（照参考稿），但卡片的上沿裁在
 * 固定顶栏底下，翻页时会在顶栏下面露出一条断开的横线，看着像盖了一层遮罩 —— 所以去掉了。
 * 现在只剩一层极淡的网点纸纹（见 <style> 的 .hc--grained），深浅两套各自用正文色反号。
 *
 * 标题上面原来还有一颗「观看演示」胶囊，点击滚到演示窗；它只是导航，而演示窗就在同一屏里，
 * 去掉之后首屏直接从标题开始。
 */
const demoEl = ref(null)

/*
 * 纸纹：CSS 画不出来，用一张 48×48 的离屏画布铺成可平铺的背景图 ——
 * 每格一枚 1px 的点，透明度在 5%–12% 之间跳，看起来像随机网点而不是网格。
 * 深色下反号（改用白点），淡到只在大面积留白里看得出来。
 *
 * 两件事都没交给各写两套：
 * - 只画一张「黑点」图（浏览器缓存键稳定，深浅各一次请求）；
 *   深色主题由 CSS 的 filter: invert(1) 反过来用；
 * - 点阵由固定的位模式生成（不是 Math.random），同一次构建里始终是同一张纸。
 *
 * 只在挂载后算一次：SSR 里没有 canvas，首帧就是纯色页面，图案随后到。
 */
const grain = ref('')

const buildGrain = () => {
  const size = 48
  const cell = 12
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  let seed = 0x9e3779b9
  const rand = () => {
    seed ^= seed << 13
    seed ^= seed >>> 17
    seed ^= seed << 5
    return ((seed >>> 0) % 1000) / 1000
  }
  ctx.fillStyle = '#000'
  for (let y = cell / 2; y < size; y += cell) {
    for (let x = cell / 2; x < size; x += cell) {
      ctx.globalAlpha = 0.05 + rand() * 0.07
      ctx.fillRect(x, y, 1, 1)
    }
  }
  grain.value = canvas.toDataURL()
}

onMounted(buildGrain)
onUnmounted(() => {
  grain.value = ''
})
</script>

<template>
  <div class="hc" :class="{ 'hc--grained': grain }" :style="{ '--hc-grain': grain ? `url(${grain})` : 'none' }">
    <slot name="top" />

    <div class="hc__inner">
      <slot name="title" />
      <slot name="lede" />
      <slot name="actions" />

      <!-- id="demo"：顶栏与旧深链都按这个锚点找演示窗 -->
      <div id="demo" ref="demoEl" class="hc__demo">
        <AppShell />
      </div>
    </div>
  </div>
</template>

<style scoped>
/*
 * 首屏直接铺在页面上：没有圆角、没有描边、没有投影，也没有自己的底色 ——
 * 那一版圆角面板会在顶栏底下留出一条断开的横线，看着像一块盖上去的遮罩。
 * 现在只有一层极淡的网点纸纹（.hc--grained::before），纸纹中止于页面底色，不构成边界。
 */
.hc {
  position: relative;
  isolation: isolate;
  width: 100%;
}

/*
 * 纸纹单独一层（不是 .hc 自己的 background-image）：
 * 深色下要用 filter: invert(1) 把黑点翻成白点，而 filter 打在 .hc 上会连内容一起翻。
 * z-index: -1 落在 .hc 的 isolation 里，正好压在页面之上、内容之下。
 */
.hc--grained::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: var(--hc-grain);
  background-size: 48px 48px;
  pointer-events: none;
}

.dark .hc--grained::before {
  filter: invert(1);
  opacity: 0.85;
}

.hc__inner {
  position: relative;
  max-width: 1120px;
  margin: 0 auto;
  padding: clamp(3rem, 8vw, 6.5rem) clamp(1.25rem, 4vw, 3rem)
    clamp(2rem, 4vw, 3.5rem);
  text-align: center;
}

.hc__demo {
  width: min(100%, 980px);
  margin: clamp(2rem, 4vw, 3rem) auto 0;
}

/* 手机上故意露宽一点的两侧：演示仍可交互，但手指容易在壳外起手滚动落地页 */
@media (max-width: 639px) {
  .hc__demo {
    width: min(100%, 320px);
  }
}
</style>
