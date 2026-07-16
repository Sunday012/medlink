export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-ink px-4 py-10 text-white">
      <div className="page-wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="m-0 text-sm font-semibold uppercase tracking-[0.28em] text-cyan">
            MedLink AI
          </p>
          <p className="m-0 mt-3 max-w-xl text-2xl font-semibold leading-tight">
            Offline-first referral coordination for clinics, hospitals, and
            ambulance teams.
          </p>
        </div>
        <p className="m-0 text-sm text-white/70">
          &copy; {year} MedLink Frontend. Built with TanStack Start.
        </p>
      </div>
    </footer>
  )
}
