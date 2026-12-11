const map = new Map<string, string>()

/**
 * Converts any shorthand CSS color value into a full #abcdef style hex code
 *
 * @param shortColor Shorthand color value
 * @returns Full color value
 */
export function expandColorWithCanvas(shortColor: string) {
  const ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable.')
  }
  const cached = map.get(shortColor)
  if (cached) {
    return cached
  }
  ctx.fillStyle = shortColor
  const color = ctx.fillStyle
  map.set(shortColor, color)
  return color
}
