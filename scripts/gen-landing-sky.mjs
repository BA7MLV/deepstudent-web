// 离线绘制首屏星系，浏览器端只需加载一张 WebP。
// node scripts/gen-landing-sky.mjs（使用本机 Chrome）
import { readFile, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-core'

/* global document, Image */
async function paint({ width: w, height: h, center, scale, logo }) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(w, h)
  const pixels = image.data

  let seed = 801
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const grid = Array.from({ length: 65536 }, () => random() - .5)
  const sample = (x, y) => grid[(x & 255) + (y & 255) * 256]
  const clamp = t => Math.min(1, Math.max(0, t))
  const smooth = t => t * t * (3 - 2 * t)
  const lerp = (a, b, t) => a + (b - a) * t
  const bell = t => Math.exp(-t * t)
  function clouds(x, y) {
    let value = 0
    for (let weight = 1; weight > .045; weight *= .59) {
      const i = Math.floor(x)
      const j = Math.floor(y)
      const tx = smooth(x - i)
      const top = lerp(sample(i, j), sample(i + 1, j), tx)
      const bottom = lerp(sample(i, j + 1), sample(i + 1, j + 1), tx)
      value += weight * lerp(top, bottom, smooth(y - j))
      // 每层采样轴旋转，避免露出方格。
      ;[x, y] = [1.6 * x - 1.2 * y, 1.2 * x + 1.6 * y]
    }
    return value
  }

  // 纹理沿两条对角线采样。规则的 8 像素周期让网点在缩放后仍然分明。
  const tile = 8
  const screen = Array.from({ length: tile }, (_, i) => Math.cos(2 * Math.PI * i / tile))
  const tilt = -.36
  const cos = Math.cos(tilt)
  const sin = Math.sin(tilt)
  const origin = center * w
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const dx = (i - origin) / scale
      const dy = (j - h * .5) / scale
      const x = dx * cos + dy * sin
      const y = (dy * cos - dx * sin) / .42
      const r = Math.hypot(x, y)
      const mist = clouds(3 * x, 2 * y)
      const gas = clouds(11 * x + mist, 8 * y - mist)
      const dust = clouds(36 * x + gas, 25 * y + mist)
      const knots = clouds(92 * x + dust, 70 * y + gas)
      // 两条主旋臂，叠加断续的分支。尘埃在旋臂内沿遮住部分星光。
      const phase = Math.atan2(y, x) + 3.7 * Math.log(r + .12)
      const angle = phase + .35 * mist + .16 * gas + .08 * dust
      const branch = bell(Math.sin(phase - .9 + gas * .35) * 4)
      const arms = bell(Math.sin(angle) * 2.95) + .46 * branch
      const lanes = bell(Math.sin(angle + .47 + dust * .14) * 5)
      const haze = bell(r / 1.08)
      const ring = bell((r - .66) / .37)
      const stars = Math.exp(1.2 * gas + 1.35 * dust + 1.06 * knots)
      const blue = ring * (.16 + arms) * (.3 + .67 * stars)
      const pink = blue * Math.max(0, 2 * knots - .46) * Math.max(0, 2 * gas + .4)
      const shadow = 1 - .76 * lanes * bell((r - .56) / .33) * clamp(.74 + gas - dust)
      const bulb = Math.hypot(x, y * .67)
      const core = 1.68 * Math.exp(-bulb * 5.5) + 1.2 * bell(bulb * 19)
      const halo = bell(bulb / .92) * (.43 + mist * .46)
      const gold = (core + (.36 * arms + .051) * haze * stars) * shadow
      const light = blue * shadow

      // 调幅网点。旋臂外的墨量随星尘淡出，靠透明度露出深浅两种纸色。
      // 核心保留连续亮度，只轻微改变颗粒明暗。
      const edge = .84 * r - .15 * mist - .065 * gas - .028 * dust
      const ink = smooth(clamp((1.49 - edge) / 1.01))
      const dot = .5 + .25 * (screen[(i + j) % tile] + screen[Math.abs(i - j) % tile])
      const alpha = clamp(ink + (ink - dot) * 1.18)
      const grain = (dot - .5) * 27 * Math.min(1, .2 + gold + 1.6 * light + 2 * halo)
      const rim = 1 - ink
      const idx = (j * w + i) * 4
      pixels[idx] = 7 + 46 * halo + 248 * gold + 51 * light + 143 * pink + grain + 92 * rim
      pixels[idx + 1] = 14 + 64 * halo + 161 * gold + 122 * light + 15 * pink + grain + 94 * rim
      pixels[idx + 2] = 46 + 137 * halo + 69 * gold + 202 * light + 35 * pink + grain + 137 * rim
      // 网点分四档透明度以压缩 WebP 的无损 alpha 通道。
      pixels[idx + 3] = Math.round(alpha * 3) * 85
    }
  }

  // 星点的光晕与十字星芒，在同一张图上按亮度叠加。
  function star(cx, cy, radius, power, tint, rays = 0) {
    const extent = Math.ceil(Math.max(radius * 5, rays * 1.5))
    for (let j = Math.max(0, Math.floor(cy - extent)); j < Math.min(h, cy + extent); j++) {
      for (let i = Math.max(0, Math.floor(cx - extent)); i < Math.min(w, cx + extent); i++) {
        const x = i - cx
        const y = j - cy
        const d = Math.hypot(x, y) / radius
        let glow = bell(d) + .09 * bell(d / 3)
        if (rays) {
          glow += .54 * (bell(x / .52) * bell(y / rays * 2) + bell(y / .52) * bell(x / rays * 2))
          glow += .085 * bell(d / 7)
        }
        const idx = (j * w + i) * 4
        // 少数亮星越过网点边界，在浅色纸上也能看见。
        if (!pixels[idx + 3]) {
          if (glow * power <= .12) continue
          pixels.set([tint[0] * .73, tint[1] * .73, tint[2] * .83, glow * power * 206], idx)
        } else {
          for (let c = 0; c < 3; c++) pixels[idx + c] += glow * power * tint[c]
        }
      }
    }
  }
  const colors = [[150, 200, 255], [242, 246, 255], [255, 199, 139]]
  for (let i = 0; i < w * h / 140; i++) {
    const bright = random() ** 6
    star(random() * w, random() * h, .45 + .85 * bright, .24 + .89 * bright,
      colors[Math.floor(random() * colors.length)])
  }
  for (const [x, y, size, tint] of [
    [-.59, -.126, 1.2, 0], [.61, .092, 1.5, 2], [-.38, .307, 1, 2],
    [.25, -.405, 1, 1], [.99, -.02, .87, 0], [-.14, -.32, .66, 1]
  ]) {
    const radius = size * scale / 230
    star(origin + x * scale, h / 2 + y * scale, radius, 2.1, colors[tint], 13 * radius)
  }

  // 以官网标志为采样蒙版，在两条旋臂之间留下一小团星群。
  const mark = new Image()
  mark.src = logo
  await mark.decode()
  ctx.drawImage(mark, 0, 0)
  const { width, height } = mark
  const mask = ctx.getImageData(0, 0, width, height).data
  // 星群单独设种子，换画幅时保留同一组亮星。
  seed = 2111
  const cx = origin + .56 * scale
  const cy = h / 2 - .188 * scale
  const size = .164 * scale
  for (let n = 0; n < 1100; n++) {
    const u = random()
    const v = random()
    if (mask[(Math.floor(v * height) * width + Math.floor(u * width)) * 4 + 3] < 128) continue
    const radius = (.006 + .008 * random()) * size
    star(cx + (u - .5) * size, cy + (v - .5) * size, radius, .34 + .59 * random() ** 3, colors[0])
  }
  // logo-black.svg 中瞳孔的中心在 (102.3, 31.4)，画布为 126 × 126。
  star(cx + .312 * size, cy - .25 * size, size * .023, 1.85, colors[2], size * .22)

  ctx.putImageData(image, 0, 0)
  return canvas.toDataURL('image/webp', .69).split(',')[1]
}

const publicDir = new URL('../docs/public/', import.meta.url)
const svg = await readFile(new URL('logo-black.svg', publicDir))
const logo = 'data:image/svg+xml;base64,' + svg.toString('base64')
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  for (const shot of [
    { width: 512, height: 320, center: .5, scale: 182 },
    { width: 960, height: 600, center: .55, scale: 325 },
    { width: 1360, height: 544, center: .53, scale: 387 }
  ]) {
    const data = Buffer.from(await page.evaluate(paint, { ...shot, logo }), 'base64')
    await writeFile(new URL(`img/galaxy-${shot.width}.webp`, publicDir), data)
    console.log(shot.width, data.length)
  }
} finally { await browser.close() }
