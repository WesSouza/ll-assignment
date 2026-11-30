import { createFileRoute } from '@tanstack/react-router'
import { Logo } from '@/components/ui/Logo/Logo'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system/logo')({
  head: () => ({ meta: [{ title: 'Logo · Design System · ll-assignment' }] }),
  component: LogoExample,
})

function LogoExample() {
  return (
    <section aria-labelledby="logo-title">
      <h2 id="logo-title" className={styles.subtitle}>
        Logo
      </h2>
      <Logo />
    </section>
  )
}
