<script setup>
import { ref, watch } from 'vue'
import { useI18n } from '../i18n/index.js'

const props = defineProps({
  open: { type: Boolean, default: true },
  title: { type: String, required: true },
  intro: { type: String, required: true },
  steps: { type: Array, required: true },
  link: { type: String, required: true },
  closeLabel: { type: String, required: true },
  status: { type: String, default: '' },
  timedOut: Boolean
})
const emit = defineEmits(['close', 'retry'])
const { t } = useI18n()
const collapsed = ref(false)
watch(() => props.open, open => {
  if (!open) collapsed.value = false
})
</script>

<template>
  <div class="demo-split" :class="{ 'demo-wide': collapsed }">
    <div class="demo-tools">
      <div v-if="open" class="demo-state" :class="{
        'is-busy': status && !timedOut, 'is-ready': !status
      }">
        <span role="status">{{ status || t('home.preview.ready') }}</span>
        <button v-if="timedOut" type="button" @click="emit('retry')">{{ t('appShell.retry') }}</button>
      </div>
      <slot name="tools" />
      <button type="button" class="demo-toggle" :aria-expanded="!collapsed"
        :aria-label="t(collapsed ? 'home.preview.show' : 'home.preview.hide')"
        :title="t(collapsed ? 'home.preview.show' : 'home.preview.hide')" @click="collapsed = !collapsed">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3" />
          <path d="M15 4v16" />
          <path :d="collapsed ? 'm10 9-3 3 3 3' : 'm7 9 3 3-3 3'" />
        </svg>
      </button>
      <button type="button" class="demo-close" autofocus :aria-label="closeLabel" @click="emit('close')">
        <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor"
          stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
          <path d="M3.5 3.5l9 9m0-9-9 9" />
        </svg>
      </button>
    </div>
    <!-- 收起说明只改变网格布局，保留同一个应用窗口和操作进度。 -->
    <div class="demo-canvas">
      <div class="demo-window"><slot /></div>
      <slot name="switcher" />
    </div>
    <section v-if="open" v-show="!collapsed" :key="title"
      class="demo-notes" :aria-label="title" tabindex="0">
      <h2>{{ title }}</h2>
      <p>{{ intro }}</p>
      <ol>
        <li v-for="step in steps" :key="step.title">
          <h3>{{ step.title }}</h3>
          <p>{{ step.body }}</p>
        </li>
      </ol>
      <div class="scene-footer">
        <a class="key key--text" :href="link">
          <span class="key__label">{{ t('home.preview.guide') }}</span>
          <span class="key__arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  </div>
</template>

