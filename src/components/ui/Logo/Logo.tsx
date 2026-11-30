import logo from '@/assets/latent-labs.svg'
import { cx } from '@/utils/cx'
import styles from './logo.module.css'

export type LogoProps = {
  className?: string
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src={logo}
      alt="Latent Labs"
      width={247}
      height={28}
      className={cx(styles.logo, className)}
    />
  )
}
