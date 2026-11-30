import { createFileRoute } from '@tanstack/react-router'
import { Pill } from '@/components/ui/Pill/Pill'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system/pill')({
  head: () => ({ meta: [{ title: 'Pill · Design System · ll-assignment' }] }),
  component: PillExample,
})

function PillExample() {
  return (
    <section aria-labelledby="pill-title">
      <h2 id="pill-title" className={styles.subtitle}>
        Pill
      </h2>
      <div className={styles.buttonExamples}>
        <Pill>enzyme design</Pill>
        <Pill>antiviral</Pill>
      </div>
    </section>
  )
}
