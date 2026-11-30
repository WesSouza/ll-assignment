import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '@/utils/cx'
import styles from './pill.module.css'

export type PillProps = ComponentPropsWithoutRef<'span'>

export function Pill({ children, className, ...props }: PillProps) {
  return (
    <span {...props} className={cx(styles.pill, className)}>
      {children}
    </span>
  )
}
