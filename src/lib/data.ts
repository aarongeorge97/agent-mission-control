// All data in this file is SYNTHETIC. "Northwind Provisions" and everyone and
// everything named below are fictional. Replace this module with real sources
// (the API routes under src/app/api read from here).
export const businessData = {
  growthAccount: {
    monthlyRunRate: 27000,
    standardRate: 80,
    premiumRate: 95,
    paymentReliability: 100,
    loiTarget: 100,
    freightSavings: 50.0,
  },

  anchorAccount: {
    weeklyRunRate: 9000,
    stores: 9,
    activeUsers: 300,
    monthlyRevenue: 36000,
  },

  january: {
    revenue: 90000,
    netOperatingIncome: 12000,
    grossProfit: 30000,
    grossProfitMargin: 33.3,
    profitGrowth: 20,
  },

  // Synthetic prior-month figures so the dashboard can show month-over-month change.
  december: {
    revenue: 95000,
    netOperatingIncome: -8000,
    grossProfit: 24000,
  },

  stores: [
    { code: '101', location: 'Springfield, IL', type: 'Performing', weeklyRevenue: 1400, avg3Month: 1380, users: 40, velocity: 'Stabilization & upselling', status: 'ANCHOR' },
    { code: '102', location: 'Riverton, WY', type: 'Growth Opp', weeklyRevenue: 1300, avg3Month: 1280, users: 38, velocity: 'High-signal reactivation', status: 'REACTIVATE' },
    { code: '103', location: 'Lakeside, OR', type: 'Growth Opp', weeklyRevenue: 1200, avg3Month: 1180, users: 36, velocity: 'Local marketing test', status: 'OPTIMIZE' },
    { code: '104', location: 'Fairview, TN', type: 'Growth Opp', weeklyRevenue: 1100, avg3Month: 1080, users: 35, velocity: 'Cashier incentive pilot', status: 'PILOT' },
    { code: '105', location: 'Oakdale, CA', type: 'Growth Opp', weeklyRevenue: 1000, avg3Month: 980, users: 34, velocity: 'Cross-promo with 101', status: 'GROWING' },
    { code: '106', location: 'Maple Heights, IL', type: 'Regional satellite', weeklyRevenue: 900, avg3Month: 880, users: 33, velocity: 'Watch seasonal dip', status: 'WATCH' },
    { code: '107', location: 'Hillcrest, TX', type: 'Growth Opp', weeklyRevenue: 800, avg3Month: 780, users: 31, velocity: 'Declining, needs review', status: 'URGENT' },
    { code: '108', location: 'Stonebridge, VT', type: 'Regional satellite', weeklyRevenue: 700, avg3Month: 680, users: 29, velocity: 'Low volume', status: 'DEPRIORITIZE' },
    { code: '109', location: 'Eastport, ME', type: 'Growth Opp', weeklyRevenue: 600, avg3Month: 580, users: 24, velocity: 'Steady growth', status: 'STABLE' },
  ],

  revenueBreakdown: {
    anchorAccount: { amount: 36000, percentage: 40 },
    growthAccount: { amount: 27000, percentage: 30 },
    servicesAccount: { amount: 18000, percentage: 20 },
    others: { amount: 9000, percentage: 10 },
  }
}

export const agents = [
  { id: 'orchestrator', name: 'Orchestrator', status: 'active', task: 'Mission control orchestration', tokens: 120000, cost: 0.48, successRate: 96 },
  { id: 'revenue-intel', name: 'Revenue Intel', status: 'working', task: 'Reconciling weekly invoices', tokens: 14000, cost: 0.07, successRate: 100 },
  { id: 'email-monitor', name: 'Email Monitor', status: 'working', task: 'Parsing order confirmations', tokens: 8000, cost: 0.05, successRate: 94 },
  { id: 'fleet-ops', name: 'Fleet Ops', status: 'idle', task: 'Standby mode', lastActive: '45m ago' },
  { id: 'growth-pipeline', name: 'Growth Pipeline', status: 'working', task: 'Scoring warm leads', tokens: 6000, cost: 0.03, successRate: 100 },
]

export const feedItems = [
  { agent: 'Revenue Intel', message: 'Matched invoice INV-1042 to bank deposit', time: '2 min ago', type: 'success' },
  { agent: 'Email Monitor', message: 'Parsed 3 order confirmations from Anchor Retail', time: '5 min ago', type: 'info' },
  { agent: 'Growth Pipeline', message: 'Scored 2 new warm leads (Example Pickles, Sample Produce)', time: '12 min ago', type: 'warning' },
  { agent: 'Email Monitor', message: 'Detected new order: Springfield store, $400.00', time: '18 min ago', type: 'info' },
  { agent: 'Orchestrator', message: 'Refreshed dashboard with latest reconciled data', time: '25 min ago', type: 'success' },
  { agent: 'Compliance', message: 'All temperature logs verified ✅', time: '32 min ago', type: 'neutral' },
]

