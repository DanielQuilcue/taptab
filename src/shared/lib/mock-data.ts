import type {
  Table,
  MenuItem,
  Order,
  Zone,
  User,
  Analytics,
  StaffMember,
} from '@/shared/types'

export const mockUser: User = {
  id: 'u1',
  name: 'Admin Manager',
  email: 'manager@taptab.app',
  role: 'admin',
  staffId: 'TT-001',
}

export const mockZones: Zone[] = [
  { id: 'z1', name: 'Main Bar' },
  { id: 'z2', name: 'VIP Lounge' },
  { id: 'z3', name: 'Terrace' },
  { id: 'z4', name: 'Private Room' },
]

export const mockTables: Table[] = [
  { id: 't1', name: 'T-01', zoneId: 'z1', seats: 4, status: 'occupied', total: 184.5, guestCount: 4, openedAt: new Date(Date.now() - 42 * 60000).toISOString() },
  { id: 't2', name: 'T-02', zoneId: 'z1', seats: 4, status: 'available', total: 0, guestCount: 0 },
  { id: 't3', name: 'T-03', zoneId: 'z1', seats: 8, status: 'paying', total: 412.0, guestCount: 8, openedAt: new Date(Date.now() - 73 * 60000).toISOString() },
  { id: 't4', name: 'T-04', zoneId: 'z1', seats: 4, status: 'available', total: 0, guestCount: 0 },
  { id: 't5', name: 'T-05', zoneId: 'z1', seats: 4, status: 'available', total: 0, guestCount: 0 },
  { id: 't6', name: 'T-06', zoneId: 'z1', seats: 4, status: 'occupied', total: 68.25, guestCount: 2, openedAt: new Date(Date.now() - 18 * 60000).toISOString() },
  { id: 't7', name: 'T-07', zoneId: 'z1', seats: 2, status: 'available', total: 0, guestCount: 0 },
  { id: 't8', name: 'T-08', zoneId: 'z1', seats: 4, status: 'occupied', total: 210.4, guestCount: 3, openedAt: new Date(Date.now() - 55 * 60000).toISOString() },
  { id: 't9', name: 'T-09', zoneId: 'z1', seats: 4, status: 'available', total: 0, guestCount: 0 },
  { id: 't10', name: 'T-10', zoneId: 'z1', seats: 4, status: 'available', total: 0, guestCount: 0 },
  { id: 't11', name: 'V-01', zoneId: 'z2', seats: 6, status: 'occupied', total: 340.0, guestCount: 5, openedAt: new Date(Date.now() - 90 * 60000).toISOString() },
  { id: 't12', name: 'V-02', zoneId: 'z2', seats: 6, status: 'available', total: 0, guestCount: 0 },
  { id: 't13', name: 'TR-01', zoneId: 'z3', seats: 4, status: 'available', total: 0, guestCount: 0 },
  { id: 't14', name: 'TR-02', zoneId: 'z3', seats: 4, status: 'occupied', total: 95.5, guestCount: 2 },
  { id: 't15', name: 'PR-01', zoneId: 'z4', seats: 12, status: 'occupied', total: 890.0, guestCount: 10 },
]

