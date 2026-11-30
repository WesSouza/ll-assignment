import assert from 'node:assert/strict'
import test from 'node:test'
import { formatDateOrYear } from './dateFormatting.ts'

test('formats full dates without shifting the calendar day in the local timezone', () => {
  const formatter = new Intl.DateTimeFormat(undefined, {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  })

  for (const date of ['2025-06-02', '2025-01-01', '2024-02-29']) {
    assert.equal(formatDateOrYear(date), formatter.format(new Date(date)))
  }
})

test('preserves year-only dates without adding a month or day', () => {
  assert.equal(formatDateOrYear('2024'), '2024')
})
