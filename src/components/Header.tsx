import { Link } from '@tanstack/react-router'
import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'

const NAV_LINKS = [
  { to: '/', label: 'Home', exact: true },
  { to: '/dashboard', label: 'Dashboard', exact: false },
  { to: '/about', label: 'How it works', exact: false },
  { to: '/signup', label: 'Sign up', exact: false },
  { to: '/login', label: 'Log in', exact: false },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 px-4 backdrop-blur-xl">
      <nav className="page-wrap py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center text-ink no-underline"
          >
            <img
              src="/logo/logo-header-h120.png"
              alt="MedLink"
              className="block h-11 w-auto shrink-0 sm:h-14"
            />
          </Link>

          {/* Desktop right links */}
          <div className="hidden items-center gap-3 text-sm font-medium text-muted lg:flex">
            <span>Support</span>
            <span>Partner help</span>
            <Link to="/login" className="text-ink no-underline">
              Sign in
            </Link>
            <button className="inline-flex h-10 items-center gap-2 rounded-md border border-line bg-white px-4 text-sm font-semibold text-ink">
              <Search size={16} />
              Search
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-ink lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Desktop pill nav */}
        <div className="mt-4 hidden flex-wrap items-center gap-1 rounded-full bg-mist p-1 text-sm font-semibold text-ink lg:inline-flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="nav-pill"
              activeOptions={{ exact: link.exact }}
              activeProps={{ className: 'nav-pill is-active' }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu */}
        {open ? (
          <div className="mt-3 grid gap-1 rounded-2xl border border-line bg-white p-2 shadow-soft lg:hidden">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: link.exact }}
                className="rounded-lg px-4 py-2.5 text-sm font-semibold no-underline"
                inactiveProps={{ className: 'text-ink hover:bg-canvas' }}
                activeProps={{ className: 'bg-primary text-white' }}
              >
                {link.label}
              </Link>
            ))}

            <div className="my-1 border-t border-line" />

            <div className="flex items-center gap-4 px-4 py-1 text-sm font-medium text-muted">
              <span>Support</span>
              <span>Partner help</span>
            </div>
            <button className="m-1 inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-line bg-white text-sm font-semibold text-ink">
              <Search size={16} />
              Search
            </button>
          </div>
        ) : null}
      </nav>
    </header>
  )
}
