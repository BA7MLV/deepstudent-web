---
layout: page
sidebar: false
title: Brand assets
description: Download DeepStudent logos, colors and CSS variables for websites, plugins and presentations.
---

<script setup>
import BrandLogos from '../.vitepress/theme/components/BrandLogos.vue'
import BrandColors from '../.vitepress/theme/components/BrandColors.vue'
import BrandExample from '../.vitepress/theme/components/BrandExample.vue'
</script>

<main class="brand-kit">

<BrandLogos>

# Brand assets

</BrandLogos>

<details id="logos" class="brand-rules">
<summary>Logo guidelines</summary>

Write **DeepStudent** as shown. Use black on light backgrounds and white on dark. Keep original colors and proportions. Leave ¼ of the symbol height clear on all sides. Credit independent work without implying endorsement.

</details>

<section class="brand-section">

## Colors {#colors}

Select a swatch to copy its hex value

<BrandColors />

</section>

<section class="brand-section">

## Type and spacing {#type}

System sans serif · Monospace for code

<div class="brand-type">
<div><strong>Heading</strong><code>32 px / 700</code></div>
<div><span>Body</span><code>16 px / 400 · 1.65</code></div>
</div>

4 px grid · 8 px gap · 12 px button radius · 16 px panel radius

</section>

<section class="brand-section">

## For developers {#developers}

<div class="brand-files">

[deepstudent.css](/brand/deepstudent.css){download} [tokens.json](/brand/tokens.json){download}

</div>

<div id="prompt" class="vp-doc brand-prompt">

Copy into your AI coding assistant

```text
Integrate DeepStudent into the existing theme. Save needed assets from https://deepstudent.cn/brand/deepstudent-brand.zip locally. Use deepstudent.css (--ds-*, .dark) for web or tokens.json elsewhere. If no scope is given, build only a standalone note example. Test both themes and narrow screens. Summarize changes.
```

</div>

<details id="manual">
<summary>Manual setup and example</summary>

Load the CSS and toggle `dark` on `<html>`. JSON groups are `base`, `light` and `dark`.

<BrandExample><strong>Review note</strong><br />Explain one idea in your own words.</BrandExample>

<div class="vp-doc">

<<< @/.vitepress/theme/components/brand-example.css {text}

</div>

</details>

</section>

</main>
