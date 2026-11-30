import assert from 'node:assert/strict'
import test from 'node:test'
import { getProteinStructure } from './proteinStructure.server.ts'

const { Request, Response, AbortSignal, AbortController, DOMException } = globalThis
const request = new Request('https://example.test/api/proteins/6JO8')

test('rejects malformed IDs without making an upstream request', async () => {
  for (const id of ['../6jo8', 'https://example.test', '12345', '', 'ABCD']) {
    const response = await getProteinStructure(id, request, () => {
      assert.fail('Invalid IDs must not be fetched')
    })
    assert.equal(response.status, 400)
  }
})

test('streams BinaryCIF bytes from the fixed upstream with cache headers', async () => {
  const bytes = new Uint8Array([131, 167, 118, 101, 114, 115, 105, 111, 110])
  const response = await getProteinStructure('6JO8', request, (url, options) => {
    assert.equal(url, 'https://models.rcsb.org/6jo8.bcif')
    assert.ok(options.signal instanceof AbortSignal)
    return Promise.resolve(new Response(bytes))
  })
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('Content-Type'), 'application/octet-stream')
  assert.match(response.headers.get('Cache-Control'), /max-age=3600/)
  assert.deepEqual(new Uint8Array(await response.arrayBuffer()), bytes)
})

test('maps missing structures and upstream failures to useful error responses', async () => {
  for (const [upstreamStatus, expectedStatus] of [
    [404, 404],
    [500, 502],
    [429, 502],
  ]) {
    const response = await getProteinStructure('6JO8', request, () =>
      Promise.resolve(new Response('Upstream error', { status: upstreamStatus })),
    )
    assert.equal(response.status, expectedStatus)
    assert.equal(response.headers.get('Cache-Control'), null)
    assert.equal(typeof (await response.json()).error, 'string')
  }
})

test('handles network failures and timeouts', async () => {
  for (const [error, status] of [
    [new TypeError('Fetch failed'), 502],
    [new DOMException('Timeout', 'TimeoutError'), 504],
  ]) {
    const response = await getProteinStructure('6JO8', request, () => Promise.reject(error))
    assert.equal(response.status, status)
  }
})

test('forwards cancellation to the upstream request', async () => {
  const controller = new AbortController()
  const cancelledRequest = new Request(request, { signal: controller.signal })
  controller.abort()
  const response = await getProteinStructure('6JO8', cancelledRequest, (_url, options) => {
    assert.equal(options.signal.aborted, true)
    return Promise.reject(options.signal.reason)
  })
  assert.equal(response.status, 502)
})
