import { delay } from '@/shared/lib/utils'
import { mockTables, mockZones } from '@/shared/lib/mock-data'
import type { Table, Zone, TableStatus } from '@/shared/types'

let _tables = [...mockTables]

export async function fetchZones(): Promise<Zone[]> {
  await delay(400)
  return mockZones
}

export async function fetchTables(zoneId?: string): Promise<Table[]> {
  await delay(700)
  if (zoneId) return _tables.filter((t) => t.zoneId === zoneId)
  return _tables
}

export async function updateTableStatus(id: string, status: TableStatus, guestCount?: number): Promise<Table> {
  await delay(400)
  _tables = _tables.map((t) =>
    t.id === id
      ? {
          ...t,
          status,
          guestCount: guestCount ?? t.guestCount,
          openedAt: status === 'occupied' ? new Date().toISOString() : undefined,
          total: status === 'available' ? 0 : t.total,
        }
      : t
  )
  const updated = _tables.find((t) => t.id === id)!
  return updated
}

export async function updateTableTotal(id: string, total: number): Promise<Table> {
  await delay(200)
  _tables = _tables.map((t) => (t.id === id ? { ...t, total } : t))
  return _tables.find((t) => t.id === id)!
}
