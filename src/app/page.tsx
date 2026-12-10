import { LiveClock } from "@/components/live-clock"
import { AgentCard } from "@/components/agent-card"
import { FeedItem } from "@/components/feed-item"
import { MetricCard } from "@/components/metric-card"
import { StoreTable } from "@/components/store-table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { activeTaskCount, agents, businessData, change, feedItems, memories, pct, usd } from "@/lib/data"

const { january: jan, december: dec, anchorAccount, growthAccount, revenueBreakdown } = businessData
const revenueChange = change(jan.revenue, dec.revenue)
const profitGrowth = change(jan.grossProfit, dec.grossProfit)

export default function Dashboard() {
  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, Alex 👋</h2>
          <p className="text-slate-500">
            January: {usd(jan.netOperatingIncome)} net profit, {pct(profitGrowth)} gross profit growth • {activeTaskCount} active tasks today
          </p>
        </div>
        <LiveClock />
      </div>

      {/* Live Agent Status + Activity Feed */}
      <div className="grid grid-cols-[250px_1fr_300px] gap-5 mb-8">
        {/* Left: Active Agents */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-sm uppercase tracking-wider">🤖 Active Agents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {agents.map((agent) => (
              <AgentCard
                key={agent.id}
                name={agent.name}
                status={agent.status as "active" | "working" | "idle"}
                task={agent.task}
                tokens={agent.tokens}
                cost={agent.cost}
                successRate={agent.successRate}
                lastActive={agent.lastActive}
              />
            ))}
          </CardContent>
        </Card>

        {/* Center: Quick Stats */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-sm uppercase tracking-wider">⚡ Today&apos;s Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-xs text-slate-500 mb-1">Tasks Completed</p>
                <p className="text-2xl font-bold text-green-500">12</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Active Agents</p>
                <p className="text-2xl font-bold text-blue-500">4</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Queued Tasks</p>
                <p className="text-2xl font-bold text-amber-500">15</p>
              </div>
            </div>
            <div className="pt-5 border-t border-slate-200">
              <h4 className="text-xs font-semibold text-slate-500 mb-3">CURRENT FOCUS</h4>
              <div className="bg-blue-50 p-3 rounded-md border-l-[3px] border-blue-500">
                <p className="text-sm font-semibold text-blue-800 mb-1">Revenue Intelligence Agent</p>
                <p className="text-xs text-slate-600">
                  Reconciling Harbor wire confirmations against bank deposits (Week 12)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right: Live Activity Feed */}
        <Card className="max-h-[400px] overflow-y-auto">
          <CardHeader className="pb-4">
            <CardTitle className="text-sm uppercase tracking-wider">📡 Live Feed</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {feedItems.map((item, idx) => (
              <FeedItem
                key={idx}
                agent={item.agent}
                message={item.message}
                time={item.time}
                type={item.type as "success" | "info" | "warning" | "neutral"}
              />
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        <MetricCard
          label="Monthly Revenue (Jan)"
          value={usd(jan.revenue)}
          change={`${pct(revenueChange)} vs Dec (${usd(dec.revenue)})`}
          changeType={revenueChange >= 0 ? "up" : "down"}
        />
        <MetricCard
          label="Net Operating Income"
          value={usd(jan.netOperatingIncome)}
          change={`${jan.netOperatingIncome > 0 ? "Profitable" : "Loss"} (vs ${usd(dec.netOperatingIncome)} Dec)`}
          changeType={jan.netOperatingIncome > dec.netOperatingIncome ? "up" : "down"}
        />
        <MetricCard
          label="Gross Profit (Jan)"
          value={usd(jan.grossProfit)}
          change={`${pct(profitGrowth)} vs Dec (${usd(dec.grossProfit)})`}
          changeType={profitGrowth >= 0 ? "up" : "down"}
        />
        <MetricCard
          label="Anchor Retail (Jan) 🟢"
          value={usd(anchorAccount.monthlyRevenue)}
          subtext={`${revenueBreakdown.anchorAccount.percentage}% of revenue`}
          changeType="up"
        />
      </div>

      {/* Second Row Metrics */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        <MetricCard
          label="Harbor Foods 🟢 Reconciled"
          value={`${usd(growthAccount.monthlyRunRate)}/mo`}
          subtext={`✅ ${growthAccount.paymentReliability}% payment reliability`}
          accentColor="green"
        />
        <MetricCard
          label="Account Health: Harbor"
          value="💪 Strong"
          subtext={`Payment ${growthAccount.paymentReliability}% ✅ | Volume ↑`}
          accentColor="amber"
        />
        <MetricCard
          label="Account Health: Anchor"
          value="📈 Stable"
          subtext={`Volume → Steady | ${anchorAccount.stores} stores`}
          accentColor="amber"
        />
      </div>

      {/* Memory Items */}
      <div className="space-y-3 mb-8">
        {memories.map((memory) => (
          <Card key={memory.id} className="cursor-pointer hover:translate-x-1 transition-transform">
            <CardContent className="p-5">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-slate-900">{memory.title}</h3>
                <span className="text-xs text-slate-500">{memory.date}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{memory.content}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Store Performance Table */}
      <StoreTable />
    </div>
  )
}
