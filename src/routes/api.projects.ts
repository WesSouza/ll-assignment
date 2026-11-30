import { createFileRoute } from '@tanstack/react-router'
import { getProjects } from '@/api-server/projects.server'

export const Route = createFileRoute('/api/projects')({
  server: {
    handlers: {
      GET: () => getProjects(),
    },
  },
})
