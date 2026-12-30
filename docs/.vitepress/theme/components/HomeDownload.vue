<script setup>
import { useI18n } from '../i18n/index.js'
import { track } from '../lib/analytics.js'
import DownloadIcon from './DownloadIcon.vue'

const { t, locale } = useI18n()
</script>

<template>
  <a
    class="get-app key key--primary key--lg"
    :href="t('links.download')"
    @click="track('download_page', { from: 'hero', locale })"
  >
    <span class="key__icon"><DownloadIcon /></span>{{ t('home.hero.download') }}
  </a>
</template>
