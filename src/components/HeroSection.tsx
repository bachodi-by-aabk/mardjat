import { motion } from 'framer-motion'
import {
  Play,
  ChevronDown,
  ChevronRight,
  Search,
  Bell,
  Home,
  ListTodo,
  ArrowRightLeft,
  Wallet,
  CreditCard,
  TrendingUp,
  Landmark,
  Check,
  Plus,
  MoreHorizontal,
} from 'lucide-react'
import { Button } from './ui/Button'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_015952_e1deeb12-8fb7-4071-a42a-60779fc64ab6.mp4'

const SIDEBAR_ITEMS = [
  { icon: Home, label: 'Home', active: true },
  { icon: ListTodo, label: 'Tasks', badge: '10' },
  { icon: ArrowRightLeft, label: 'Transactions' },
  { icon: Wallet, label: 'Payments', chevron: true },
  { icon: CreditCard, label: 'Cards' },
  { icon: TrendingUp, label: 'Capital' },
  { icon: Landmark, label: 'Accounts', chevron: true },
]

const WORKFLOW_ITEMS = ['Trake rutes', 'Payments', 'Notifications', 'Settings']

const ACTION_BUTTONS = [
  'Send',
  'Request',
  'Transfer',
  'Deposit',
  'Pay Bill',
  'Create Invoice',
]

const ACCOUNTS = [
  { name: 'Credit', amount: '$98,125.50' },
  { name: 'Treasury', amount: '$6,750,200.00' },
  { name: 'Operations', amount: '$1,592,864.82' },
]

const TRANSACTIONS = [
  {
    date: 'Mar 15',
    desc: 'AWS',
    amount: '-$5,200',
    status: 'Pending',
    statusClass: 'text-amber-600 bg-amber-50',
    amountClass: 'text-foreground',
  },
  {
    date: 'Mar 14',
    desc: 'Client Payment',
    amount: '+$125,000',
    status: 'Completed',
    statusClass: 'text-green-600 bg-green-50',
    amountClass: 'text-green-600',
  },
  {
    date: 'Mar 14',
    desc: 'Payroll',
    amount: '-$85,450',
    status: 'Completed',
    statusClass: 'text-green-600 bg-green-50',
    amountClass: 'text-foreground',
  },
  {
    date: 'Mar 13',
    desc: 'Office Supplies',
    amount: '-$1,200',
    status: 'Completed',
    statusClass: 'text-green-600 bg-green-50',
    amountClass: 'text-foreground',
  },
]

const CHART_LINE =
  'M 0,65 C 20,60 30,50 50,45 C 60,42 70,57 80,55 C 95,53 110,35 130,30 C 150,25 175,18 200,15'

const CHART_AREA =
  'M 0,65 C 20,60 30,50 50,45 C 60,42 70,57 80,55 C 95,53 110,35 130,30 C 150,25 175,18 200,15 L 200,80 L 0,80 Z'

const ACCENT_COLOR = 'hsl(239, 84%, 67%)'

function DashboardTopBar() {
  return (
    <div className="flex items-center justify-between px-3 py-2.5 border-b border-border bg-background">
      <div className="flex items-center gap-2">
        <div className="h-6 w-6 rounded-md bg-foreground flex items-center justify-center text-primary-foreground text-[10px] font-semibold shrink-0">
          N
        </div>
        <span className="text-[11px] font-semibold text-foreground">Nexora</span>
        <ChevronDown className="h-3 w-3 text-muted-foreground" />
      </div>

      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary text-muted-foreground text-[11px]">
        <Search className="h-3 w-3 shrink-0" />
        <span>Search</span>
        <span className="ml-6 text-[10px] border border-border rounded px-1 py-0.5 leading-none">
          ⌘K
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button className="text-[11px] font-medium text-foreground hover:text-foreground/80">
          Move Money
        </button>
        <Bell className="h-3.5 w-3.5 text-muted-foreground" />
        <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center text-[9px] font-semibold text-accent-foreground shrink-0">
          JB
        </div>
      </div>
    </div>
  )
}

