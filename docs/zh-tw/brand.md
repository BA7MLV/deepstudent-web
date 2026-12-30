---
layout: page
sidebar: false
title: 品牌資源
description: 下載 DeepStudent 標誌、配色與 CSS 變數，瞭解如何在網站、外掛和簡報中使用標誌。
---

<script setup>
import BrandLogos from '../.vitepress/theme/components/BrandLogos.vue'
import BrandColors from '../.vitepress/theme/components/BrandColors.vue'
import BrandExample from '../.vitepress/theme/components/BrandExample.vue'
</script>

<main class="brand-kit">

<BrandLogos>

# 品牌資源

</BrandLogos>

<details id="logos" class="brand-rules">
<summary>標誌規範</summary>

**DeepStudent** · 淺底黑標，深底白標。保留原色與比例，四周留白 ≥ 圖形高度的 ¼。第三方作品請署名，勿暗示官方背書。

</details>

<section class="brand-section">

## 配色 {#colors}

點選色塊複製 HEX 色碼

<BrandColors />

</section>

<section class="brand-section">

## 排版與間距 {#type}

系統無襯線字體 · 程式碼等寬

<div class="brand-type">
<div><strong>標題</strong><code>32 px / 700</code></div>
<div><span>內文</span><code>16 px / 400 · 1.65</code></div>
</div>

間距基準 4 px · 控制項間距 8 px · 按鈕 / 面板圓角 12 / 16 px

</section>

<section class="brand-section">

## 開發者整合 {#developers}

<div class="brand-files">

[deepstudent.css](/brand/deepstudent.css){download} [tokens.json](/brand/tokens.json){download}

</div>

<div id="prompt" class="vp-doc brand-prompt">

複製給 AI 程式設計助手

```text
沿用專案主題整合 DeepStudent。網頁用 deepstudent.css 的 --ds-* 和 .dark，其他平台用 tokens.json。未指定範圍時只做獨立筆記範例。測試明暗主題與窄螢幕，說明變更。資源包 https://deepstudent.cn/brand/deepstudent-brand.zip
```

</div>

<details id="manual">
<summary>手動整合與範例</summary>

在 `<html>` 切換 `dark` 類別。JSON 含 `base`、`light`、`dark`。

<BrandExample><strong>複習筆記</strong><br />用自己的話解釋一個概念。</BrandExample>

<div class="vp-doc">

<<< @/.vitepress/theme/components/brand-example.css {text}

</div>

</details>

</section>

</main>
