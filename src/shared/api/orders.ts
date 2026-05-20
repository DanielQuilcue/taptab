import { delay } from '@/shared/lib/utils'
import { mockOrders } from '@/shared/lib/mock-data'
import type { Order, OrderItem } from '@/shared/types'

let _orders = [...mockOrders]

export async function fetchOrderByTable(tableId: string): Promise<Order | null> {
  await delay(500)
  return _orders.find((o) => o.tableId === tableId && o.status === 'open') ?? null
}

export async function fetchOrders(): Promise<Order[]> {
  await delay(600)
  return _orders
}

export async function createOrder(tableId: string, tableName: string, waiterId: string): Promise<Order> {
  await delay(400)
  const order: Order = {
    id: `o${Date.now()}`,
    tableId,
    tableName,
    items: [],
    total: 0,
    status: 'open',
    createdAt: new Date().toISOString(),
    waiterId,
  }
  _orders = [..._orders, order]
  return order
}

export async function addItemToOrder(orderId: string, item: OrderItem): Promise<Order> {
  await delay(300)
  _orders = _orders.map((o) => {
    if (o.id !== orderId) return o
    const existing = o.items.find((i) => i.menuItemId === item.menuItemId)
    const items = existing
      ? o.items.map((i) =>
          i.menuItemId === item.menuItemId ? { ...i, quantity: i.quantity + item.quantity } : i
        )
      : [...o.items, item]
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    return { ...o, items, total }
  })
  return _orders.find((o) => o.id === orderId)!
}

export async function removeItemFromOrder(orderId: string, menuItemId: string): Promise<Order> {
  await delay(300)
  _orders = _orders.map((o) => {
    if (o.id !== orderId) return o
    const items = o.items
      .map((i) => (i.menuItemId === menuItemId ? { ...i, quantity: i.quantity - 1 } : i))
      .filter((i) => i.quantity > 0)
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    return { ...o, items, total }
  })
  return _orders.find((o) => o.id === orderId)!
}

export async function closeOrder(orderId: string): Promise<Order> {
  await delay(400)
  _orders = _orders.map((o) => (o.id === orderId ? { ...o, status: 'closed' } : o))
  return _orders.find((o) => o.id === orderId)!
}
