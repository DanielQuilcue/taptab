import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { fetchTables, fetchZones, updateTableStatus } from '@/shared/api/tables'
import type { TableStatus } from '@/shared/types'

export const tableKeys = {
  all: ['tables'] as const,
  byZone: (zoneId?: string) => ['tables', zoneId] as const,
  zones: ['zones'] as const,
}

export function useZones() {
  return useQuery({
    queryKey: tableKeys.zones,
    queryFn: fetchZones,
  })
}

export function useTables(zoneId?: string) {
  return useQuery({
    queryKey: tableKeys.byZone(zoneId),
    queryFn: () => fetchTables(zoneId),
  })
}

export function useUpdateTableStatus() {
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status, guestCount }: { id: string; status: TableStatus; guestCount?: number }) =>
      updateTableStatus(id, status, guestCount),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: tableKeys.all })
      toast.success('Table updated')
    },
    onError: () => {
      toast.error('Failed to update table')
    },
  })
}
