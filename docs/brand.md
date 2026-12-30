---
layout: page
sidebar: false
title: 品牌资源
description: 下载 DeepStudent 标志、配色与 CSS 变量，查看网站、插件和演示文稿中的标志用法。
---

<script setup>
import BrandLogos from './.vitepress/theme/components/BrandLogos.vue'
import BrandColors from './.vitepress/theme/components/BrandColors.vue'
import BrandExample from './.vitepress/theme/components/BrandExample.vue'
</script>

<main class="brand-kit">

<BrandLogos>

# 品牌资源

</BrandLogos>

<details id="logos" class="brand-rules">
<summary>标志规范</summary>

**DeepStudent** · 浅底黑标，深底白标。保留原色与比例，四周留白 ≥ 图形高度的 ¼。第三方作品请署名，勿暗示官方背书。

</details>

<section class="brand-section">

## 配色 {#colors}

点击色块复制 HEX

<BrandColors />

</section>

<section class="brand-section">

## 排版与间距 {#type}

系统无衬线 · 代码等宽

<div class="brand-type">
<div><strong>标题</strong><code>32 px / 700</code></div>
<div><span>正文</span><code>16 px / 400 · 1.65</code></div>
</div>

间距基准 4 px · 控件间距 8 px · 按钮 / 面板圆角 12 / 16 px

</section>

<section class="brand-section">

## 开发者接入 {#developers}

<div class="brand-files">

[deepstudent.css](/brand/deepstudent.css){download} [tokens.json](/brand/tokens.json){download}

</div>

<div id="prompt" class="vp-doc brand-prompt">

复制给 AI 编程助手

```text
沿用项目主题接入 DeepStudent。网页用 deepstudent.css 的 --ds-* 和 .dark，其他平台用 tokens.json。未指定范围时只做独立笔记示例。验证明暗主题与窄屏，说明改动。资源包 https://deepstudent.cn/brand/deepstudent-brand.zip
```

</div>

<details id="manual">
<summary>手动接入与示例</summary>

在 `<html>` 切换 `dark` 类。JSON 含 `base`、`light`、`dark`。

<BrandExample><strong>复习笔记</strong><br />用自己的话解释一个概念。</BrandExample>

<div class="vp-doc">

<<< @/.vitepress/theme/components/brand-example.css {text}

</div>

</details>

</section>

</main>
