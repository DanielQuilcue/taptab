import { useParams, useLocation } from 'wouter'
import { ArrowLeft, Users } from 'lucide-react'
import { AppShell } from '@/shared/components/layout/AppShell'
import { MenuGrid } from '../components/MenuGrid'
import { OrderSummary } from '../components/OrderSummary'
import { useTableOrder, useAddItem, useRemoveItem, useCloseTable, useOpenTable } from '../hooks/useOrders'
import { useTables } from '@/features/tables/hooks/useTables'
import toast from 'react-hot-toast'
import type { MenuItem } from '@/shared/types'

export function CommandPage() {
  const { id: tableId } = useParams<{ id: string }>()
  const [, navigate] = useLocation()

  const { data: tables } = useTables()
  const table = tables?.find((t) => t.id === tableId)

  const { data: order, isLoading: orderLoading } = useTableOrder(tableId ?? '')
  const { mutate: addItem, isPending: addPending } = useAddItem(tableId ?? '', order?.id ?? '')
  const { mutate: removeItem, isPending: removePending } = useRemoveItem(tableId ?? '', order?.id ?? '')
  const { mutate: closeTable, isPending: closePending } = useCloseTable(tableId ?? '')
  const { mutate: openTable, isPending: openPending } = useOpenTable(tableId ?? '', table?.name ?? '')

  const isPending = addPending || removePending || closePending || openPending

  const handleAddItem = (item: MenuItem) => {
    if (!order) {
      openTable(1)
      return
    }
    addItem({
      menuItemId: item.id,
      name: item.name,
      price: item.price,
      quantity: 1,
    })
  }

  const handleClose = () => {
    if (!order) return
    closeTable(order.id)
    navigate('/tables')
  }

  if (!tableId) return null

  return (
    <AppShell
      title={`Table ${table?.name ?? tableId}`}
      actions={
        <div className="flex items-center gap-2">
          {table && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Users size={13} />
              <span>{table.guestCount} guests</span>
            </div>
          )}
        </div>
      }
    >
      <div className="flex h-full">
        {/* Back button row */}
        <div className="flex flex-col flex-1 min-w-0">
          <div className="flex items-center gap-3 px-5 py-3 border-b border-border shrink-0">
            <button
              onClick={() => navigate('/tables')}
              className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={15} />
              Floor Plan
            </button>
            {table && (
              <>
                <span className="text-border">/</span>
                <span className="text-sm text-foreground font-medium">{table.name}</span>
                <span
                  className={`ml-auto text-xs px-2 py-0.5 rounded border ${
                    table.status === 'paying'
                      ? 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20'
                      : table.status === 'occupied'
                      ? 'bg-zinc-500/20 text-zinc-300 border-zinc-500/30'
                      : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20'
                  }`}
                >
                  {table.status.toUpperCase()}
                </span>
              </>
            )}
          </div>

          {/* Menu */}
          <div className="flex-1 overflow-hidden">
            <MenuGrid onAddItem={handleAddItem} isPending={isPending} />
          </div>
        </div>

        {/* Order summary */}
        <OrderSummary
          order={order}
          isLoading={orderLoading}
          onRemoveItem={(id) => removeItem(id)}
          onAddItem={() => toast.error('Select from menu')}
          onClose={handleClose}
          isPending={isPending}
        />
      </div>
    </AppShell>
  )
}
