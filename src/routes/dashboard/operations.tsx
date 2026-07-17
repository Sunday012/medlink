import { createFileRoute } from '@tanstack/react-router'

import { useDashboardData } from '#/lib/useDashboardData'
import { PageHeader } from '#/components/dashboard/widgets'
import { ReferralOperationsPanel } from '#/components/ReferralOperationsPanel'

export const Route = createFileRoute('/dashboard/operations')({
  component: OperationsPage,
})

function OperationsPage() {
  const { facilities, referrals } = useDashboardData()

  return (
    <>
      <PageHeader
        title="Operations"
        subtitle="Live write flows — status, QR handoff, dispatch, and offline sync — wired to the backend."
      />
      <ReferralOperationsPanel facilities={facilities} referrals={referrals} />
    </>
  )
}
