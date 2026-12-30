<script setup>
import { ref } from 'vue'
import { useI18n } from '../i18n/index.js'
import tokens from '../../data/brand.json'
import './brand.css'

const { t } = useI18n()
const colors = ref({ lockup: 'black', mark: 'white' })
const canvasStyle = color => {
  const palette = color === 'black' ? tokens.light : tokens.dark
  return { background: palette.paper, color: palette.ink }
}
const assetPath = (asset, format) => `/brand/deepstudent-${asset}-${colors.value[asset]}.${format}`
const label = (asset, color) => t('brand.variant', {
  asset: t(`brand.${asset}`), color: t(`brand.${color}`)
})
</script>

<template>
  <header>
    <slot />
    <a class="key key--primary key--lg brand-download" href="/brand/deepstudent-brand.zip" download>
      {{ t('brand.archive') }} <span>ZIP ↓</span>
    </a>
  </header>
  <div class="brand-logos">
    <figure v-for="asset in ['lockup', 'mark']" :key="asset">
      <div class="canvas" :class="asset" :style="canvasStyle(colors[asset])">
        <img :src="asset === 'mark' ? `/logo-${colors.mark}.svg` : assetPath(asset, 'svg')" :alt="`DeepStudent · ${label(asset, colors[asset])}`" />
        <div class="variants" role="group" :aria-label="t(`brand.${asset}`)">
          <button v-for="color in ['black', 'white']" :key="color" type="button"
            :aria-pressed="colors[asset] === color" :aria-label="label(asset, color)"
            :title="label(asset, color)" @click="colors[asset] = color">
            <span :style="{ backgroundColor: color === 'black' ? tokens.light.mark : tokens.dark.mark }" />
          </button>
        </div>
      </div>
      <figcaption>
        <div>
          <strong>{{ t(`brand.${asset}`) }}</strong>
          <code>≥ {{ asset === 'mark' ? 24 : 128 }} px</code>
        </div>
        <a v-for="format in ['svg', 'png']" :key="format" :href="assetPath(asset, format)" download
          :aria-label="`${label(asset, colors[asset])} ${format.toUpperCase()}`">
          {{ format.toUpperCase() }} <span aria-hidden="true">↓</span>
        </a>
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.brand-download { align-self: center; }
.brand-download span { font-size: 13px; opacity: .85; }
.brand-logos {
  display: grid;
  grid-template-columns: 1.65fr 1fr;
  gap: clamp(12px, 2vw, 24px);
  margin-top: 28px;
}
.canvas {
  position: relative;
  display: grid;
  place-items: center;
  height: clamp(220px, 22vw, 290px);
  border-radius: var(--ds-radius-panel);
  box-shadow: inset 0 0 0 1px rgb(128 128 128 / 20%);
}
.lockup img { width: 72%; }
.mark img { width: min(38%, 132px); }
.variants { position: absolute; right: 12px; bottom: 10px; display: flex; }
.variants button { display: grid; place-items: center; width: 44px; height: 44px; }
.variants span {
  width: 18px;
  height: 18px;
  border: 1px solid #888;
  border-radius: 50%;
}
.variants button[aria-pressed=true] span { outline: 1.5px solid; outline-offset: 3px; }
.variants button:hover span { outline: 1px solid; outline-offset: 3px; }
figcaption, figcaption div { display: flex; align-items: center; flex-wrap: wrap; gap: 0 12px; }
figcaption { padding-top: 6px; }
figcaption div { margin-right: auto; }
figcaption code { font-size: 13px; color: var(--ds-muted); white-space: nowrap; }
figcaption a { font: 500 14px/44px var(--ds-font-mono); white-space: nowrap; }
@media (max-width: 860px) {
  figcaption div { flex-direction: column; align-items: start; }
}
@media (max-width: 720px) {
  .brand-logos { grid-template-columns: 1fr; gap: 16px; }
  .canvas { height: clamp(168px, 44vw, 244px); }
  .mark img { width: clamp(72px, 22vw, 110px); }
  .lockup img { width: 82%; }
  .variants { right: 4px; bottom: 2px; }
  figcaption { font-size: 15px; }
}
</style>
