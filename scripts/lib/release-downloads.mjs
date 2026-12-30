const DEFAULT_RELEASE_URL = 'https://github.com/helixnow/deep-student/releases/latest'
const R2_BASE_URL = 'https://download.deepstudent.cn'

const ASSET_MATCHERS = {
  macArm64: [/(aarch64|arm64)\.dmg$/i],
  macX64: [/(x64|x86_64)\.dmg$/i],
  windowsX64: [/(x64|x86_64).*setup\.exe$/i, /setup\.exe$/i],
  linuxAppImage: [/(amd64|x86_64).*\.AppImage$/i, /\.AppImage$/i],
  linuxDeb: [/(amd64|x86_64)\.deb$/i, /\.deb$/i],
  linuxRpm: [/(amd64|x86_64)\.rpm$/i, /\.rpm$/i],
  androidArm64: [/arm64\.apk$/i, /\.apk$/i]
}

function toAssetEntry(asset, tagName) {
  if (!asset?.name || !asset?.browser_download_url) return null

  return {
    name: asset.name,
    url: asset.browser_download_url,
    mirrorUrl: tagName ? `${R2_BASE_URL}/releases/${tagName}/${asset.name}` : null,
    sizeBytes: Number.isFinite(asset.size) ? asset.size : null
  }
}

function findAsset(assets, patterns, tagName) {
  for (const pattern of patterns) {
    const match = assets.find((asset) => pattern.test(asset?.name || ''))
    if (match) return toAssetEntry(match, tagName)
  }

  return null
}

export function latestPreview(releases) {
  for (const release of releases.filter(r => r.prerelease && !r.draft)
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at))) {
    const data = buildDownloadsData(release)
    const packages = Object.values(data.platforms).filter(Boolean)
    if (!packages.length) continue
    // 预发布不保证同步到国内镜像。
    for (const asset of packages) asset.mirrorUrl = null
    return data
  }
  return null
}

export function buildDownloadsData(release) {
  const assets = Array.isArray(release?.assets) ? release.assets : []
  const tagName = release?.tag_name || null

  return {
    version: tagName || 'unknown',
    publishedAt: release?.published_at || null,
    releaseUrl: release?.html_url || DEFAULT_RELEASE_URL,
    generatedAt: new Date().toISOString(),
    platforms: {
      macArm64: findAsset(assets, ASSET_MATCHERS.macArm64, tagName),
      macX64: findAsset(assets, ASSET_MATCHERS.macX64, tagName),
      windowsX64: findAsset(assets, ASSET_MATCHERS.windowsX64, tagName),
      linuxAppImage: findAsset(assets, ASSET_MATCHERS.linuxAppImage, tagName),
      linuxDeb: findAsset(assets, ASSET_MATCHERS.linuxDeb, tagName),
      linuxRpm: findAsset(assets, ASSET_MATCHERS.linuxRpm, tagName),
      androidArm64: findAsset(assets, ASSET_MATCHERS.androidArm64, tagName)
    }
  }
}
