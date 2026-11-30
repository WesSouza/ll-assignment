import { useId } from 'react'
import { CardButton } from '@/components/ui/Card/CardButton'
import type { Project } from '@/types/projects'
import { formatDateOrYear } from '@/utils/dateFormatting'
import styles from './project-card.module.css'

export type ProjectCardProps = {
  project: Project
  onOpen: (projectId: Project['id']) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const titleId = useId()
  const proteinCount = project.proteins.length
  const publishedDate = formatDateOrYear(project.publishedDate)

  return (
    <CardButton
      className={styles.card}
      aria-labelledby={titleId}
      onClick={() => {
        onOpen(project.id)
      }}
    >
      <span id={titleId} className={styles.title}>
        {project.title}
      </span>
      <span className={styles.preview}>
        <img className={styles.image} src={project.imageUrl} alt="" loading="lazy" />
        <span className={styles.badge}>
          <span>
            {proteinCount} {proteinCount === 1 ? 'protein' : 'proteins'}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={project.publishedDate}>{publishedDate}</time>
        </span>
      </span>
      <span className={styles.summary}>{project.summary}</span>
      <span className={styles.metrics}>
        {Object.entries(project.metrics).map(([label, value]) => (
          <span key={label} className={styles.metric}>
            <span className={styles.metricLabel}>{label}</span>
            <span>{value}</span>
          </span>
        ))}
      </span>
    </CardButton>
  )
}