export const tasks = {
  backlog: [
    { id: 1, title: 'Rate Analysis', description: 'Review Q1 pricing strategy', priority: 'medium', date: 'Jan 28' },
    { id: 2, title: 'Driver Onboarding', description: 'Process 3 new driver applications', priority: 'low', date: 'Jan 29' },
  ],
  todo: [
    { id: 3, title: 'Invoice Reconciliation', description: 'Match weekly invoices to deposits', priority: 'high', date: 'Today' },
    { id: 4, title: 'Hillcrest Store Review', description: 'Address declining performance', priority: 'urgent', date: 'Today' },
  ],
  inProgress: [
    { id: 5, title: 'Driver Pay Run', description: 'Processing this week\'s payments', priority: 'high', date: 'Today', timeBlock: '3:30-8:30pm' },
    { id: 6, title: 'Lead Scoring', description: 'Ranking warm leads from pipeline', priority: 'medium', date: 'Today' },
  ],
  done: [
    { id: 7, title: 'January Report', description: 'Finalized monthly performance report', priority: 'high', date: 'Yesterday' },
    { id: 8, title: 'Weekly Invoice', description: 'Sent Week 12 invoice', priority: 'medium', date: 'Yesterday' },
  ],
}

export const memories = [
  { id: 1, title: '📊 January Performance', date: 'Reconciled', content: 'Revenue: $90,000 | Gross Profit: $30,000 (33.3%) | Breakdown: Anchor Retail 40%, Harbor Foods 30%, services 20%, other 10%.' },
  { id: 2, title: '⏰ Driver Pay Run: Today 3:30-8:30pm', date: 'Time Block: 5 hours', content: 'Scheduled time block for processing the weekly driver pay run. Follow-up with Sam also scheduled in this window.' },
  { id: 3, title: '💼 Weekly Priorities', date: 'General • 3 items', content: 'Finance sync, vendor terms review, new-lead follow-ups requiring attention.' },
  { id: 4, title: '🎯 Program Allocations', date: 'Finance • Multiple items', content: 'Two program allocations and follow-up tasks pending.' },
  { id: 5, title: '👥 Client Meetings', date: 'Scheduled', content: 'Three client check-ins on the calendar this week.' },
]

export const contacts = [
  { id: 1, name: 'Pat Example', role: 'Anchor Retail Contact', company: 'Anchor Retail', email: 'pat@anchor.example', phone: '(555) 010-0001', status: 'active' },
  { id: 2, name: 'Morgan Ellis', role: 'Account Manager', company: 'Harbor Foods', email: 'morgan@harbor.example', phone: '(555) 010-0002', status: 'active' },
  { id: 3, name: 'Jordan Lee', role: 'Finance Director', company: 'Northwind', email: 'jordan@northwind.example', phone: '(555) 010-0003', status: 'active' },
  { id: 4, name: 'Dana Fox', role: 'Regional Rep', company: 'Anchor Retail', email: 'dana@anchor.example', phone: '(555) 010-0004', status: 'warning' },
  { id: 5, name: 'Taylor Brooks', role: 'Operations', company: 'Northwind Services', email: 'taylor@services.example', phone: '(555) 010-0005', status: 'active' },
]

export const pipeline = [
  { id: 1, company: 'Example Pickles', stage: 'warm', value: 5000, probability: 60, contact: 'Dave Example', lastTouch: '2 days ago' },
  { id: 2, company: 'Sample Produce', stage: 'warm', value: 8000, probability: 45, contact: 'Maria Sample', lastTouch: '3 days ago' },
  { id: 3, company: 'Metro Demo Foods', stage: 'qualified', value: 15000, probability: 75, contact: 'Tom Demo', lastTouch: '1 week ago' },
  { id: 4, company: 'Lakeshore Catering', stage: 'proposal', value: 12000, probability: 80, contact: 'Riley Shaw', lastTouch: 'Yesterday' },
  { id: 5, company: 'Fresh Market Demo', stage: 'negotiation', value: 20000, probability: 90, contact: 'James Demo', lastTouch: 'Today' },
]

// ---- derived values and formatters: the dashboard computes from the data above, never hardcodes a figure ----
export const usd = (n: number) => (n < 0 ? '-' : '') + '$' + Math.abs(Math.round(n)).toLocaleString('en-US')
export const pct = (n: number) => (n >= 0 ? '+' : '') + n.toFixed(1).replace(/\.0$/, '') + '%'
export const change = (now: number, before: number) => ((now - before) / Math.abs(before)) * 100
export const activeTaskCount = tasks.todo.length + tasks.inProgress.length
