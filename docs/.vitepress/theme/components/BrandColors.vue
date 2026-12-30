<script setup>
import { onUnmounted, ref } from 'vue'
import { useI18n } from '../i18n/index.js'
import tokens from '../../data/brand.json'

const { t } = useI18n()
const copied = ref('')
const error = ref('')
let timer

async function copy(hex) {
  clearTimeout(timer)
  copied.value = error.value = ''
  try {
    await navigator.clipboard.writeText(hex)
    copied.value = hex
    timer = setTimeout(() => { copied.value = '' }, 1800)
  } catch {
    error.value = t('brand.failed', { hex })
  }
}
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <div class="palette">
    <span v-for="mode in ['light', 'dark']" :key="mode" :class="mode">{{ t(`brand.${mode}`) }}</span>
    <div v-for="role in Object.keys(tokens.light)" :key="role" class="role">
      <div>
        <strong>{{ t(`brand.colors.${role}`) }}</strong>
        <code>--ds-{{ role }}</code>
      </div>
      <button v-for="mode in ['light', 'dark']" :key="mode" type="button"
        :aria-label="t('brand.copy', { theme: t(`brand.${mode}`), role: t(`brand.colors.${role}`), hex: tokens[mode][role] })"
        :style="{ backgroundColor: tokens[mode][role], color: tokens[mode][role === 'paper' ? 'ink' : 'paper'] }"
        @click="copy(tokens[mode][role])">
        {{ copied === tokens[mode][role] ? t('copyLine.copied') : tokens[mode][role] }}
      </button>
    </div>
  </div>
  <div role="status" :class="{ 'sr-only': !error }">
    {{ error || (copied && `${t('copyLine.copied')} ${copied}`) }}
  </div>
</template>

<style scoped>
.palette {
  display: grid;
  grid-template-rows: auto repeat(2, minmax(68px, auto));
  grid-template-columns: auto repeat(5, minmax(0, 1fr));
  grid-auto-flow: column;
  gap: 8px;
}
.palette::before { content: ''; grid-area: 1 / 1; }
.palette > span { align-self: center; padding-right: 8px; font-size: 14px; }
.light { grid-area: 2 / 1; }
.dark { grid-area: 3 / 1; }
.role { display: contents; }
.role > div { align-self: end; margin-bottom: 4px; }
strong { font-weight: 600; }
code { display: block; font-size: 12px; color: var(--ds-muted); }
button {
  border-radius: var(--ds-radius-button);
  box-shadow: inset 0 0 0 1px rgb(128 128 128 / 24%);
  font: 13px var(--ds-font-mono);
}
button:hover { text-decoration: underline; text-underline-offset: 4px; }
.palette button:focus-visible { outline-color: var(--ds-ink); }
[role=status] { grid-column: 1 / -1; }
@media (max-width: 820px) {
  .palette {
    grid-auto-flow: row;
    grid-template-columns: 1.25fr 1fr 1fr;
    grid-template-rows: auto;
    grid-auto-rows: minmax(52px, auto);
  }
  .palette > span { text-align: center; padding: 0; }
  .light { grid-area: 1 / 2; }
  .dark { grid-area: 1 / 3; }
  .role > div { align-self: center; margin: 0; font-size: 14px; }
}
@media (max-width: 360px) {
  .palette { gap: 6px; }
  button, code { font-size: 12px; }
}
</style>
