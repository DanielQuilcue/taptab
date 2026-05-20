import { useQuery } from '@tanstack/react-query'
import { fetchMenu } from '@/shared/api/menu'
import type { MenuCategory } from '@/shared/types'

export const menuKeys = {
  all: ['menu'] as const,
  byCategory: (category?: MenuCategory) => ['menu', category] as const,
}

export function useMenu(category?: MenuCategory) {
  return useQuery({
    queryKey: menuKeys.byCategory(category),
    queryFn: () => fetchMenu(category),
  })
}
