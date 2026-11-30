import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ProjectCard } from '@/components/projects/ProjectCard/ProjectCard'
import { ProjectModal } from '@/components/projects/ProjectModal/ProjectModal'
import { Grid } from '@/components/ui/Grid/Grid'
import { Logo } from '@/components/ui/Logo/Logo'
import { LoadingIndicator } from '@/components/ui/LoadingIndicator/LoadingIndicator'
import { getProjects } from '@/api-client/projects'
import styles from './index.module.css'

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Latent Lab · Projects' }] }),
  loader: ({ abortController }) => getProjects(abortController.signal),
  pendingComponent: ProjectsLoading,
  pendingMs: 0,
  pendingMinMs: 0,
  component: ProjectsPage,
})

function ProjectsPage() {
  const projects = Route.useLoaderData()
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)
  const selectedProject = projects.find((project) => project.id === selectedProjectId)

  return (
    <div className={styles.page}>
      <header>
        <Logo />
      </header>
      <main className={styles.main}>
        <h1 className={styles.title}>Projects</h1>
        <Grid>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={setSelectedProjectId} />
          ))}
        </Grid>
      </main>
      {selectedProject ? (
        <ProjectModal
          key={selectedProject.id}
          project={selectedProject}
          onClose={() => {
            setSelectedProjectId(null)
          }}
        />
      ) : null}
    </div>
  )
}

function ProjectsLoading() {
  return (
    <div className={styles.page}>
      <header>
        <Logo />
      </header>
      <main className={styles.main}>
        <h1 className={styles.title}>Projects</h1>
        <div className={styles.loading}>
          <LoadingIndicator message="Loading projects…" />
        </div>
      </main>
    </div>
  )
}
