import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { Modal } from '@/components/ui/Modal/Modal'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system/modal')({
  head: () => ({ meta: [{ title: 'Modal · Design System · ll-assignment' }] }),
  component: ModalExample,
})

function ModalExample() {
  const [open, setOpen] = useState(false)

  return (
    <section aria-labelledby="modal-title">
      <h2 id="modal-title" className={styles.subtitle}>
        Modal
      </h2>
      <Button
        onClick={() => {
          setOpen(true)
        }}
      >
        Open modal
      </Button>
      <Modal
        open={open}
        onClose={() => {
          setOpen(false)
        }}
        title="Modal"
      >
        <div className={styles.modalExample}>
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} className={styles.typeItem}>
              <h3 className={styles.exampleTitle}>Item {index + 1}</h3>
              <div className={styles.exampleBox} />
            </div>
          ))}
        </div>
      </Modal>
    </section>
  )
}
