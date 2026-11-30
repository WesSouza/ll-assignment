const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: '2-digit',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})

/** Format a YYYY-MM-DD date, or preserve a year without inventing a month and day. */
export function formatDateOrYear(value: string): string {
  if (/^\d{4}$/.test(value)) return value

  return dateFormatter.format(new Date(value))
}
