import { LoaderCircle } from 'lucide-react'
import styles from './loading-indicator.module.css'

export function LoadingIndicator({ message }: { message: string }) {
  return (
    <div className={styles.indicator} role="status">
      <LoaderCircle className={styles.spinner} aria-hidden="true" />
      <p>{message}</p>
    </div>
  )
}
