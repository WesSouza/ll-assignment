import { useId, useState } from 'react'
import { Modal } from '@/components/ui/Modal/Modal'
import { Pill } from '@/components/ui/Pill/Pill'
import type { Project } from '@/types/projects'
import { formatDateOrYear } from '@/utils/dateFormatting'
import styles from './project-modal.module.css'

export type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const proteinGroupName = useId()
  const [proteinIndex, setProteinIndex] = useState(0)
  const selectedProtein = project.proteins[proteinIndex]

  return (
    <Modal open title={project.title} onClose={onClose}>
      <div className={styles.layout}>
        <div className={styles.details}>
          <p>{project.detailedDescription}</p>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Date</h3>
            <time dateTime={project.publishedDate}>{formatDateOrYear(project.publishedDate)}</time>
          </section>
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Metrics</h3>
            <dl className={styles.metrics}>
              {Object.entries(project.metrics).map(([label, value]) => (
                <div key={label} className={styles.metric}>
                  <dt className={styles.metricLabel}>{label}</dt>
                  <dd className={styles.metricValue}>{value}</dd>
                </div>
              ))}
            </dl>
          </section>
          {project.proteins.length === 1 ? (
            <section className={styles.section}>
              <h3 className={styles.sectionTitle}>Protein</h3>
              <p>{selectedProtein?.name}</p>
            </section>
          ) : project.proteins.length > 1 ? (
            <fieldset className={styles.proteins}>
              <legend className={styles.sectionTitle}>Protein</legend>
              <div className={styles.proteinOptions}>
                {project.proteins.map((protein, index) => (
                  <label key={index} className={styles.proteinOption}>
                    <input
                      type="radio"
                      name={proteinGroupName}
                      value={index}
                      checked={proteinIndex === index}
                      onChange={() => {
                        setProteinIndex(index)
                      }}
                    />
                    <span>{protein.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}
          <section className={styles.section}>
            <h3 className={styles.sectionTitle}>Tags</h3>
            <ul className={styles.tags}>
              {project.tags.map((tag) => (
                <li key={tag}>
                  <Pill>{tag}</Pill>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className={styles.viewer}>
          <div
            className={styles.visualisation}
            role="region"
            aria-label={
              selectedProtein
                ? `Visualisation placeholder for ${selectedProtein.name}`
                : 'Visualisation placeholder'
            }
          />
        </div>
      </div>
    </Modal>
  )
}
