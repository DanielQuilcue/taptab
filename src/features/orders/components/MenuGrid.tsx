import { useState } from 'react'
import { useMenu } from '../hooks/useMenu'
import { MenuItemCard } from './MenuItemCard'
import { MenuGridSkeleton } from '@/shared/components/skeletons/MenuSkeleton'
import { cn } from '@/shared/lib/utils'
import type { MenuItem, MenuCategory } from '@/shared/types'

const CATEGORIES: { id: MenuCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'cocktails', label: 'Cocktails' },
  { id: 'spirits', label: 'Spirits' },
  { id: 'beer', label: 'Beer' },
  { id: 'wine', label: 'Wine' },
  { id: 'food', label: 'Food' },
  { id: 'soft', label: 'Soft' },
]

interface MenuGridProps {
  onAddItem: (item: MenuItem) => void
  isPending: boolean
}

export function MenuGrid({ onAddItem, isPending }: MenuGridProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'all'>('all')
  const { data: items, isLoading } = useMenu(activeCategory === 'all' ? undefined : activeCategory)

  return (
    <div className="flex flex-col h-full">
      {/* Category tabs */}
      <div className="flex gap-1.5 px-5 py-3 border-b border-border overflow-x-auto shrink-0">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              'px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors',
              activeCategory === cat.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Items grid */}
      <div className="flex-1 overflow-y-auto p-5">
        {isLoading ? (
          <MenuGridSkeleton />
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {items?.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAdd={onAddItem}
                isPending={isPending}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
