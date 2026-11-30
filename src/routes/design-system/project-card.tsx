import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ProjectCard } from '@/components/projects/ProjectCard/ProjectCard'
import projectData from '@/data/projects.json'
import type { Project } from '@/types/projects'
import styles from './design-system.module.css'

const projects: Project[] = projectData
const exampleProject = projects.find((project) => project.id === 'conformation-biasing-ace2-2025')

export const Route = createFileRoute('/design-system/project-card')({
  head: () => ({ meta: [{ title: 'ProjectCard · Design System · ll-assignment' }] }),
  component: ProjectCardExample,
})

function ProjectCardExample() {
  const [openedProject, setOpenedProject] = useState<string | null>(null)

  if (!exampleProject) return null

  return (
    <section aria-labelledby="project-card-title">
      <h2 id="project-card-title" className={styles.subtitle}>
        ProjectCard
      </h2>
      <div className={styles.projectCardExample}>
        <ProjectCard project={exampleProject} onOpen={setOpenedProject} />
      </div>
      <p className={styles.exampleStatus} role="status">
        {openedProject ? `Opened: ${openedProject}` : null}
      </p>
    </section>
  )
}
