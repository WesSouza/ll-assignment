import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ProjectModal } from '@/components/projects/ProjectModal/ProjectModal'
import { Button } from '@/components/ui/Button/Button'
import projectData from '@/data/projects.json'
import type { Project } from '@/types/projects'
import styles from './design-system.module.css'

const projects: Project[] = projectData
const exampleProject = projects.find((project) => project.id === 'conformation-biasing-ace2-2025')

export const Route = createFileRoute('/design-system/project-modal')({
  head: () => ({ meta: [{ title: 'ProjectModal · Design System · ll-assignment' }] }),
  component: ProjectModalExample,
})

function ProjectModalExample() {
  const [open, setOpen] = useState(false)

  if (!exampleProject) return null

  return (
    <section aria-labelledby="project-modal-title">
      <h2 id="project-modal-title" className={styles.subtitle}>
        ProjectModal
      </h2>
      <Button
        onClick={() => {
          setOpen(true)
        }}
      >
        Open project modal
      </Button>
      {open ? (
        <ProjectModal
          project={exampleProject}
          onClose={() => {
            setOpen(false)
          }}
        />
      ) : null}
    </section>
  )
}
