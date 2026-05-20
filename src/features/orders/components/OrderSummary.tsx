import { useState } from 'react'
import { Minus, Plus, CreditCard, RotateCcw } from 'lucide-react'
import { formatCurrency } from '@/shared/lib/utils'
import { OrderSummarySkeleton } from '@/shared/components/skeletons/MenuSkeleton'
import type { Order } from '@/shared/types'

interface OrderSummaryProps {
  order: Order | null | undefined
  isLoading: boolean
  onRemoveItem: (menuItemId: string) => void
  onAddItem: (menuItemId: string) => void
  onClose: () => void
  isPending: boolean
}

const TIP_PRESETS = [10, 15, 18, 20]

export function OrderSummary({
  order,
  isLoading,
  onRemoveItem,
  onClose,
  isPending,
}: OrderSummaryProps) {
  const [tipPct, setTipPct] = useState(15)
  const [customTip, setCustomTip] = useState('')
  const [payModal, setPayModal] = useState(false)

  const subtotal = order?.total ?? 0
  const tipAmount = subtotal * (tipPct / 100)
  const grandTotal = subtotal + tipAmount

  return (
    <div className="flex flex-col h-full border-l border-border bg-card w-72 shrink-0">
      <div className="px-5 py-4 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Current Order</h3>
        {order && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {order.items.length} items · {formatCurrency(order.total)}
          </p>
        )}
      </div>

      {/* Items list */}
      <div className="flex-1 overflow-y-auto px-5 py-3">
        {isLoading ? (
          <OrderSummarySkeleton />
        ) : !order || order.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <p className="text-sm text-muted-foreground">No items yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Tap items from the menu to add</p>
          </div>
        ) : (
          <div className="space-y-2">
            {order.items.map((item) => (
              <div
                key={item.menuItemId}
                className="flex items-center justify-between gap-2 py-2 border-b border-border/50 last:border-0"
              >
                <div className="min-w-0">
                  <p className="text-sm text-foreground truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{formatCurrency(item.price)} each</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onRemoveItem(item.menuItemId)}
                    disabled={isPending}
                    className="w-6 h-6 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-ring transition-colors disabled:opacity-50"
                  >
                    <Minus size={11} />
                  </button>
                  <span className="text-sm font-medium text-foreground w-5 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => {}}
                    disabled={isPending}
                    className="w-6 h-6 rounded border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-ring transition-colors disabled:opacity-50"
                  >
                    <Plus size={11} />
                  </button>
                  <span className="text-sm font-medium text-foreground w-14 text-right">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Totals & payment */}
      {order && order.items.length > 0 && (
        <div className="px-5 py-4 border-t border-border space-y-4">
          {/* Tip */}
          <div>
            <p className="text-xs text-muted-foreground mb-2">Tip</p>
            <div className="flex gap-1.5">
              {TIP_PRESETS.map((pct) => (
                <button
                  key={pct}
                  onClick={() => { setTipPct(pct); setCustomTip('') }}
                  className={`flex-1 py-1.5 rounded text-xs font-medium transition-colors ${
                    tipPct === pct && !customTip
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
            <input
              type="number"
              placeholder="Custom %"
              value={customTip}
              onChange={(e) => {
                setCustomTip(e.target.value)
                setTipPct(Number(e.target.value) || 0)
              }}
              className="mt-2 w-full bg-secondary/50 border border-border rounded px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          {/* Totals */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Tip ({tipPct}%)</span>
              <span>{formatCurrency(tipAmount)}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold text-foreground border-t border-border pt-2">
              <span>Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onClose}
              disabled={isPending}
              className="flex items-center justify-center gap-1.5 border border-border rounded-md py-2 text-xs text-muted-foreground hover:text-foreground hover:border-ring transition-colors disabled:opacity-50"
            >
              <RotateCcw size={13} />
              Reset
            </button>
            <button
              onClick={() => setPayModal(true)}
              disabled={isPending}
              className="flex items-center justify-center gap-1.5 bg-primary text-primary-foreground rounded-md py-2 text-xs font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              <CreditCard size={13} />
              Charge
            </button>
          </div>
        </div>
      )}

      {/* Pay modal */}
      {payModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="bg-card border border-border rounded-xl p-6 w-80 shadow-2xl">
            <h3 className="text-base font-semibold text-foreground mb-1">Confirm Payment</h3>
            <p className="text-xs text-muted-foreground mb-5">
              Total with tip: <strong className="text-foreground">{formatCurrency(grandTotal)}</strong>
            </p>

            <div className="grid grid-cols-3 gap-2 mb-5">
              {['cash', 'card', 'split'].map((method) => (
                <button
                  key={method}
                  className="py-2 border border-border rounded-md text-xs text-muted-foreground hover:border-ring hover:text-foreground capitalize transition-colors"
                >
                  {method}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setPayModal(false)}
                className="flex-1 border border-border rounded-md py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setPayModal(false)
                  onClose()
                }}
                className="flex-1 bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
