import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '@/utils/cx'
import styles from './grid.module.css'

export type GridProps = ComponentPropsWithoutRef<'div'>

export function Grid({ children, className, ...props }: GridProps) {
  return (
    <div {...props} className={cx(styles.grid, className)}>
      {children}
    </div>
  )
}
