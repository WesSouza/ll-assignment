import { createClientOnlyFn } from '@tanstack/react-start'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { LoadingIndicator } from '@/components/ui/LoadingIndicator/LoadingIndicator'
import type { ProjectStructure } from '@/types/projects'
import styles from './structure-viewer.module.css'

export type StructureViewerProps = {
  protein: ProjectStructure | undefined
}

type LoadState = { phase: 'loading' } | { phase: 'ready' } | { phase: 'error'; message: string }

const loadScene = createClientOnlyFn(() => import('./scene'))

function StructureCanvas({ pdb, name }: { pdb: string; name: string }) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [load, setLoad] = useState<LoadState>({ phase: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const controller = new AbortController()
    // Each load owns its mount so a cancelled parse cannot overwrite a new protein.
    const mount = document.createElement('div')
    mount.className = styles.mount ?? ''
    host.append(mount)

    async function loadStructure() {
      try {
        const { createScene } = await loadScene()
        await createScene(mount, pdb, controller.signal)
        if (controller.signal.aborted) return
        setLoad({ phase: 'ready' })
      } catch (error) {
        console.error(error)
        if (controller.signal.aborted) return
        setLoad({
          phase: 'error',
          message:
            error instanceof TypeError
              ? 'Check your connection and try again.'
              : error instanceof Error && error.name === 'TimeoutError'
                ? 'Loading took too long. Please try again.'
                : error instanceof Error
                  ? error.message
                  : 'The protein structure could not be displayed.',
        })
      }
    }

    void loadStructure()
    return () => {
      controller.abort()
      mount.remove()
    }
  }, [pdb, attempt])

  return (
    <div className={styles.viewer}>
      <div className={styles.viewport}>
        <div
          ref={hostRef}
          className={styles.host}
          role="img"
          aria-label={`Interactive protein structure of ${name}, PDB ${pdb}`}
          aria-busy={load.phase === 'loading'}
        />
        {load.phase !== 'ready' ? (
          <div className={styles.overlay} role={load.phase === 'error' ? 'status' : undefined}>
            {load.phase === 'loading' ? (
              <LoadingIndicator message={`Loading ${name}…`} />
            ) : (
              <>
                <p className={styles.statusTitle}>Structure unavailable</p>
                <p>{load.message}</p>
                <Button
                  appearance="secondary"
                  onClick={() => {
                    setLoad({ phase: 'loading' })
                    setAttempt((value) => value + 1)
                  }}
                >
                  Retry
                </Button>
              </>
            )}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export function StructureViewer({ protein }: StructureViewerProps) {
  if (!protein?.pdb) {
    return (
      <div className={styles.missing} role="status">
        {protein ? 'No structure is available for this protein.' : 'No proteins are available.'}
      </div>
    )
  }

  return <StructureCanvas key={protein.pdb} pdb={protein.pdb} name={protein.name} />
}
