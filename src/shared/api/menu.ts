import { delay } from '@/shared/lib/utils'
import { mockMenu } from '@/shared/lib/mock-data'
import type { MenuItem, MenuCategory } from '@/shared/types'

let _menu = [...mockMenu]

export async function fetchMenu(category?: MenuCategory): Promise<MenuItem[]> {
  await delay(600)
  if (category) return _menu.filter((item) => item.category === category && item.available)
  return _menu.filter((item) => item.available)
}

export async function createMenuItem(data: Omit<MenuItem, 'id'>): Promise<MenuItem> {
  await delay(500)
  const item: MenuItem = { ...data, id: `m${Date.now()}` }
  _menu = [..._menu, item]
  return item
}

export async function updateMenuItem(id: string, data: Partial<MenuItem>): Promise<MenuItem> {
  await delay(400)
  _menu = _menu.map((m) => (m.id === id ? { ...m, ...data } : m))
  return _menu.find((m) => m.id === id)!
}

export async function deleteMenuItem(id: string): Promise<void> {
  await delay(400)
  _menu = _menu.filter((m) => m.id !== id)
}
