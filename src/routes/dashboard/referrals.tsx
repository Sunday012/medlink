import { createFileRoute } from '@tanstack/react-router'

import { useDashboardData } from '#/lib/useDashboardData'
import { PageHeader, ReferralKanban } from '#/components/dashboard/widgets'
import { ReferralIntakePanel } from '#/components/ReferralIntakePanel'

export const Route = createFileRoute('/dashboard/referrals')({
  component: ReferralsPage,
})

function ReferralsPage() {
  const { referrals, facilities, specialties } = useDashboardData()

  return (
    <>
      <PageHeader
        title="Referrals"
        subtitle="Every handoff on one board, grouped by where it is in the flow."
      />
      <ReferralKanban referrals={referrals} />
      <ReferralIntakePanel facilities={facilities} specialties={specialties} />
    </>
  )
}
