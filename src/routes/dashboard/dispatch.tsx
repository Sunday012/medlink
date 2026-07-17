import { createFileRoute, Link } from '@tanstack/react-router'

import { useDashboardData } from '#/lib/useDashboardData'
import { DispatchList, PageHeader } from '#/components/dashboard/widgets'

export const Route = createFileRoute('/dashboard/dispatch')({
  component: DispatchPage,
})

function DispatchPage() {
  const { dispatches } = useDashboardData()

  return (
    <>
      <PageHeader
        title="Ambulance dispatch"
        subtitle="Keep transport requests visible from assignment through arrival."
        action={
          <Link
            to="/dashboard/operations"
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-bold text-white no-underline hover:bg-ink"
          >
            Request ambulance
          </Link>
        }
      />
      <DispatchList dispatches={dispatches} />
    </>
  )
}
