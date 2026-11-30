import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { CardButton } from '@/components/ui/Card/CardButton'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system/card')({
  head: () => ({ meta: [{ title: 'CardButton · Design System · ll-assignment' }] }),
  component: CardExample,
})

function CardExample() {
  const [clicks, setClicks] = useState(0)

  return (
    <section aria-labelledby="card-title">
      <h2 id="card-title" className={styles.subtitle}>
        CardButton
      </h2>
      <div className={styles.cardExample}>
        <CardButton
          onClick={() => {
            setClicks((count) => count + 1)
          }}
        >
          <span className={styles.exampleBox} aria-hidden="true" />
          <span className={styles.exampleTitle}>Example card</span>
          <span>A box and some text.</span>
        </CardButton>
        <p className={styles.exampleStatus} role="status">
          Clicks: {clicks}
        </p>
      </div>
    </section>
  )
}
