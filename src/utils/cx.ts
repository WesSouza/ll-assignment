export type ClassValue =
  string | undefined | Readonly<Record<string, boolean>> | readonly ClassValue[]

function isClassArray(value: ClassValue): value is readonly ClassValue[] {
  return Array.isArray(value)
}

/** Join classes in order, including object keys only when their value is true. */
export function cx(...values: readonly ClassValue[]): string {
  const classes: string[] = []

  function append(value: ClassValue): void {
    if (value === undefined || value === '') return

    if (typeof value === 'string') {
      classes.push(value)
    } else if (isClassArray(value)) {
      value.forEach(append)
    } else {
      for (const [className, enabled] of Object.entries(value)) {
        if (enabled && className !== '') classes.push(className)
      }
    }
  }

  values.forEach(append)
  return classes.join(' ')
}
