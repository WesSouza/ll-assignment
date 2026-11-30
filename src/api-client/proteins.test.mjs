import assert from 'node:assert/strict'
import test from 'node:test'
import { getProteinStructure } from './proteins.ts'

const { Response } = globalThis

test('shares concurrent requests and caches results across ID casing', async (t) => {
  const { promise, resolve } = Promise.withResolvers()
  const fetch = t.mock.method(globalThis, 'fetch', (url) => {
    assert.equal(url, '/api/proteins/6jo8')
    return promise
  })
  const first = getProteinStructure('6JO8')
  const concurrent = getProteinStructure('6jo8')
  assert.equal(fetch.mock.callCount(), 1)
  resolve(new Response(new Uint8Array([1, 2, 3])))
  const [a, b] = await Promise.all([first, concurrent])
  assert.deepEqual(a, b)
  a[0] = 99
  assert.equal(b[0], 1)
  assert.deepEqual(await getProteinStructure('6JO8'), new Uint8Array([1, 2, 3]))
  assert.equal(fetch.mock.callCount(), 1)
})

test('evicts HTTP errors so the next call can retry', async (t) => {
  let calls = 0
  t.mock.method(globalThis, 'fetch', () => {
    calls += 1
    return Promise.resolve(
      calls === 1 ? new Response(null, { status: 404 }) : new Response(new Uint8Array([4])),
    )
  })
  await assert.rejects(getProteinStructure('2SRC'), /No structure was found/)
  assert.deepEqual(await getProteinStructure('2SRC'), new Uint8Array([4]))
  assert.equal(calls, 2)
})

test('evicts network failures without poisoning later requests', async (t) => {
  let calls = 0
  t.mock.method(globalThis, 'fetch', () => {
    calls += 1
    return calls === 1
      ? Promise.reject(new TypeError('Offline'))
      : Promise.resolve(new Response(new Uint8Array([5])))
  })
  await assert.rejects(getProteinStructure('3OG7'), /Offline/)
  assert.deepEqual(await getProteinStructure('3OG7'), new Uint8Array([5]))
  assert.equal(calls, 2)
})
