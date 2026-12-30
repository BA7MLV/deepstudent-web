---
layout: page
sidebar: false
title: ブランド素材
description: DeepStudent のロゴ、配色、CSS 変数のダウンロードと、ウェブサイトやプラグイン、スライドでの使用例。
---

<script setup>
import BrandLogos from '../.vitepress/theme/components/BrandLogos.vue'
import BrandColors from '../.vitepress/theme/components/BrandColors.vue'
import BrandExample from '../.vitepress/theme/components/BrandExample.vue'
</script>

<main class="brand-kit">

<BrandLogos>

# ブランド素材

</BrandLogos>

<details id="logos" class="brand-rules">
<summary>ロゴの使い方</summary>

表記は **DeepStudent**。明るい背景には黒、暗い背景には白を使います。色と縦横比を保ち、四辺にシンボルの高さの ¼ 以上の余白を設けます。非公式の作品は作者を明記し、公式と誤解される表現を避けてください。

</details>

<section class="brand-section">

## 配色 {#colors}

色を選んで HEX 値をコピー

<BrandColors />

</section>

<section class="brand-section">

## 書体と余白 {#type}

システム標準のゴシック体 · コードは等幅

<div class="brand-type">
<div><strong>見出し</strong><code>32 px / 700</code></div>
<div><span>本文</span><code>16 px / 400 · 1.65</code></div>
</div>

基本単位 4 px · 要素間 8 px · 角丸はボタン 12 px、パネル 16 px

</section>

<section class="brand-section">

## 開発者向け {#developers}

<div class="brand-files">

[deepstudent.css](/brand/deepstudent.css){download} [tokens.json](/brand/tokens.json){download}

</div>

<div id="prompt" class="vp-doc brand-prompt">

AI コーディングアシスタントに貼り付ける

```text
既存のテーマに DeepStudent を組み込んでください。https://deepstudent.cn/brand/deepstudent-brand.zip から必要な素材を保存し、Web では deepstudent.css の --ds-* と .dark、他の環境では tokens.json を使います。対象が未指定なら独立したノートの例だけを作成し、両テーマと狭い画面で確認して変更点を報告してください。
```

</div>

<details id="manual">
<summary>手動設定と使用例</summary>

CSS を読み込み、`<html>` の `dark` クラスを切り替えます。JSON の区分は `base`、`light`、`dark` です。

<BrandExample><strong>復習ノート</strong><br />一つの概念を自分の言葉で説明する。</BrandExample>

<div class="vp-doc">

<<< @/.vitepress/theme/components/brand-example.css {text}

</div>

</details>

</section>

</main>
