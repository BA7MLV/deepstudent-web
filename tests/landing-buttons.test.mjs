import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (name) =>
  readFileSync(new URL(`../docs/.vitepress/theme/components/${name}`, import.meta.url), 'utf8')

const key = read('key.css')
const journey = read('journey.css')
const homeDownload = read('HomeDownload.vue')
const homePage = read('HomePage.vue')

/** 取出某条规则的花括号内容（第一条匹配） */
const block = (selector) => {
  const at = key.indexOf(`${selector} {`)
  assert.notEqual(at, -1, `找不到规则：${selector}`)
  return key.slice(at, key.indexOf('}', at))
}

const insets = (source) => source.match(/inset /g)?.length ?? 0

test('首屏两枚按钮用同一套按键材质，不各写一份', () => {
  assert.match(homeDownload, /class="get-app key key--primary key--lg"/)
  assert.match(homePage, /class="lp-hero__more key key--text key--lg"/)
})

test('五档强弱齐全，填色的三档各有自己的材质数值', () => {
  for (const variant of ['primary', 'secondary', 'tertiary', 'ghost', 'text']) {
    assert.ok(key.includes(`.key--${variant} {`), `缺少变体：${variant}`)
  }
  // 只有填色的三档需要渐变面、描边与两层投影；ghost / text 靠规则里的 hover / active 另行给
  for (const variant of ['primary', 'secondary', 'tertiary']) {
    const rule = block(`.key--${variant}`)
    for (const token of ['--key-face-a', '--key-face-b', '--key-edge', '--key-hi', '--key-lo', '--key-drop-1', '--key-drop-2', '--key-press']) {
      assert.match(rule, new RegExp(`${token}:`), `${variant} 少了 ${token}`)
    }
  }
})

/*
 * 按下时 inset 层数与静止时相同（多余的位置用 inset 0 0 0 transparent 占着），
 * box-shadow 才能补间；层数一变，阴影会硬跳。
 */
test('静止与按下的 inset 层数一致，阴影才能补间', () => {
  const rest = insets(block('.key'))
  assert.equal(rest, 2, '静止态应是「顶部高光 + 底部暗线」两层 inset')
  const pressed = insets(block('.key:is(.key--primary, .key--secondary, .key--tertiary):active'))
  assert.equal(pressed, rest)
})

test('高度和描边按 u 缩放，间距和圆角遵循首页网格', () => {
  assert.match(key, /--key-u: 1px;/)
  assert.match(key, /\.key--lg \{\s*--key-u: calc\(16px \/ 14\);/)
  for (const prop of ['height', 'border:']) {
    const rule = block('.key')
    assert.match(rule, new RegExp(`${prop}\\s*[^;]*var\\(--key-u\\)`), `${prop} 没按 u 缩放`)
  }
  assert.match(block('.key'), /border-radius: var\(--lp-radius-button\);/)
  assert.match(block('.key'), /gap: 8px;/)
  assert.match(block('.key'), /padding: 0 16px;/)
  assert.match(block('.key--lg'), /padding-inline: 20px;/)
})

test('文字档没有面：渐变、描边与投影都收回', () => {
  const text = block('.key--text')
  assert.match(text, /background: none;/)
  assert.match(text, /box-shadow: none;/)
  assert.match(text, /border: 0;/)
  // 下划线只挂文字，箭头跟着文字挪
  assert.match(key, /\.key--text \.key__label \{[^}]*text-decoration: underline;/)
  assert.match(key, /\.key--text:hover \.key__arrow \{[^}]*translateX/)
})

/* 首屏的「快速上手」只要一行灰字：连悬停时也不许出下划线 */
test('首屏文字档收掉下划线', () => {
  assert.match(
    journey,
    /\.lp-hero__actions \.key--text \.key__label,\s*\.lp-hero__actions \.key--text:hover \.key__label \{\s*text-decoration: none;/
  )
})

test('按下时整体下沉 1u，悬停时抬起的那层变高', () => {
  assert.match(block('.key:is(.key--primary, .key--secondary, .key--tertiary):active'), /translateY\(calc\(1 \* var\(--key-u\)\)\)/)
  assert.match(block('.key:is(.key--primary, .key--secondary, .key--tertiary):hover'), /--key-lift:[^;]*8 \* var\(--key-u\)/)
})
