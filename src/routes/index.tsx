import { createFileRoute } from '@tanstack/react-router'
import { ProjectCard } from '@/components/projects/ProjectCard/ProjectCard'
import { Grid } from '@/components/ui/Grid/Grid'
import { Logo } from '@/components/ui/Logo/Logo'
import projectData from '@/data/projects.json'
import type { Project } from '@/types/projects'
import styles from './index.module.css'

const projects: Project[] = projectData

export const Route = createFileRoute('/')({
  head: () => ({ meta: [{ title: 'Latent Lab · Projects' }] }),
  component: ProjectsPage,
})

function handleOpenProject() {
  // Placeholder until the project viewer is implemented.
}

function ProjectsPage() {
  return (
    <div className={styles.page}>
      <header>
        <Logo />
      </header>
      <main className={styles.main}>
        <h1 className={styles.title}>Projects</h1>
        <Grid>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={handleOpenProject} />
          ))}
        </Grid>
      </main>
    </div>
  )
}
