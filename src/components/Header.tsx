import { Link } from '@tanstack/react-router'
import { Menu, Search, ShieldCheck } from 'lucide-react'

export default function Header() {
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
              className="block h-12 w-auto shrink-0 sm:h-14"
            />
          </Link>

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
        </div>

        <div className="mt-4 inline-flex flex-wrap items-center gap-1 rounded-full bg-mist p-1 text-sm font-semibold text-ink">
          <Link
            to="/"
            className="nav-pill"
            activeProps={{ className: 'nav-pill is-active' }}
          >
            Home
          </Link>
          <Link
            to="/dashboard"
            className="nav-pill"
            activeProps={{ className: 'nav-pill is-active' }}
          >
            Dashboard
          </Link>
          <Link
            to="/about"
            className="nav-pill"
            activeProps={{ className: 'nav-pill is-active' }}
          >
            How it works
          </Link>
          <Link to="/signup" className="nav-pill">
            Sign up
          </Link>
          <Link to="/login" className="nav-pill">
            Log in
          </Link>
          <button className="ml-auto grid size-10 place-items-center rounded-full border border-line bg-white text-ink lg:hidden">
            <Menu size={20} />
          </button>
        </div>
      </nav>
    </header>
  )
}
