<script setup>
import { useI18n } from '../i18n/index.js'
import tokens from '../../data/brand.json'

const { t } = useI18n()
const previews = ['light', 'dark'].map(mode => ({
  mode,
  style: Object.fromEntries(Object.entries(tokens[mode]).map(([key, value]) => [`--ds-${key}`, value]))
}))
</script>

<template>
  <div class="brand-previews">
    <figure v-for="{ mode, style } in previews" :key="mode" :style="style">
      <figcaption>{{ t(`brand.${mode}`) }} · <code>.study-note</code></figcaption>
      <div class="study-note"><slot /></div>
    </figure>
  </div>
</template>

<style scoped src="./brand-example.css"></style>
<style scoped>
.brand-previews {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 16px;
  margin-top: 24px;
}
figcaption { margin-bottom: 8px; font-size: 14px; }
.study-note { box-shadow: inset 0 0 0 1px rgb(128 128 128 / 20%); }
</style>
