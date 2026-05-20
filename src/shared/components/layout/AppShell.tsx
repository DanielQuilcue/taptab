import { Bell, Search, User } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { useAuthStore } from '@/features/auth/store/authStore'

interface AppShellProps {
  children: React.ReactNode
  title: string
  actions?: React.ReactNode
  searchPlaceholder?: string
}

export function AppShell({ children, title, actions, searchPlaceholder }: AppShellProps) {
  const { user } = useAuthStore()

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 border-b border-border flex items-center justify-between px-6 shrink-0">
          <h1 className="text-base font-semibold text-foreground">{title}</h1>

          <div className="flex items-center gap-3">
            {searchPlaceholder && (
              <div className="relative hidden md:flex items-center">
                <Search size={14} className="absolute left-3 text-muted-foreground" />
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  className="bg-secondary/50 border border-border rounded-md pl-8 pr-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring w-52"
                />
              </div>
            )}

            {actions}

            <button className="relative p-2 rounded-md hover:bg-secondary/50 text-muted-foreground hover:text-foreground transition-colors">
              <Bell size={17} />
            </button>

            <button className="flex items-center gap-2 p-1.5 rounded-md hover:bg-secondary/50 transition-colors">
              <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center">
                <User size={14} className="text-muted-foreground" />
              </div>
              <span className="text-sm text-muted-foreground hidden md:block">{user?.name?.split(' ')[0]}</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
