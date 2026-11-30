import projectData from '@/data/projects.json'
import type { Project } from '@/types/projects'

const projects: Project[] = projectData

export async function getProjects(): Promise<Response> {
  // Simulate network latency so the projects loading state is visible.
  await new Promise<void>((resolve) => setTimeout(resolve, 1000))
  return Response.json(projects)
}
