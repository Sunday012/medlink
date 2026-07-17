import { createFileRoute } from '@tanstack/react-router'

import { useDashboardData } from '#/lib/useDashboardData'
import {
  PageHeader,
  RecentReferralsList,
  StatTiles,
} from '#/components/dashboard/widgets'

export const Route = createFileRoute('/dashboard/')({
  component: OverviewPage,
})

function OverviewPage() {
  const {
    referrals,
    dispatches,
    criticalCount,
    availableBeds,
    ambulanceReady,
  } = useDashboardData()

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="The live state of the referral network at a glance."
      />
      <StatTiles
        referrals={referrals}
        criticalCount={criticalCount}
        availableBeds={availableBeds}
        ambulanceReady={ambulanceReady}
        dispatches={dispatches}
      />
      <RecentReferralsList referrals={referrals} />
    </>
  )
}
