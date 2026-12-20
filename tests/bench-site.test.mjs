import test from 'node:test'
import assert from 'node:assert/strict'
import { resourceMetrics } from '../scripts/bench-site.mjs'

const origin = 'http://127.0.0.1:1234'

test('the benchmark includes local script preloads and excludes third-party traffic and posters from client costs', () => {
  const requests = [
    { url: origin + '/assets/app.js', type: 'script' },
    { url: origin + '/assets/next.mjs?preload=1', type: 'other' },
    { url: origin + '/demo-poster-en.webp', type: 'image' },
    { url: 'https://external.invalid/demo/analytics.js', type: 'script' },
  ]
  const resources = requests.map(({ url }, index) => ({
    name: url, startTime: index * 100, encodedBodySize: 1000, transferSize: 1200,
  }))
  const metrics = resourceMetrics(requests, { resources, homepageUsableAt: 110 }, origin)
  assert.equal(metrics.scripts, 2)
  assert.equal(metrics.scriptEncodedBodyBytes, 2000)
  assert.equal(metrics.scriptTransferBytes, 2400)
  assert.equal(metrics.encodedBodyBytes, 3000)
  assert.equal(metrics.topDocumentBeforeHomepageUsableCount, 2)
  assert.equal(metrics.clientRequestCount, 0)
})

test('client requests are counted even when cancelled before recording a resource timing', () => {
  const requests = [
    { url: origin + '/demo?scene=cards', type: 'document' },
    { url: origin + '/demo/assets/client.js', type: 'script' },
  ]
  const metrics = resourceMetrics(requests, { resources: [], homepageUsableAt: 100 }, origin)
  assert.deepEqual(metrics.clientRequests, requests.map(({ url }) => url))
  assert.equal(metrics.clientRequestCount, 2)
  assert.equal(metrics.completedTimingCount, 0)
})

test('the embedded application contributes bytes without inflating the top-document request count', () => {
  const url = origin + '/demo/assets/client.js'
  const frame = { resources: [{ name: url, startTime: 10, encodedBodySize: 230, transferSize: 530 }] }
  const metrics = resourceMetrics([{ url, type: 'script' }], { resources: [], homepageUsableAt: 55 }, origin, [frame])
  assert.equal(metrics.scriptEncodedBodyBytes, 230)
  assert.equal(metrics.transferBytes, 530)
  assert.equal(metrics.topDocumentBeforeHomepageUsableCount, 0)
})
