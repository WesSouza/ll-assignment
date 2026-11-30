import type { ComponentPropsWithoutRef, MouseEventHandler } from 'react'
import { cx } from '@/utils/cx'
import styles from './card.module.css'

export type CardButtonProps = Omit<ComponentPropsWithoutRef<'button'>, 'type' | 'onClick'> & {
  onClick: MouseEventHandler<HTMLButtonElement>
}

export function CardButton({ children, className, onClick, ...props }: CardButtonProps) {
  return (
    <button {...props} type="button" className={cx(styles.cardButton, className)} onClick={onClick}>
      {children}
    </button>
  )
}
