import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { detectPlatform, recommendedDownloadKey } from '../docs/.vitepress/theme/utils/download-device.js'
import { backupUrl, primaryUrl } from '../docs/.vitepress/theme/utils/download-channel.js'

const mac = { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', platform: 'MacIntel' }

const linux = { userAgent: 'Mozilla/5.0 (X11; Linux x86_64)', platform: 'Linux x86_64' }

test('download defaults match supported devices without treating iOS as Mac or ARM Linux as x86', () => {
  const cases = [
    [mac, 'mac-arm'],
    [{ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }, 'win-x64'],
    [{ userAgent: 'Mozilla/5.0 (Linux; Android 15; Pixel 9)' }, 'android-arm64'],
    [linux, 'linux-appimage'],
    [{ userAgent: 'Mozilla/5.0 (X11; Linux aarch64)' }, ''],
    [{ userAgent: 'Mozilla/5.0 (X11; Linux i686; rv:128.0)' }, ''],
    [{ userAgent: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0)' }, ''],
    [{ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' }, ''],
    [{ userAgent: 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X)' }, ''],
    [{ ...mac, maxTouchPoints: 5 }, ''],
    [{}, ''],
  ]
  for (const [device, expected] of cases) {
    assert.equal(recommendedDownloadKey(device), expected, JSON.stringify(device))
  }
  assert.equal(recommendedDownloadKey(mac, { architecture: 'x86' }), 'mac-x64')
  assert.equal(recommendedDownloadKey(mac, { architecture: 'arm' }), 'mac-arm')
  // Chrome 的 UA 在 ARM Linux 上也写 x86_64，只有 Client Hints 说得准
  assert.equal(recommendedDownloadKey(linux, { architecture: 'arm' }), '')
  assert.equal(detectPlatform(linux), 'linux')
  assert.equal(detectPlatform({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)' }), 'ios')
  assert.equal(detectPlatform({ ...mac, maxTouchPoints: 5 }), 'ios')
  assert.equal(detectPlatform({}), 'other')
})

test('landing download links stay on the download page on all devices', () => {
  const source = readFileSync(new URL('../docs/.vitepress/theme/components/HomeDownload.vue', import.meta.url), 'utf8')
  assert.match(source, /:href="t\('links.download'\)"/)
  assert.doesNotMatch(source, /onMounted|:download=|buildRows|userAgent/)
})

test('the backup channel is the other copy of the same file, never a duplicate', () => {
  const asset = { url: 'https://github.test/a.dmg', mirrorUrl: 'https://mirror.test/a.dmg' }
  assert.deepEqual(
    [primaryUrl(asset, 'zh-CN'), backupUrl(asset, 'zh-CN')],
    ['https://mirror.test/a.dmg', 'https://github.test/a.dmg']
  )
  assert.deepEqual(
    [primaryUrl(asset, 'en-US'), backupUrl(asset, 'en-US')],
    ['https://github.test/a.dmg', 'https://mirror.test/a.dmg']
  )
  const githubOnly = { url: 'https://github.test/a.dmg', mirrorUrl: '' }
  assert.deepEqual([primaryUrl(githubOnly, 'zh-CN'), backupUrl(githubOnly, 'zh-CN')], [githubOnly.url, ''])
  assert.equal(primaryUrl(null, 'zh-CN'), '')
})
