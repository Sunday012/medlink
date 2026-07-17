import { createFileRoute, Link } from '@tanstack/react-router'
import { BadgeCheck, CloudOff, ShieldCheck } from 'lucide-react'

import { PageHeader, SyncStep } from '#/components/dashboard/widgets'

export const Route = createFileRoute('/dashboard/sync')({
  component: SyncPage,
})

function SyncPage() {
  return (
    <>
      <PageHeader
        title="Offline-first sync"
        subtitle="Field teams work through weak connectivity and reconcile safely when service returns."
        action={
          <Link
            to="/dashboard/operations"
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-bold text-white no-underline hover:bg-ink"
          >
            Retry a queued action
          </Link>
        }
      />
      <div className="rounded-2xl bg-lavender p-6">
        <div className="grid gap-4 md:grid-cols-3">
          <SyncStep
            icon={<CloudOff size={22} />}
            title="Queue locally"
            text="Clinics can register patients and referrals while disconnected."
          />
          <SyncStep
            icon={<ShieldCheck size={22} />}
            title="Reconcile safely"
            text="When online, queued actions sync through the server queue."
          />
          <SyncStep
            icon={<BadgeCheck size={22} />}
            title="Receive clearly"
            text="Hospitals confirm QR handoff and move status forward."
          />
        </div>
      </div>
    </>
  )
}
