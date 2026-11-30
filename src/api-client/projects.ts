import { CLIENT_FETCH_TIMEOUT } from '@/constants'
import type { Project } from '@/types/projects'

export async function getProjects(signal?: AbortSignal): Promise<Project[]> {
  const response = await fetch('/api/projects', {
    signal: signal
      ? AbortSignal.any([signal, AbortSignal.timeout(CLIENT_FETCH_TIMEOUT)])
      : AbortSignal.timeout(CLIENT_FETCH_TIMEOUT),
  })
  if (!response.ok) throw new Error('Projects could not be loaded. Please try again.')
  return (await response.json()) as Project[]
}
