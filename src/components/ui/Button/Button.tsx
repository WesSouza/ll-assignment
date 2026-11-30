import type { ComponentPropsWithoutRef } from 'react'
import { cx } from '@/utils/cx'
import styles from './button.module.css'

export type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  appearance?: 'transparent' | 'primary' | 'secondary'
}

export function Button({
  appearance = 'primary',
  type = 'button',
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button {...props} type={type} className={cx(styles.button, styles[appearance], className)}>
      {children}
    </button>
  )
}
