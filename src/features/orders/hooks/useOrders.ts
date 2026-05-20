import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import {
  fetchOrderByTable,
  addItemToOrder,
  removeItemFromOrder,
  createOrder,
  closeOrder,
} from '@/shared/api/orders'
import { updateTableStatus, updateTableTotal } from '@/shared/api/tables'
import { useOrdersStore } from '../store/ordersStore'
import { tableKeys } from '@/features/tables/hooks/useTables'
import type { OrderItem } from '@/shared/types'

export const orderKeys = {
  byTable: (tableId: string) => ['orders', 'table', tableId] as const,
}

export function useTableOrder(tableId: string) {
  const { setOrder } = useOrdersStore()

  return useQuery({
    queryKey: orderKeys.byTable(tableId),
    queryFn: async () => {
      const order = await fetchOrderByTable(tableId)
      if (order) setOrder(tableId, order)
      return order
    },
    enabled: !!tableId,
  })
}

export function useAddItem(tableId: string, orderId: string) {
  const qc = useQueryClient()
  const { updateOrderItems } = useOrdersStore()

  return useMutation({
    mutationFn: (item: OrderItem) => addItemToOrder(orderId, item),
    onSuccess: async (order) => {
      updateOrderItems(tableId, order.items, order.total)
      await updateTableTotal(tableId, order.total)
      qc.invalidateQueries({ queryKey: orderKeys.byTable(tableId) })
      qc.invalidateQueries({ queryKey: tableKeys.all })
      toast.success('Item added')
    },
    onError: () => toast.error('Failed to add item'),
  })
}

export function useRemoveItem(tableId: string, orderId: string) {
  const qc = useQueryClient()
  const { updateOrderItems } = useOrdersStore()

  return useMutation({
    mutationFn: (menuItemId: string) => removeItemFromOrder(orderId, menuItemId),
    onSuccess: async (order) => {
      updateOrderItems(tableId, order.items, order.total)
      await updateTableTotal(tableId, order.total)
      qc.invalidateQueries({ queryKey: orderKeys.byTable(tableId) })
      qc.invalidateQueries({ queryKey: tableKeys.all })
    },
    onError: () => toast.error('Failed to remove item'),
  })
}

export function useOpenTable(tableId: string, tableName: string) {
  const qc = useQueryClient()
  const { setOrder } = useOrdersStore()

  return useMutation({
    mutationFn: async (guestCount: number) => {
      await updateTableStatus(tableId, 'occupied', guestCount)
      const order = await createOrder(tableId, tableName, 'u1')
      return order
    },
    onSuccess: (order) => {
      setOrder(tableId, order)
      qc.invalidateQueries({ queryKey: tableKeys.all })
      qc.invalidateQueries({ queryKey: orderKeys.byTable(tableId) })
      toast.success('Table opened')
    },
    onError: () => toast.error('Failed to open table'),
  })
}

export function useCloseTable(tableId: string) {
  const qc = useQueryClient()
  const { clearOrder } = useOrdersStore()

  return useMutation({
    mutationFn: async (orderId: string) => {
      await closeOrder(orderId)
      await updateTableStatus(tableId, 'available')
    },
    onSuccess: () => {
      clearOrder(tableId)
      qc.invalidateQueries({ queryKey: tableKeys.all })
      qc.invalidateQueries({ queryKey: orderKeys.byTable(tableId) })
      toast.success('Table closed & reset')
    },
    onError: () => toast.error('Failed to close table'),
  })
}
