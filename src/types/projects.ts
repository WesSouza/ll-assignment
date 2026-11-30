export type ProjectStructure = {
  name: string
  pdb: string | null
}

export type ProjectMetrics = Record<string, string>

export type Project = {
  id: string
  title: string
  summary: string
  detailedDescription: string
  imageUrl: string
  /** A year (YYYY) or a full date (YYYY-MM-DD). */
  publishedDate: string
  tags: string[]
  target: ProjectStructure
  proteins: ProjectStructure[]
  metrics: ProjectMetrics
}
