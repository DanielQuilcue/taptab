import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { AppShell } from '@/shared/components/layout/AppShell'
import { RevenueCard } from '../components/RevenueCard'
import { useAnalytics } from '../hooks/useAnalytics'
import { ChartSkeleton } from '@/shared/components/skeletons/AnalyticsSkeleton'
import { formatCurrency } from '@/shared/lib/utils'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const base = '#1c1c24'
const highlight = '#2a2a36'

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-xl text-xs">
      <p className="text-muted-foreground mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-foreground font-medium">{formatCurrency(p.value)}</p>
      ))}
    </div>
  )
}

export function AnalyticsPage() {
  const { data, isLoading } = useAnalytics()

  return (
    <AppShell title="Analytics Dashboard" searchPlaceholder="Search analytics...">
      <div className="p-6 space-y-6 overflow-y-auto h-full">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <RevenueCard
            title="Total Revenue"
            amount={data?.totalRevenue ?? 0}
            change={data?.revenueChange ?? 0}
            sparkData={data?.weeklyTrend.map((d) => d.revenue) ?? []}
            color="default"
            isLoading={isLoading}
          />
          <RevenueCard
            title="Operating Expenses"
            amount={data?.operatingExpenses ?? 0}
            change={data?.expensesChange ?? 0}
            sparkData={data?.weeklyTrend.map((d) => d.expenses) ?? []}
            color="blue"
            isLoading={isLoading}
          />
          <RevenueCard
            title="Net Profit"
            amount={data?.netProfit ?? 0}
            change={data?.profitChange ?? 0}
            sparkData={data?.weeklyTrend.map((d) => d.revenue - d.expenses) ?? []}
            color="green"
            isLoading={isLoading}
          />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Revenue Trends — takes 2/3 */}
          <div className="lg:col-span-2 rounded-lg border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Revenue Trends</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Daily performance across the current week</p>
              </div>
              <div className="flex gap-1.5">
                <button className="px-3 py-1 text-xs rounded-md bg-primary text-primary-foreground font-medium">
                  Weekly
                </button>
                <button className="px-3 py-1 text-xs rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors">
                  Monthly
                </button>
              </div>
            </div>

            {isLoading ? (
              <ChartSkeleton />
            ) : (
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={data?.weeklyTrend} barGap={4}>
                  <XAxis
                    dataKey="day"
                    tick={{ fontSize: 11, fill: 'hsl(240 5% 64.9%)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
                  <Bar dataKey="revenue" radius={[3, 3, 0, 0]} fill="hsl(0 0% 70%)" maxBarSize={36} />
                  <Bar dataKey="expenses" radius={[3, 3, 0, 0]} fill="hsl(0 0% 35%)" maxBarSize={36} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Top Selling */}
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="text-sm font-semibold text-foreground mb-4">Top Selling</h3>
            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton width={36} height={36} borderRadius={8} baseColor={base} highlightColor={highlight} />
                    <div className="flex-1">
                      <Skeleton height={13} baseColor={base} highlightColor={highlight} />
                      <Skeleton width={60} height={11} baseColor={base} highlightColor={highlight} className="mt-1" />
                    </div>
                    <Skeleton width={50} height={13} baseColor={base} highlightColor={highlight} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {data?.topItems.map((item, i) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-xs font-semibold text-muted-foreground shrink-0">
                      {i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.orders} orders</p>
                    </div>
                    <span className="text-sm font-semibold text-foreground shrink-0">
                      {formatCurrency(item.revenue)}
                    </span>
                  </div>
                ))}
                <button className="w-full mt-2 text-xs text-muted-foreground hover:text-foreground text-center py-1 transition-colors">
                  View Detailed Inventory →
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Table Turnover */}
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Table Turnover</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Average time per party by zone</p>
              </div>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="space-y-1.5">
                    <div className="flex justify-between">
                      <Skeleton width={80} height={13} baseColor={base} highlightColor={highlight} />
                      <Skeleton width={60} height={13} baseColor={base} highlightColor={highlight} />
                    </div>
                    <Skeleton height={6} baseColor={base} highlightColor={highlight} borderRadius={4} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {data?.zoneTurnover.map((zone) => (
                  <div key={zone.zone}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm text-foreground">{zone.zone}</span>
                      <span className="text-xs text-muted-foreground">{zone.avgMinutes} min avg</span>
                    </div>
                    <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-foreground/50 rounded-full"
                        style={{ width: `${Math.min((zone.avgMinutes / 120) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Staff Efficiency */}
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Staff Efficiency</h3>
                <p className="text-xs text-muted-foreground mt-0.5">Performance metrics per server</p>
              </div>
            </div>

            {isLoading ? (
              <div className="space-y-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex gap-3 py-2">
                    <Skeleton width={100} height={13} baseColor={base} highlightColor={highlight} />
                    <Skeleton width={40} height={13} baseColor={base} highlightColor={highlight} />
                    <Skeleton width={60} height={13} baseColor={base} highlightColor={highlight} />
                    <Skeleton width={40} height={13} baseColor={base} highlightColor={highlight} />
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-4 text-xs text-muted-foreground mb-2 pb-2 border-b border-border">
                  <span>Staff Name</span>
                  <span className="text-center">Tables</span>
                  <span className="text-center">Revenue</span>
                  <span className="text-center">Rating</span>
                </div>
                <div className="space-y-2">
                  {data?.staffEfficiency.map((staff) => (
                    <div key={staff.id} className="grid grid-cols-4 py-2 border-b border-border/50 last:border-0">
                      <span className="text-sm text-foreground">{staff.name}</span>
                      <span className="text-sm text-center text-muted-foreground">{staff.tables}</span>
                      <span className="text-sm text-center text-foreground">{formatCurrency(staff.revenue)}</span>
                      <span className="text-sm text-center text-emerald-400 font-medium">⭐ {staff.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
