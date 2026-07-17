import { Link } from '@tanstack/react-router'
import {
  Ambulance,
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'

import type { DispatchRequest, Facility, Referral } from '#/lib/api'

type StatusKey = Referral['status']

export const STATUS_TONES = {
  muted: { dot: 'bg-muted', chip: 'bg-mist text-muted' },
  warn: { dot: 'bg-warn', chip: 'bg-warn/20 text-ink' },
  primary: { dot: 'bg-primary', chip: 'bg-primary/10 text-primary' },
  success: { dot: 'bg-success', chip: 'bg-success/10 text-success' },
  danger: { dot: 'bg-danger', chip: 'bg-danger/10 text-danger' },
} as const

export const STATUS_COLUMNS: Array<{
  key: StatusKey
  label: string
  note: string
  tone: keyof typeof STATUS_TONES
}> = [
  { key: 'created', label: 'Created', note: 'Drafted, not yet sent', tone: 'muted' },
  { key: 'sent', label: 'Sent', note: 'Awaiting receiving desk', tone: 'warn' },
  { key: 'received', label: 'Received', note: 'Accepted by facility', tone: 'primary' },
  { key: 'completed', label: 'Completed', note: 'Handoff confirmed', tone: 'success' },
  { key: 'declined', label: 'Declined', note: 'Needs re-routing', tone: 'danger' },
]

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle: string
  action?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="m-0 text-2xl font-extrabold text-ink">{title}</h1>
        <p className="m-0 mt-1 text-sm text-muted">{subtitle}</p>
      </div>
      {action}
    </div>
  )
}

export function StatTiles({
  referrals,
  criticalCount,
  availableBeds,
  ambulanceReady,
  dispatches,
}: {
  referrals: Referral[]
  criticalCount: number
  availableBeds: number
  ambulanceReady: number
  dispatches: DispatchRequest[]
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <StatTile label="Active referrals" value={referrals.length} icon={<ArrowRight size={18} />} accent="bg-primary/10 text-primary" to="/dashboard/referrals" />
      <StatTile label="Critical" value={criticalCount} icon={<ArrowRight size={18} />} accent="bg-danger/10 text-danger" to="/dashboard/referrals" />
      <StatTile label="Available beds" value={availableBeds} icon={<ArrowRight size={18} />} accent="bg-cyan/20 text-primary" to="/dashboard/facilities" />
      <StatTile label="Ambulances ready" value={ambulanceReady} icon={<ArrowRight size={18} />} accent="bg-success/10 text-success" to="/dashboard/dispatch" />
      <StatTile label="Pending dispatch" value={dispatches.length} icon={<ArrowRight size={18} />} accent="bg-warn/25 text-ink" to="/dashboard/dispatch" />
    </div>
  )
}

function StatTile({
  label,
  value,
  icon,
  accent,
  to,
}: {
  label: string
  value: number
  icon: ReactNode
  accent: string
  to: string
}) {
  return (
    <Link
      to={to}
      className="group flex flex-col rounded-2xl border border-line bg-white p-5 no-underline"
    >
      <p className="m-0 text-sm font-semibold text-muted">{label}</p>
      <p className="m-0 mt-3 text-4xl font-extrabold text-ink">{value}</p>
      <div className="mt-5 flex items-center justify-between">
        <span className={`grid size-9 place-items-center rounded-full ${accent}`}>
          {icon}
        </span>
        <span className="grid size-9 place-items-center rounded-full bg-canvas text-primary group-hover:bg-primary group-hover:text-white">
          <ArrowRight size={16} />
        </span>
      </div>
    </Link>
  )
}

export function ReferralKanban({ referrals }: { referrals: Referral[] }) {
  return (
    <div className="hide-scrollbar flex gap-4 overflow-x-auto pb-2">
      {STATUS_COLUMNS.map((column) => (
        <KanbanColumn
          key={column.key}
          column={column}
          referrals={referrals.filter((r) => r.status === column.key)}
        />
      ))}
    </div>
  )
}

