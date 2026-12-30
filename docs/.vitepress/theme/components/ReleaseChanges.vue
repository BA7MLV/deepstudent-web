<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from '../i18n/index.js'

const props = defineProps({
  changes: { type: Array, required: true },
  expanded: Boolean
})
const emit = defineEmits(['toggle'])
const { t } = useI18n()
const list = ref(null)
const height = ref(0)
const preview = ref(304)
const foldable = computed(() =>
  height.value > preview.value + 81 &&
  !props.changes.some(line => /警告|重要提示|重大变更|升级前|费用|限额|\b(warning|breaking changes?|fees?|limits?)\b/i.test(line))
)
let observer

onMounted(() => {
  if (!list.value) return
  const measure = () => {
    height.value = list.value.offsetHeight
    preview.value = window.innerWidth <= 700 ? 216 : 304
  }
  measure()
  observer = new ResizeObserver(measure)
  observer.observe(list.value)
})
onUnmounted(() => observer?.disconnect())

function toggle() {
  if (props.expanded && list.value.getBoundingClientRect().top < 0) {
    list.value.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  emit('toggle')
}
</script>

<template>
  <div v-if="changes.length" class="changes">
    <div
      class="clip"
      :class="{ folded: foldable && !expanded }"
      :style="{ height: foldable ? (expanded ? height : preview) + 'px' : 'auto' }"
    >
      <ul ref="list">
        <li v-for="(line, i) of changes" :key="i">{{ line }}</li>
      </ul>
    </div>
    <button v-if="foldable" type="button" :aria-expanded="expanded" @click="toggle">
      {{ t(expanded ? 'changelog.collapse' : 'changelog.expand') }}
    </button>
  </div>
  <p v-else>{{ t('changelog.noNotes') }}</p>
</template>

<style scoped>
.changes, p { margin: 18px 0; }
.clip {
  overflow: hidden;
  mask-image: linear-gradient(black calc(100% - 72px), transparent);
  mask-size: 100% calc(100% + 72px);
  mask-repeat: no-repeat;
}
.folded { mask-size: 100% 100%; }
ul {
  list-style: disc;
  padding-left: 1.2em;
  overflow-wrap: anywhere;
  scroll-margin-top: calc(var(--vp-nav-height) + 12px);
}
li { padding-left: 4px; }
li + li { margin-top: 8px; }
li::marker { color: var(--vp-c-text-3); }
button {
  width: 100%;
  min-height: 44px;
  color: var(--vp-c-brand-1);
  font-weight: 500;
  font-size: 14px;
}
button:hover { text-decoration: underline; }
@media (prefers-reduced-motion: no-preference) {
  .clip {
    transition: height 640ms cubic-bezier(.32, .72, 0, 1), mask-size 360ms ease;
  }
}
</style>
