import { Link, useRoute } from 'wouter'
import {
  LayoutGrid,
  ClipboardList,
  BarChart3,
  Package,
  Users,
  HelpCircle,
  Settings,
  LogOut,
  Zap,
} from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { useAuthStore } from '@/features/auth/store/authStore'

interface NavItem {
  label: string
  href: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  { label: 'Floor Plan', href: '/tables', icon: <LayoutGrid size={18} /> },
  { label: 'Orders', href: '/orders', icon: <ClipboardList size={18} /> },
  { label: 'Analytics', href: '/analytics', icon: <BarChart3 size={18} /> },
  { label: 'Inventory', href: '/inventory', icon: <Package size={18} /> },
  { label: 'Staff', href: '/staff', icon: <Users size={18} /> },
]

const bottomItems: NavItem[] = [
  { label: 'Support', href: '/support', icon: <HelpCircle size={18} /> },
  { label: 'Settings', href: '/settings', icon: <Settings size={18} /> },
]

function NavLink({ item }: { item: NavItem }) {
  const [active] = useRoute(item.href)
  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors',
        active
          ? 'bg-secondary text-foreground'
          : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
      )}
    >
      {item.icon}
      {item.label}
    </Link>
  )
}

export function Sidebar() {
  const { user, logout } = useAuthStore()

  return (
    <aside className="w-56 shrink-0 bg-card border-r border-border flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <Zap size={15} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground leading-none">TapTab</p>
            <p className="text-xs text-muted-foreground mt-0.5">{user?.role === 'admin' ? 'Admin Terminal' : 'Staff Terminal'}</p>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>

      {/* Bottom nav */}
      <div className="px-3 pb-3 space-y-1 border-t border-border pt-3">
        {bottomItems.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-destructive-foreground hover:bg-destructive/20 transition-colors"
        >
          <LogOut size={18} />
          Clock Out
        </button>
      </div>
    </aside>
  )
}