function KanbanColumn({
  column,
  referrals,
}: {
  column: (typeof STATUS_COLUMNS)[number]
  referrals: Referral[]
}) {
  const [open, setOpen] = useState(true)
  const tone = STATUS_TONES[column.tone]

  return (
    <div className="flex w-full min-w-[280px] flex-1 flex-col rounded-2xl border border-line bg-white/60">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center justify-between gap-3 px-4 py-4 text-left"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`size-2 rounded-full ${tone.dot}`} />
            <span className="text-sm font-bold text-ink">{column.label}</span>
            <span className="rounded-full bg-canvas px-2 py-0.5 text-xs font-bold text-muted">
              {referrals.length}
            </span>
          </div>
          <p className="m-0 mt-1 text-xs font-medium text-muted">{column.note}</p>
        </div>
        <ChevronDown
          size={18}
          className={`shrink-0 text-muted transition-transform ${open ? '' : '-rotate-90'}`}
        />
      </button>

      {open ? (
        <div className="flex flex-col gap-3 px-3 pb-4">
          {referrals.length ? (
            referrals.map((referral) => (
              <KanbanCard key={referral.id} referral={referral} tone={tone.chip} />
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-line px-3 py-6 text-center text-xs font-medium text-muted">
              Nothing here yet
            </p>
          )}
        </div>
      ) : null}
    </div>
  )
}

function KanbanCard({ referral, tone }: { referral: Referral; tone: string }) {
  const symptoms = referral.symptoms?.slice(0, 2) ?? []
  return (
    <article className="rounded-xl border border-line bg-white p-4">
      <div className="flex items-center justify-between gap-2">
        <span className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] ${tone}`}>
          {referral.status}
        </span>
        <UrgencyPill urgency={referral.urgency_level} />
      </div>
      <h3 className="m-0 mt-3 text-base font-bold text-ink">
        {referral.patient?.name || 'Patient referral'}
      </h3>
      <p className="m-0 mt-1.5 flex items-center gap-1.5 text-xs leading-5 text-muted">
        <MapPin size={13} className="shrink-0" />
        {referral.from_facility?.name || 'Origin'} →{' '}
        {referral.to_facility?.name || 'Destination'}
      </p>
      {symptoms.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {symptoms.map((symptom) => (
            <span
              key={symptom}
              className="rounded-full bg-canvas px-2.5 py-0.5 text-xs font-semibold text-muted"
            >
              {symptom}
            </span>
          ))}
        </div>
      ) : null}
      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted">
        <Clock size={13} />
        {formatWhen(referral.created_at)}
      </div>
      <button className="mt-4 w-full rounded-lg bg-ink py-2 text-xs font-bold text-white hover:bg-primary">
        View details
      </button>
    </article>
  )
}

export function RecentReferralsList({ referrals }: { referrals: Referral[] }) {
  return (
    <div className="rounded-2xl border border-line bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <h2 className="m-0 text-lg font-extrabold text-ink">Recent referrals</h2>
        <Link
          to="/dashboard/referrals"
          className="text-sm font-bold text-primary no-underline"
        >
          View board
        </Link>
      </div>
      <div className="divide-y divide-line">
        {referrals.slice(0, 6).map((referral) => {
          const tone =
            STATUS_TONES[
              STATUS_COLUMNS.find((c) => c.key === referral.status)?.tone ??
                'muted'
            ]
          return (
            <div
              key={referral.id}
              className="flex flex-wrap items-center gap-3 px-5 py-4"
            >
              <UrgencyPill urgency={referral.urgency_level} />
              <div className="min-w-0 flex-1">
                <p className="m-0 truncate text-sm font-bold text-ink">
                  {referral.patient?.name || 'Patient referral'}
                </p>
                <p className="m-0 truncate text-xs text-muted">
                  {referral.from_facility?.name || 'Origin'} →{' '}
                  {referral.to_facility?.name || 'Destination'}
                </p>
              </div>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] ${tone.chip}`}
              >
                {referral.status}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function UrgencyPill({
  urgency,
}: {
  urgency: Referral['urgency_level']
}) {
  const styles = {
    critical: 'bg-danger text-white',
    high: 'bg-warn text-ink',
    medium: 'bg-primary text-white',
    low: 'bg-success text-white',
  }

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-[0.12em] ${styles[urgency]}`}
    >
      {urgency}
    </span>
  )
}

export function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <article className="rounded-xl border border-line bg-white p-4">
      <h3 className="m-0 text-lg font-bold text-ink">{facility.name}</h3>
      <p className="m-0 mt-2 flex items-center gap-2 text-sm text-muted">
        <MapPin size={15} />
        {facility.address || 'Location pending'}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-canvas px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-ink">
          {facility.current_available_beds}/{facility.bed_capacity || 0} beds
        </span>
        {facility.ambulance_available ? (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-primary">
            Ambulance
          </span>
        ) : null}
      </div>
    </article>
  )
}

export function DispatchList({
  dispatches,
}: {
  dispatches: DispatchRequest[]
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {dispatches.map((dispatch) => (
        <div
          key={dispatch.id}
          className="rounded-xl border border-line bg-white p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-danger/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-danger">
              <Ambulance size={15} />
              {dispatch.status}
            </span>
            <span className="text-sm font-bold text-ink">
              {dispatch.estimated_arrival_time || 'ETA pending'}
            </span>
          </div>
          <p className="m-0 mt-4 text-lg font-bold text-ink">
            {dispatch.ambulance_identifier || 'Ambulance assignment'}
          </p>
          <p className="m-0 mt-2 text-sm leading-6 text-muted">
            {dispatch.from_facility?.name || 'Origin facility'} to{' '}
            {dispatch.to_facility?.name || 'receiving facility'}
          </p>
        </div>
      ))}
    </div>
  )
}

export function SyncStep({
  icon,
  title,
  text,
}: {
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <article className="rounded-xl border border-line bg-white p-4">
      <div className="grid size-10 place-items-center rounded-md bg-ink text-white">
        {icon}
      </div>
      <h3 className="m-0 mt-5 text-lg font-bold text-ink">{title}</h3>
      <p className="m-0 mt-3 text-sm leading-6 text-muted">{text}</p>
    </article>
  )
}

export function QrHandoffCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-ink p-6 text-white">
      <img
        src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
      <div className="relative flex h-full min-h-[16rem] flex-col justify-end">
        <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-cyan">
          QR handoff
        </p>
        <h2 className="m-0 mt-3 text-2xl font-bold">
          Receiving teams scan once and confirm arrival.
        </h2>
        <p className="m-0 mt-3 text-sm leading-6 text-white/70">
          Keeps the sending clinic and transfer team aligned the moment a
          patient arrives.
        </p>
      </div>
    </div>
  )
}

function formatWhen(value?: string) {
  if (!value) return 'Just now'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Just now'
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}
