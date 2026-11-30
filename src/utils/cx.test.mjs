import assert from 'node:assert/strict'
import test from 'node:test'
import { cx } from './cx.ts'

test('returns an empty string when no classes apply', () => {
  assert.equal(cx(), '')
  assert.equal(cx(undefined, '', {}, [], { hidden: false }), '')
})

test('joins strings in order and skips undefined and empty strings', () => {
  assert.equal(cx('base', undefined, '', 'selected', 'base'), 'base selected base')
})

test('includes only enabled object keys', () => {
  assert.equal(
    cx('base', { selected: true, hidden: false, focused: true }),
    'base selected focused',
  )
})

test('flattens nested arrays containing every supported argument type', () => {
  assert.equal(
    cx('base', ['card', undefined, ['title', { active: true, hidden: false }]], [], 'last'),
    'base card title active last',
  )
})

test('ignores inherited properties and does not mutate inputs', () => {
  const conditions = Object.freeze({ __proto__: { inherited: true }, active: true, hidden: false })
  const values = Object.freeze(['base', Object.freeze([conditions, undefined])])

  assert.equal(cx(values), 'base active')
  assert.equal(values[0], 'base')
  assert.equal(conditions.hidden, false)
})
