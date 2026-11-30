import { createFileRoute, Link, Outlet } from '@tanstack/react-router'
import styles from './design-system.module.css'

export const Route = createFileRoute('/design-system')({
  head: () => ({ meta: [{ title: 'Design System · ll-assignment' }] }),
  component: DesignSystem,
})

function DesignSystem() {
  return (
    <div className={styles.designSystem}>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Design System</h1>
      </header>
      <aside className={styles.sidebar}>
        <nav className={styles.navigation} aria-label="Design system">
          <Link
            to="/design-system"
            className={styles.navigationLink}
            activeOptions={{ exact: true }}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            Styles
          </Link>
          <Link
            to="/design-system/button"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            Button
          </Link>
          <Link
            to="/design-system/card"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            Card
          </Link>
          <Link
            to="/design-system/grid"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            Grid
          </Link>
          <Link
            to="/design-system/loading-indicator"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            LoadingIndicator
          </Link>
          <Link
            to="/design-system/logo"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            Logo
          </Link>
          <Link
            to="/design-system/modal"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            Modal
          </Link>
          <Link
            to="/design-system/pill"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            Pill
          </Link>
          <Link
            to="/design-system/project-card"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            ProjectCard
          </Link>
          <Link
            to="/design-system/project-modal"
            className={styles.navigationLink}
            activeProps={{ className: styles.navigationActive, 'aria-current': 'page' }}
          >
            ProjectModal
          </Link>
        </nav>
      </aside>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  )
}
