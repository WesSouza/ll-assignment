import { CLIENT_FETCH_TIMEOUT } from '@/constants'

const structures = new Map<string, Promise<ArrayBuffer>>()

async function fetchProteinStructure(pdb: string): Promise<ArrayBuffer> {
  const response = await fetch(`/api/proteins/${encodeURIComponent(pdb)}`, {
    signal: AbortSignal.timeout(CLIENT_FETCH_TIMEOUT),
  })
  if (!response.ok) {
    throw new Error(
      response.status === 404
        ? 'No structure was found for this protein.'
        : 'The structure could not be loaded. Please try again.',
    )
  }
  return response.arrayBuffer()
}

export async function getProteinStructure(pdb: string): Promise<Uint8Array<ArrayBuffer>> {
  const id = pdb.toLowerCase()
  let result = structures.get(id)
  if (!result) {
    // Shared requests finish even if a viewer closes, warming the cache for the next viewer.
    result = fetchProteinStructure(id).catch((error: unknown) => {
      structures.delete(id)
      throw error
    })
    structures.set(id, result)
  }
  // Give each parser its own bytes so it cannot mutate the cached result.
  return new Uint8Array((await result).slice(0))
}
