import assert from 'node:assert/strict'
import test from 'node:test'
import { getProjects } from './projects.ts'

const { Response, AbortController } = globalThis

test('loads projects through the API and forwards cancellation', async (t) => {
  const controller = new AbortController()
  const projects = [{ id: 'project-1', proteins: [] }]
  let requestSignal
  t.mock.method(globalThis, 'fetch', (url, options) => {
    assert.equal(url, '/api/projects')
    requestSignal = options.signal
    return Promise.resolve(Response.json(projects))
  })
  assert.deepEqual(await getProjects(controller.signal), projects)
  controller.abort()
  assert.equal(requestSignal.aborted, true)
})

test('reports a failed projects response', async (t) => {
  t.mock.method(globalThis, 'fetch', () => Promise.resolve(new Response(null, { status: 503 })))
  await assert.rejects(getProjects(), /Projects could not be loaded/)
})
