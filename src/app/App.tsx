import { Switch, Route, Redirect } from 'wouter'
import { Providers } from './providers'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { TablesPage } from '@/features/tables/pages/TablesPage'
import { CommandPage } from '@/features/orders/pages/CommandPage'
import { AnalyticsPage } from '@/features/analytics/pages/AnalyticsPage'
import { InventoryPage } from '@/features/inventory/pages/InventoryPage'
import { StaffPage } from '@/features/staff/pages/StaffPage'
import { useAuthStore } from '@/features/auth/store/authStore'

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { isAuthenticated } = useAuthStore()
  if (!isAuthenticated) return <Redirect to="/login" />
  return <Component />
}

function AppRoutes() {
  const { isAuthenticated } = useAuthStore()

  return (
    <Switch>
      <Route path="/login">
        {isAuthenticated ? <Redirect to="/tables" /> : <LoginPage />}
      </Route>

      <Route path="/tables">
        <ProtectedRoute component={TablesPage} />
      </Route>

      <Route path="/tables/:id">
        <ProtectedRoute component={CommandPage} />
      </Route>

      <Route path="/analytics">
        <ProtectedRoute component={AnalyticsPage} />
      </Route>

      <Route path="/inventory">
        <ProtectedRoute component={InventoryPage} />
      </Route>

      <Route path="/staff">
        <ProtectedRoute component={StaffPage} />
      </Route>

      <Route path="/">
        {isAuthenticated ? <Redirect to="/tables" /> : <Redirect to="/login" />}
      </Route>

      {/* Fallback */}
      <Route>
        {isAuthenticated ? <Redirect to="/tables" /> : <Redirect to="/login" />}
      </Route>
    </Switch>
  )
}

export function App() {
  return (
    <Providers>
      <AppRoutes />
    </Providers>
  )
}
