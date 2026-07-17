import { createFileRoute } from '@tanstack/react-router'

import { useDashboardData } from '#/lib/useDashboardData'
import {
  FacilityCard,
  PageHeader,
  QrHandoffCard,
} from '#/components/dashboard/widgets'

export const Route = createFileRoute('/dashboard/facilities')({
  component: FacilitiesPage,
})

function FacilitiesPage() {
  const { facilities } = useDashboardData()

  return (
    <>
      <PageHeader
        title="Facilities"
        subtitle="Beds, routing, and ambulance readiness across the network."
      />
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-white p-6 lg:col-span-2">
          <div className="grid gap-4 md:grid-cols-2">
            {facilities.map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>
        <QrHandoffCard />
      </div>
    </>
  )
}
