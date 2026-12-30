/**
 * 首页真实界面截图（scripts/gen-features-live.mjs 产出的 docs/public/features/[en/]<name>-light|dark.webp）。
 */
export const featureShot = (name, dark, locale) => {
  const prefix = locale === 'en-US' ? '/features/en' : '/features'
  return `${prefix}/${name}-${dark ? 'dark' : 'light'}.webp`
}

// 预览只用有完整设备 / 主题图的章节。测试与两份指南清单核对，首页不打包清单。
export const previewShot = (app, device, dark, locale) => {
  const prefix = locale === 'en-US' ? '/img/user-guide/en' : '/img/user-guide'
  return `${prefix}/${app}-${device}-${dark ? 'dark' : 'light'}.webp`
}

/**
 * 每张截图取景框的 CSS 尺寸，截出来是它的 2 倍图。功能区六扇窗都是 592 × 416；
 * 「使用流程」两张卡按卡片另定：窄卡按手机宽度截，宽卡的高度按标题下面剩的地方定。
 * 生成器按它截，组件按它占宽高比，测试按它核对图片尺寸 —— 改尺寸只改这一处。
 */
const SIZES = {
  'flow-think': { width: 320, height: 336 },
  'flow-review': { width: 592, height: 304 },
  /* 学习桌面是一整屏，取景框就是 1440 × 900 的整个窗口 */
  workbench: { width: 1440, height: 900 }
}
export const shotSize = (name) => SIZES[name] || { width: 592, height: 416 }

/** 指南清单中各设备的原图尺寸，中英文与深浅主题共用。 */
export const guideShotSizes = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 780, height: 1688 }
}
