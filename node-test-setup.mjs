import { registerHooks } from 'node:module'
import { extname } from 'node:path'
import { URL } from 'node:url'

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/')) {
      const path = specifier.slice(2)
      const extension = extname(path) ? '' : '.ts'
      return nextResolve(new URL(`./src/${path}${extension}`, import.meta.url).href, context)
    }
    return nextResolve(specifier, context)
  },
})