<style>
html:has(dialog.demo-dialog[open]) { overflow: hidden; }
dialog.demo-dialog {
  width: min(96vw, 1780px);
  height: min(94dvh, clamp(600px, 50vw, 940px));
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  border: 0;
  border-radius: var(--lp-radius-panel);
  color: var(--ink);
  background: var(--vp-c-bg);
  box-shadow: 0 24px 96px #0004;
  overflow: hidden;
}
dialog.demo-dialog::backdrop { background: #101318a8; backdrop-filter: blur(6px); }
dialog.demo-dialog:has(.demo-wide) { height: min(94dvh, 1160px); }
@media (max-width: 900px), (max-height: 500px) {
  dialog.demo-dialog, dialog.demo-dialog:has(.demo-wide) { width: 100vw; height: 100dvh; border-radius: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  dialog.demo-dialog[open] { animation: demo-open .2s ease-out; }
  @keyframes demo-open {
    from { opacity: 0; transform: translateY(6px) scale(.985); }
  }
}
</style>

<style scoped>
.demo-split {
  --pad: clamp(24px, 2.5vw, 44px);
  display: grid;
  height: 100%;
  grid-template-columns: minmax(0, 1fr) clamp(320px, 30%, 460px);
  grid-template-rows: auto minmax(0, 1fr);
  grid-template-areas: 'canvas tools' 'canvas notes';
}
.demo-tools {
  grid-area: tools;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  padding: 12px 12px 12px var(--pad);
}
.demo-tools > :deep(button) {
  flex: none;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: var(--muted);
}
.demo-tools :deep(button:enabled:hover) { color: var(--ink); background: var(--sn-hover); }
.demo-tools :deep(button:disabled) { opacity: .3; }
.demo-state {
  display: flex;
  align-items: center;
  margin-right: auto;
  gap: 8px;
  color: var(--lp-text-2);
  font-size: 13px;
  line-height: 1.5;
}
.demo-state button { text-decoration: underline; flex: none; color: var(--ink); }
.demo-state.is-ready::before, .demo-state.is-busy::before {
  content: '';
  flex: none;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #229469;
}
.demo-state.is-busy::before {
  width: 14px;
  height: 14px;
  border: 2px solid var(--lp-hair);
  border-top-color: currentColor;
  background: none;
}
.demo-canvas {
  grid-area: canvas;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: clamp(16px, 1.65vw, 32px);
  gap: 20px;
  background:
    radial-gradient(ellipse at 100% 14%, #edb695, transparent 66%),
    linear-gradient(150deg, #a9bedb, #f3e5de 62%, #f8efe6);
}
.dark .demo-canvas {
  background:
    radial-gradient(ellipse at 100% 14%, #865e58, transparent 65%),
    linear-gradient(150deg, #344970, #262737 64%, #332d35);
}
.demo-window {
  position: relative;
  min-height: 0;
  width: 100%;
  flex: 1;
  overflow: hidden;
  border-radius: var(--lp-radius-button);
  background: var(--vp-c-bg);
  box-shadow: 0 0 0 1px #10131814, 0 2px 5px #10131812, 0 16px 40px -12px #34211640;
}
.demo-notes {
  grid-area: notes;
  padding: clamp(12px, 4vh, 56px) var(--pad) 24px;
  overflow: auto;
  overscroll-behavior: contain;
  outline-offset: -3px;
}
.demo-notes h2 {
  font-size: clamp(26px, 2.1vw, 36px);
  line-height: 1.3;
  letter-spacing: -.03em;
  font-weight: 660;
}
.demo-notes p {
  margin: 12px 0 0;
  color: var(--muted);
  font-size: 16px;
  line-height: 1.7;
  text-wrap: pretty;
}
.demo-notes ol {
  display: grid;
  gap: clamp(16px, 3vh, 32px);
  margin: clamp(24px, 5vh, 48px) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.demo-notes li { position: relative; padding-inline-start: 36px; counter-increment: step; }
.demo-notes li::before {
  content: counter(step);
  position: absolute;
  left: 0;
  top: 0;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  color: var(--muted);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  font-weight: 600;
}
.demo-notes h3 { font-size: 16px; line-height: 24px; font-weight: 620; }
.demo-notes li p { margin-top: 4px; font-size: 15px; }
.scene-footer { margin-top: 32px; border-top: 1px solid var(--lp-hair); padding-top: 12px; }
@media (min-width: 901px) and (max-width: 1279px), (max-height: 720px) {
  .demo-notes { padding-block: 12px; }
  .demo-notes ol { margin-top: 24px; gap: 16px; }
  .scene-footer { margin-top: 20px; }
}
.demo-wide {
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas: 'tools' 'canvas';
}
.demo-wide .demo-tools { padding: 4px 8px 4px 16px; }
.demo-wide .demo-canvas { padding: 0; gap: 0; }
.demo-wide .demo-window { border-radius: 0; box-shadow: none; }
@media (max-width: 900px) {
  .demo-split {
    --pad: 16px;
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: 'tools' 'canvas' 'notes';
    grid-template-rows: auto minmax(0, 1fr) auto;
  }
  .demo-tools { padding: 4px 8px 4px var(--pad); }
  .demo-toggle svg { transform: rotate(90deg); }
  .demo-canvas { gap: 0; padding: 0; }
  .demo-window { border-radius: 0; box-shadow: none; }
  .demo-notes {
    max-height: 28dvh;
    padding: 16px var(--pad) max(16px, env(safe-area-inset-bottom));
    border-top: 1px solid var(--lp-hair);
  }
  .demo-notes h2 { font-size: 21px; }
  .demo-notes p, .demo-notes li p { margin-top: 4px; font-size: 14px; }
  .demo-notes ol { margin-top: 16px; }
  .scene-footer { margin-top: 16px; }
}
@media (max-width: 340px) {
  .demo-tools { gap: 0; padding-inline: 8px; }
  .demo-state { font-size: 12px; gap: 4px; }
}
@media (prefers-reduced-motion: no-preference) {
  .demo-state.is-busy::before { animation: demo-spin .8s linear infinite; }
  @keyframes demo-spin { to { transform: rotate(1turn); } }
}
</style>
