import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@/components/ui/Button/Button'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system/button')({
  head: () => ({ meta: [{ title: 'Button · Design System · ll-assignment' }] }),
  component: ButtonExample,
})

function ButtonExample() {
  return (
    <section aria-labelledby="button-title">
      <h2 id="button-title" className={styles.subtitle}>
        Button
      </h2>
      <div className={styles.buttonExamples}>
        <Button appearance="transparent">Transparent</Button>
        <Button appearance="primary">Primary</Button>
        <Button appearance="secondary">Secondary</Button>
      </div>
    </section>
  )
}