function DashboardSidebar() {
  return (
    <div className="w-40 shrink-0 border-r border-border py-2 text-[11px] overflow-hidden">
      {SIDEBAR_ITEMS.map((item) => (
        <div
          key={item.label}
          className={`flex items-center gap-2 px-2 py-1.5 mx-2 rounded-md ${
            item.active
              ? 'bg-secondary text-foreground font-medium'
              : 'text-muted-foreground'
          }`}
        >
          <item.icon className="h-3 w-3 shrink-0" />
          <span className="flex-1 truncate">{item.label}</span>
          {item.badge && (
            <span className="text-[9px] bg-foreground text-primary-foreground rounded-full px-1.5 py-0.5 leading-none">
              {item.badge}
            </span>
          )}
          {item.chevron && <ChevronRight className="h-3 w-3 shrink-0" />}
        </div>
      ))}

      <div className="mt-3 mx-2 px-2 pt-3 border-t border-border">
        <p className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
          Workflows
        </p>
        {WORKFLOW_ITEMS.map((item) => (
          <div
            key={item}
            className="py-1.5 text-muted-foreground text-[11px] truncate"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  )
}

function BalanceCard() {
  return (
    <div className="flex-1 basis-0 bg-background rounded-xl p-3 min-w-0">
      <div className="flex items-center gap-1.5 mb-1">
        <span className="text-[11px] font-medium text-foreground">
          Mercury Balance
        </span>
        <Check className="h-3 w-3 text-green-500 shrink-0" />
      </div>

      <div className="mb-2 leading-none">
        <span className="text-base font-semibold text-foreground">$8,450,190</span>
        <span className="text-xs text-muted-foreground">.32</span>
      </div>

      <div className="flex items-center gap-4 mb-3">
        <span className="text-[10px] text-muted-foreground">Last 30 Days</span>
        <span className="text-[10px] font-medium text-green-600">+$1.8M</span>
        <span className="text-[10px] font-medium text-red-500">-$900K</span>
      </div>

      <svg
        className="w-full"
        height="80"
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              style={{ stopColor: ACCENT_COLOR, stopOpacity: 0.15 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: ACCENT_COLOR, stopOpacity: 0 }}
            />
          </linearGradient>
        </defs>
        <path d={CHART_AREA} fill="url(#chartGradient)" />
        <path
          d={CHART_LINE}
          fill="none"
          stroke={ACCENT_COLOR}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

function AccountsCard() {
  return (
    <div className="flex-1 basis-0 bg-background rounded-xl p-3 min-w-0">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[11px] font-medium text-foreground">Accounts</span>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Plus className="h-3 w-3" />
          <MoreHorizontal className="h-3 w-3" />
        </div>
      </div>

      {ACCOUNTS.map((account) => (
        <div
          key={account.name}
          className="flex items-center justify-between py-3 text-xs"
        >
          <span className="text-muted-foreground">{account.name}</span>
          <span className="text-foreground font-medium tabular-nums">
            {account.amount}
          </span>
        </div>
      ))}
    </div>
  )
}

function TransactionsTable() {
  return (
    <div className="bg-background rounded-xl p-3">
      <p className="text-[11px] font-semibold text-foreground mb-2">
        Recent Transactions
      </p>
      <table className="w-full text-[10px]">
        <thead>
          <tr className="text-muted-foreground border-b border-border">
            <th className="text-left pb-2 font-medium">Date</th>
            <th className="text-left pb-2 font-medium">Description</th>
            <th className="text-right pb-2 font-medium">Amount</th>
            <th className="text-right pb-2 font-medium">Status</th>
          </tr>
        </thead>
        <tbody>
          {TRANSACTIONS.map((tx, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              <td className="py-2 text-muted-foreground tabular-nums">{tx.date}</td>
              <td className="py-2 text-foreground">{tx.desc}</td>
              <td className={`py-2 text-right font-medium tabular-nums ${tx.amountClass}`}>
                {tx.amount}
              </td>
              <td className="py-2 text-right">
                <span
                  className={`inline-block px-1.5 py-0.5 rounded-full text-[9px] font-medium ${tx.statusClass}`}
                >
                  {tx.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function DashboardMainContent() {
  return (
    <div className="flex-1 p-4 overflow-hidden flex flex-col gap-3 min-w-0" style={{ background: 'hsl(var(--secondary) / 0.3)' }}>
      <p className="text-sm font-semibold text-foreground">Welcome, Jane</p>

      <div className="flex items-center gap-2 flex-wrap">
        {ACTION_BUTTONS.map((action, i) => (
          <button
            key={action}
            className={`rounded-full px-3 py-1 text-[10px] font-medium ${
              i === 0
                ? 'bg-accent text-accent-foreground'
                : 'bg-background text-foreground border border-border'
            }`}
          >
            {action}
          </button>
        ))}
        <button className="text-[10px] text-muted-foreground ml-1">
          Customize
        </button>
      </div>

      <div className="flex gap-3">
        <BalanceCard />
        <AccountsCard />
      </div>

      <TransactionsTable />
    </div>
  )
}

function DashboardPreview() {
  return (
    <div
      className="rounded-2xl overflow-hidden p-3 md:p-4"
      style={{
        background: 'rgba(255, 255, 255, 0.4)',
        border: '1px solid rgba(255, 255, 255, 0.5)',
        boxShadow: 'var(--shadow-dashboard)',
      }}
    >
      <div className="bg-background rounded-xl overflow-hidden select-none pointer-events-none">
        <DashboardTopBar />
        <div className="flex" style={{ height: '380px' }}>
          <DashboardSidebar />
          <DashboardMainContent />
        </div>
      </div>
    </div>
  )
}

export default function HeroSection() {
  return (
    <section className="relative flex-1 flex flex-col items-center overflow-hidden">
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative z-10 flex flex-col items-center w-full px-6 pt-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-sm text-muted-foreground font-body mb-6"
        >
          Now with GPT-5 support ✨
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center font-display text-5xl md:text-6xl lg:text-[5rem] leading-[0.95] tracking-tight text-foreground max-w-xl m-0"
        >
          The Future of{' '}
          <em style={{ fontStyle: 'italic' }}>Smarter</em>{' '}
          Automation
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-center text-base md:text-lg text-muted-foreground max-w-[650px] leading-relaxed font-body"
        >
          Automate your busywork with intelligent agents that learn, adapt, and
          execute—so your team can focus on what matters most.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-5 flex items-center gap-3"
        >
          <Button className="rounded-full px-6 py-5 text-sm font-medium font-body">
            Book a demo
          </Button>

          <Button
            variant="ghost"
            className="h-11 w-11 rounded-full border-0 bg-background hover:bg-background/80 p-0"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
            aria-label="Play video"
          >
            <Play className="h-4 w-4 fill-foreground text-foreground" />
          </Button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 w-full max-w-5xl"
        >
          <DashboardPreview />
        </motion.div>
      </div>
    </section>
  )
}
