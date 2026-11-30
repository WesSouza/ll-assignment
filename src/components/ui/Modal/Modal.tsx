import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/Button/Button'
import { cx } from '@/utils/cx'
import styles from './modal.module.css'

export type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
  className?: string
}

export function Modal({ open, onClose, title, children, className }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    dialog.showModal()
    return () => {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      className={cx(styles.dialog, className)}
      aria-labelledby={titleId}
      onClose={(event) => {
        // Ignore queued close events from effect cleanup if already reopened.
        if (open && !event.currentTarget.open) onClose()
      }}
    >
      <header className={styles.header}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <Button
          appearance="transparent"
          className={styles.closeButton}
          aria-label="Close modal"
          onClick={() => {
            dialogRef.current?.close()
          }}
        >
          <X className={styles.closeIcon} aria-hidden="true" />
        </Button>
      </header>
      <div className={styles.content}>{children}</div>
    </dialog>
  )
}
