import { Link, useNavigate } from '@tanstack/react-router'
import {
  Activity,
  Ambulance,
  Building2,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
} from 'lucide-react'
import {
  useEffect,
  useState,
  type ComponentType,
  type ReactNode,
} from 'react'

import { useDashboardData } from '#/lib/useDashboardData'
import { clearSession, getSession, type MedLinkSession } from '#/lib/session'

type NavItem = {
  label: string
  icon: ComponentType<{ size?: number }>
  to: string
  badge?: number
  exact?: boolean
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [session, setSession] = useState<MedLinkSession | null>(null)
  const { referrals, facilities, dispatches } = useDashboardData()

  useEffect(() => {
    setSession(getSession())
  }, [])

  const navItems: NavItem[] = [
    { label: 'Overview', icon: LayoutDashboard, to: '/dashboard', exact: true },
    { label: 'Referrals', icon: ClipboardList, to: '/dashboard/referrals', badge: referrals.length },
    { label: 'Facilities', icon: Building2, to: '/dashboard/facilities', badge: facilities.length },
    { label: 'Dispatch', icon: Ambulance, to: '/dashboard/dispatch', badge: dispatches.length },
    { label: 'Sync', icon: RefreshCw, to: '/dashboard/sync' },
    { label: 'Operations', icon: Activity, to: '/dashboard/operations' },
  ]

  const firstName = session?.fullName?.split(' ')[0] ?? 'there'

  function signOut() {
    clearSession()
    setSession(null)
    navigate({ to: '/' })
  }

  return (
    <div className="flex min-h-screen bg-canvas text-ink">
      {/* Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-line bg-white lg:flex">
        <div className="px-5 py-6">
          <Link to="/" className="inline-block no-underline">
            <img src="/logo/logo-header-h120.png" alt="MedLink" className="h-12 w-auto" />
          </Link>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact ?? false }}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold no-underline"
                inactiveProps={{
                  className: 'text-muted hover:bg-canvas hover:text-ink',
                }}
                activeProps={{ className: 'bg-primary text-white' }}
              >
                <Icon size={19} />
                <span className="flex-1">{item.label}</span>
                {item.badge ? <NavBadge count={item.badge} /> : null}
              </Link>
            )
          })}

          <div className="my-3 border-t border-line" />

          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-muted hover:bg-canvas hover:text-ink">
            <Settings size={19} />
            <span className="flex-1 text-left">Settings</span>
          </button>
        </nav>

        <div className="border-t border-line p-3">
          <div className="flex items-center gap-3 rounded-lg px-2 py-2">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-white">
              {firstName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 flex-1">
              <p className="m-0 truncate text-sm font-bold text-ink">
                {session?.fullName ?? 'Guest'}
              </p>
              <p className="m-0 truncate text-xs text-muted">
                {session?.organization ?? 'Not signed in'}
              </p>
            </div>
            <button
              onClick={signOut}
              aria-label="Sign out"
              className="grid size-8 shrink-0 place-items-center rounded-md text-muted hover:bg-canvas hover:text-danger"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur">
          <div className="flex items-center gap-4 px-5 py-4 sm:px-8">
            <Link to="/" className="lg:hidden">
              <img src="/logo/logo-header-h60.png" alt="MedLink" className="h-8 w-auto" />
            </Link>

            <div className="mx-auto hidden max-w-md flex-1 items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2.5 text-muted md:flex">
              <Sparkles size={17} className="text-primary" />
              <input
                placeholder="Ask MedLink AI anything…"
                className="w-full border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
              <Search size={16} />
            </div>

            <Link
              to="/dashboard/referrals"
              className="ml-auto inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white no-underline hover:bg-ink md:ml-0"
            >
              <Plus size={17} />
              <span className="hidden sm:inline">New referral</span>
            </Link>
          </div>

          {/* Mobile nav */}
          <div className="hide-scrollbar flex gap-1 overflow-x-auto border-t border-line px-4 py-2 lg:hidden">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact ?? false }}
                className="shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold no-underline"
                inactiveProps={{ className: 'text-muted' }}
                activeProps={{ className: 'bg-primary text-white' }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </header>

        <main className="flex-1 space-y-8 px-5 py-6 sm:px-8">{children}</main>
      </div>
    </div>
  )
}

function NavBadge({ count }: { count: number }) {
  return (
    <span className="rounded-full bg-mint px-2 py-0.5 text-xs font-bold text-primary">
      {count}
    </span>
  )
}
