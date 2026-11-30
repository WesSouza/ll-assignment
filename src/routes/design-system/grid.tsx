import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { CardButton } from '@/components/ui/Card/CardButton'
import { Grid } from '@/components/ui/Grid/Grid'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system/grid')({
  head: () => ({ meta: [{ title: 'Grid · Design System · ll-assignment' }] }),
  component: GridExample,
})

function GridExample() {
  const [selectedCard, setSelectedCard] = useState<number | null>(null)

  return (
    <section aria-labelledby="grid-title">
      <h2 id="grid-title" className={styles.subtitle}>
        Grid
      </h2>
      <Grid>
        {Array.from({ length: 6 }, (_, index) => (
          <CardButton
            key={index}
            onClick={() => {
              setSelectedCard(index + 1)
            }}
          >
            <span className={styles.exampleBox} aria-hidden="true" />
            <span className={styles.exampleTitle}>Card {index + 1}</span>
            <span>A box and some text.</span>
          </CardButton>
        ))}
      </Grid>
      <p className={styles.exampleStatus} role="status">
        {selectedCard === null ? null : `Clicked: Card ${String(selectedCard)}`}
      </p>
    </section>
  )
}
