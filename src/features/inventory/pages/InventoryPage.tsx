import { AppShell } from '@/shared/components/layout/AppShell'
import { Package } from 'lucide-react'

export function InventoryPage() {
  return (
    <AppShell title="Inventory">
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4">
          <Package size={22} className="text-muted-foreground" />
        </div>
        <h2 className="text-base font-semibold text-foreground">Inventory Management</h2>
        <p className="text-sm text-muted-foreground mt-1">Coming soon — manage your stock and products here.</p>
      </div>
    </AppShell>
  )
}