export const mockMenu: MenuItem[] = [
  { id: 'm1', name: 'Old Fashioned', category: 'cocktails', price: 18.0, description: 'Bourbon, bitters, orange peel', available: true },
  { id: 'm2', name: 'Mezcal Paloma', category: 'cocktails', price: 16.0, description: 'Mezcal, grapefruit, lime, salt', available: true },
  { id: 'm3', name: 'Negroni', category: 'cocktails', price: 17.0, description: 'Gin, sweet vermouth, Campari', available: true },
  { id: 'm4', name: 'Whiskey Sour', category: 'cocktails', price: 15.0, description: 'Bourbon, lemon juice, simple syrup', available: true },
  { id: 'm5', name: 'Espresso Martini', category: 'cocktails', price: 17.0, description: 'Vodka, coffee liqueur, espresso', available: true },
  { id: 'm6', name: 'Hendrick\'s Gin', category: 'spirits', price: 14.0, description: '50ml, cucumber, tonic water', available: true },
  { id: 'm7', name: 'Johnnie Walker Black', category: 'spirits', price: 16.0, description: '50ml, rocks or neat', available: true },
  { id: 'm8', name: 'Patrón Silver', category: 'spirits', price: 15.0, description: '50ml, lime, salt', available: true },
  { id: 'm9', name: 'Stella Artois', category: 'beer', price: 8.0, description: '330ml bottle', available: true },
  { id: 'm10', name: 'Modelo Especial', category: 'beer', price: 8.5, description: '355ml bottle', available: true },
  { id: 'm11', name: 'Craft IPA', category: 'beer', price: 9.0, description: 'Local brew, 473ml', available: true },
  { id: 'm12', name: 'Malbec', category: 'wine', price: 12.0, description: 'Argentinian, glass 150ml', available: true },
  { id: 'm13', name: 'Sauvignon Blanc', category: 'wine', price: 11.0, description: 'New Zealand, glass 150ml', available: true },
  { id: 'm14', name: 'Sparkling Water', category: 'soft', price: 4.0, description: '500ml', available: true },
  { id: 'm15', name: 'Coke', category: 'soft', price: 4.5, description: 'Can 330ml', available: true },
  { id: 'm16', name: 'Truffle Fries', category: 'food', price: 14.0, description: 'With parmesan and truffle oil', available: true },
  { id: 'm17', name: 'Wagyu Sliders', category: 'food', price: 22.0, description: 'Mini burgers, 3 pieces', available: true },
  { id: 'm18', name: 'Charcuterie Board', category: 'food', price: 28.0, description: 'Cured meats, cheese, crackers', available: true },
]

export const mockOrders: Order[] = [
  {
    id: 'o1',
    tableId: 't1',
    tableName: 'T-01',
    items: [
      { menuItemId: 'm1', name: 'Old Fashioned', price: 18.0, quantity: 3 },
      { menuItemId: 'm9', name: 'Stella Artois', price: 8.0, quantity: 4 },
      { menuItemId: 'm16', name: 'Truffle Fries', price: 14.0, quantity: 2 },
    ],
    total: 134.0,
    status: 'open',
    createdAt: new Date(Date.now() - 42 * 60000).toISOString(),
    waiterId: 'u1',
  },
  {
    id: 'o3',
    tableId: 't3',
    tableName: 'T-03',
    items: [
      { menuItemId: 'm2', name: 'Mezcal Paloma', price: 16.0, quantity: 6 },
      { menuItemId: 'm17', name: 'Wagyu Sliders', price: 22.0, quantity: 4 },
      { menuItemId: 'm12', name: 'Malbec', price: 12.0, quantity: 8 },
    ],
    total: 312.0,
    status: 'paying',
    createdAt: new Date(Date.now() - 73 * 60000).toISOString(),
    waiterId: 'u1',
  },
]

export const mockAnalytics: Analytics = {
  totalRevenue: 42580.0,
  operatingExpenses: 18240.0,
  netProfit: 24340.0,
  revenueChange: 12.5,
  expensesChange: 4.2,
  profitChange: 18.1,
  weeklyTrend: [
    { day: 'Mon', revenue: 4200, expenses: 1800 },
    { day: 'Tue', revenue: 5100, expenses: 2100 },
    { day: 'Wed', revenue: 4800, expenses: 1950 },
    { day: 'Thu', revenue: 6400, expenses: 2600 },
    { day: 'Fri', revenue: 8900, expenses: 3500 },
    { day: 'Sat', revenue: 9200, expenses: 3800 },
    { day: 'Sun', revenue: 3980, expenses: 2490 },
  ],
  topItems: [
    { id: 'm1', name: 'Old Fashioned', orders: 88, revenue: 2056 },
    { id: 'm2', name: 'Mezcal Paloma', orders: 74, revenue: 1470 },
    { id: 'm16', name: 'Truffle Fries', orders: 67, revenue: 1044 },
    { id: 'm17', name: 'Wagyu Sliders', orders: 54, revenue: 1332 },
  ],
  zoneTurnover: [
    { zone: 'Main Bar', avgMinutes: 45 },
    { zone: 'Dining Room', avgMinutes: 78 },
    { zone: 'VIP Lounge', avgMinutes: 110 },
  ],
  staffEfficiency: [
    { id: 's1', name: 'Sarah Jenkins', role: 'staff', tables: 24, revenue: 1860, rating: 4.9 },
    { id: 's2', name: 'Marcus Chen', role: 'staff', tables: 19, revenue: 1620, rating: 4.7 },
    { id: 's3', name: 'Elena Rodriguez', role: 'staff', tables: 22, revenue: 1690, rating: 4.8 },
  ] as StaffMember[],
}
