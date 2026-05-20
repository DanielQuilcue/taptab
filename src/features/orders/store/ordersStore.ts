import { create } from 'zustand'
import type { Order, OrderItem } from '@/shared/types'

interface OrdersState {
  activeOrders: Record<string, Order>
  setOrder: (tableId: string, order: Order) => void
  clearOrder: (tableId: string) => void
  updateOrderItems: (tableId: string, items: OrderItem[], total: number) => void
}

export const useOrdersStore = create<OrdersState>((set) => ({
  activeOrders: {},

  setOrder: (tableId, order) =>
    set((state) => ({
      activeOrders: { ...state.activeOrders, [tableId]: order },
    })),

  clearOrder: (tableId) =>
    set((state) => {
      const next = { ...state.activeOrders }
      delete next[tableId]
      return { activeOrders: next }
    }),

  updateOrderItems: (tableId, items, total) =>
    set((state) => {
      const order = state.activeOrders[tableId]
      if (!order) return state
      return {
        activeOrders: {
          ...state.activeOrders,
          [tableId]: { ...order, items, total },
        },
      }
    }),
}))
