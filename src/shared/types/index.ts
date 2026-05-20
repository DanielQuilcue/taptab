export type TableStatus = 'available' | 'occupied' | 'paying'
export type UserRole = 'admin' | 'staff'
export type OrderStatus = 'open' | 'paying' | 'closed'
export type MenuCategory = 'spirits' | 'cocktails' | 'beer' | 'wine' | 'soft' | 'food'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  staffId: string
}

export interface Zone {
  id: string
  name: string
}

export interface Table {
  id: string
  name: string
  zoneId: string
  seats: number
  status: TableStatus
  total: number
  guestCount: number
  waiterId?: string
  openedAt?: string
}

export interface MenuItem {
  id: string
  name: string
  category: MenuCategory
  price: number
  description: string
  available: boolean
}

export interface OrderItem {
  menuItemId: string
  name: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  tableId: string
  tableName: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
  waiterId: string
}

export interface StaffMember {
  id: string
  name: string
  role: UserRole
  tables: number
  revenue: number
  rating: number
}

export interface AnalyticsDay {
  day: string
  revenue: number
  expenses: number
}

export interface TopItem {
  id: string
  name: string
  orders: number
  revenue: number
}

export interface ZoneTurnover {
  zone: string
  avgMinutes: number
}

export interface Analytics {
  totalRevenue: number
  operatingExpenses: number
  netProfit: number
  revenueChange: number
  expensesChange: number
  profitChange: number
  weeklyTrend: AnalyticsDay[]
  topItems: TopItem[]
  zoneTurnover: ZoneTurnover[]
  staffEfficiency: StaffMember[]
}

export interface LoginCredentials {
  email: string
  password: string
}
