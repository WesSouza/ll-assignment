export async function getProteinStructure(
  pdb: string,
  request: Request,
  fetchStructure: typeof fetch = fetch,
): Promise<Response> {
  if (!/^[1-9][a-z0-9]{3}$/i.test(pdb)) {
    return Response.json({ error: 'Invalid PDB identifier.' }, { status: 400 })
  }

  const id = pdb.toLowerCase()

  try {
    const upstream = await fetchStructure(`https://models.rcsb.org/${id}.bcif`, {
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(30_000)]),
    })

    if (!upstream.ok) {
      await upstream.body?.cancel()
      return Response.json(
        {
          error:
            upstream.status === 404 ? 'Structure not found.' : 'Structure service unavailable.',
        },
        { status: upstream.status === 404 ? 404 : 502 },
      )
    }

    return new Response(upstream.body, {
      headers: {
        'Content-Type': 'application/octet-stream',
        'Content-Disposition': `inline; filename="${id}.bcif"`,
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    const timedOut = error instanceof Error && error.name === 'TimeoutError'
    return Response.json(
      { error: timedOut ? 'Structure request timed out.' : 'Structure service unavailable.' },
      { status: timedOut ? 504 : 502 },
    )
  }
}
