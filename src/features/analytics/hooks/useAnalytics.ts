import { useQuery } from '@tanstack/react-query'
import { fetchAnalytics } from '@/shared/api/analytics'

export const analyticsKeys = {
  all: ['analytics'] as const,
}

export function useAnalytics() {
  return useQuery({
    queryKey: analyticsKeys.all,
    queryFn: fetchAnalytics,
    staleTime: 60_000,
  })
}
