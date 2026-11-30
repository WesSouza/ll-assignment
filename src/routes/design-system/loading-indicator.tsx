import { createFileRoute } from '@tanstack/react-router'
import { LoadingIndicator } from '@/components/ui/LoadingIndicator/LoadingIndicator'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system/loading-indicator')({
  head: () => ({ meta: [{ title: 'LoadingIndicator · Design System · ll-assignment' }] }),
  component: LoadingIndicatorExample,
})

function LoadingIndicatorExample() {
  return (
    <section aria-labelledby="loading-indicator-title">
      <h2 id="loading-indicator-title" className={styles.subtitle}>
        LoadingIndicator
      </h2>
      <LoadingIndicator message="Loading projects…" />
    </section>
  )
}
