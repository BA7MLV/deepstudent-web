<script setup>
/**
 * 下载页 FAQ：复用首页那套 `.lp-faq` 折叠（样式已在 custom.css 里），
 * 这里只提供条目与开合状态，保证两处的折叠手感完全一致。
 *
 * 条目只回答「下载这一步」会遇到的事，跟 /support 与 /A-Q 不重复：
 * 那边管使用问题，这里管拿不到、装不上。
 */
import { ref } from 'vue'
import { useI18n } from '../i18n/index.js'

const { t } = useI18n()
const items = [
  { q: t('releaseFaq.question'), a: t('releaseFaq.answer') },
  {
    q: '下载完 macOS 提示「已损坏」或「无法验证开发者」，打不开。',
    a: '请核对下载来源和芯片型号，从官网下载页或 GitHub Releases 重新下载对应版本。如果系统仍无法验证，请暂停安装，向支持团队提供系统版本、安装包名称和提示原文。'
  },
  {
    q: '该下 Apple Silicon 版还是 Intel 版？',
    a: '打开「关于本机」看「芯片」那一行：写着 Apple 芯片或 M1 / M2 / M3 这类型号就下 Apple Silicon，写着 Intel 就下 Intel 版。下错了装不上，但两个包都在这里，换一个重下就行。'
  },
  {
    q: 'Linux 该下 AppImage 还是 deb？',
    a: 'Debian、Ubuntu 及其衍生版推荐 deb，装好后会出现在应用菜单里、卸载也走包管理器。其它发行版、想免安装体验或需要应用内原地更新，就用 AppImage：一个文件，加上执行权限即可运行（缺少 FUSE 时安装 libfuse2 / libfuse2t64 或加上 --appimage-extract-and-run）。两种格式均为 x86_64；v0.20 起不再提供 rpm 包，旧版 0.11.x 的 rpm 仍可在 GitHub Releases 找到。'
  },
  {
    q: '下载很慢，或者中途断了。',
    a: t('releaseFaq.slow')
  },
  {
    q: 'Windows 提示「Windows 已保护你的电脑」。',
    a: '先检查安装包来源和文件名。若下载来源不明或系统无法验证，请先取消安装，重新从官网下载页或 GitHub Releases 获取。仍有疑问时可向支持团队反馈。'
  },
  {
    q: '安装包多大？需要旧版本怎么办？',
    a: '每个平台的版本与体积都写在上面各自的下载行里。需要历史版本的话：',
    link: {
      href: 'https://github.com/helixnow/deep-student/releases',
      text: 'GitHub Releases 发布记录'
    }
  }
]

/** -1 表示全部收起。同时只开一条，读起来不会变成一堵墙 */
const open = ref(-1)

const toggle = (index) => {
  open.value = open.value === index ? -1 : index
}
</script>

<template>
  <div class="lp-faq dl-faq">
    <div
      v-for="(item, index) in items"
      :key="item.q"
      class="lp-faq__item"
      :data-open="open === index"
    >
      <h3>
        <button
          class="lp-faq__btn"
          type="button"
          :aria-expanded="open === index"
          @click="toggle(index)"
        >
          <span>{{ item.q }}</span>
          <svg
            class="lp-faq__chev"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            aria-hidden="true"
          >
            <path d="M3.5 6l4.5 4.5L12.5 6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </h3>
      <div class="lp-faq__panel">
        <div class="lp-faq__inner">
          <p class="lp-faq__answer">
            {{ item.a }}<template v-if="item.link"> <a
              :href="item.link.href"
              target="_blank"
              rel="noreferrer"
            >{{ item.link.text }}</a></template>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
