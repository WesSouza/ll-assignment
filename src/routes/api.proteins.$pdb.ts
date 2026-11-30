import { createFileRoute } from '@tanstack/react-router'
import { getProteinStructure } from '@/api-server/proteinStructure.server'

export const Route = createFileRoute('/api/proteins/$pdb')({
  server: {
    handlers: {
      GET: ({ params, request }) => getProteinStructure(params.pdb, request),
    },
  },
})
