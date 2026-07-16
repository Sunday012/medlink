import { useQuery } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import {
  Ambulance,
  ArrowUpRight,
  BadgeCheck,
  BedDouble,
  CalendarCheck,
  CloudOff,
  HeartPulse,
  LogOut,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'

import {
  getFacilities,
  getPendingDispatches,
  getRecentReferrals,
  getSpecialties,
  type DispatchRequest,
  type Facility,
  type Referral,
} from '#/lib/api'
import { clearSession, getSession, type MedLinkSession } from '#/lib/session'
import { ReferralIntakePanel } from '#/components/ReferralIntakePanel'
import { ReferralOperationsPanel } from '#/components/ReferralOperationsPanel'

const fallbackFacilities: Facility[] = [
  {
    id: 'facility-1',
    name: 'Kano General Hospital',
    address: 'Gida Quarters, Kano',
    type: 'tertiary_hospital',
    current_available_beds: 42,
    bed_capacity: 500,
    ambulance_available: true,
    is_active: true,
  },
  {
    id: 'facility-2',
    name: 'Sabon Gari Primary Clinic',
    address: 'Sabon Gari, Kano',
    type: 'primary_clinic',
    current_available_beds: 8,
    bed_capacity: 28,
    ambulance_available: false,
    is_active: true,
  },
  {
    id: 'facility-3',
    name: 'Northline Ambulance Station',
    address: 'Airport Road, Kano',
    type: 'ambulance_station',
    current_available_beds: 0,
    bed_capacity: 0,
    ambulance_available: true,
    is_active: true,
  },
]

const fallbackReferrals: Referral[] = [
  {
    id: 'ref-1',
    urgency_level: 'critical',
    status: 'sent',
    symptoms: ['chest pain', 'shortness of breath'],
    patient: { name: 'Amara Okonkwo' },
    from_facility: { name: 'Sabon Gari Primary Clinic' },
    to_facility: { name: 'Kano General Hospital' },
    created_at: new Date().toISOString(),
  },
  {
    id: 'ref-2',
    urgency_level: 'high',
    status: 'received',
    symptoms: ['severe abdominal pain'],
    patient: { name: 'Ibrahim Musa' },
    from_facility: { name: 'Rijiyar Lemo Clinic' },
    to_facility: { name: 'Murtala Specialist Hospital' },
    created_at: new Date(Date.now() - 1000 * 60 * 38).toISOString(),
  },
  {
    id: 'ref-3',
    urgency_level: 'medium',
    status: 'created',
    symptoms: ['fever', 'dehydration'],
    patient: { name: 'Grace Danladi' },
    from_facility: { name: 'Dala Community Clinic' },
    to_facility: { name: 'Kano General Hospital' },
    created_at: new Date(Date.now() - 1000 * 60 * 76).toISOString(),
  },
]

const fallbackDispatches: DispatchRequest[] = [
  {
    id: 'dispatch-1',
    status: 'requested',
    urgency_level: 'critical',
    ambulance_identifier: 'AMB-KN-204',
    estimated_arrival_time: '12 min',
    from_facility: { name: 'Sabon Gari Primary Clinic' },
    to_facility: { name: 'Kano General Hospital' },
  },
]

export function DashboardView() {
  const navigate = useNavigate()
  const [session, setSession] = useState<MedLinkSession | null>(null)

  useEffect(() => {
    setSession(getSession())
  }, [])

  const facilitiesQuery = useQuery({
    queryKey: ['facilities'],
    queryFn: getFacilities,
    retry: 1,
  })

  const referralsQuery = useQuery({
    queryKey: ['recent-referrals'],
    queryFn: () => getRecentReferrals(8),
    retry: 1,
  })

  const dispatchQuery = useQuery({
    queryKey: ['pending-dispatches'],
    queryFn: getPendingDispatches,
    retry: 1,
  })

  const specialtiesQuery = useQuery({
    queryKey: ['specialties'],
    queryFn: getSpecialties,
    retry: 1,
  })

  const facilities = facilitiesQuery.data?.length
    ? facilitiesQuery.data
    : fallbackFacilities
  const referrals = referralsQuery.data?.length
    ? referralsQuery.data
    : fallbackReferrals
  const dispatches = dispatchQuery.data?.length
    ? dispatchQuery.data
    : fallbackDispatches
  const specialties = specialtiesQuery.data ?? []

  const criticalCount = referrals.filter(
    (referral) => referral.urgency_level === 'critical',
  ).length
  const availableBeds = facilities.reduce(
    (sum, facility) => sum + Number(facility.current_available_beds || 0),
    0,
  )
  const ambulanceReady = facilities.filter(
    (facility) => facility.ambulance_available,
  ).length

  function signOut() {
    clearSession()
    setSession(null)
    navigate({ to: '/' })
  }

  return (
    <main className="bg-white text-ink">
      <section className="page-wrap px-4 pt-8">
        <div className="rounded-lg border border-line bg-ink px-6 py-5 text-white">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-cyan">
                Care team dashboard
              </p>
              <h1 className="m-0 mt-2 text-3xl font-bold sm:text-4xl">
                {session ? `Welcome, ${session.fullName}` : 'Sign in to access the operational desk'}
              </h1>
              <p className="m-0 mt-2 max-w-3xl text-sm leading-7 text-white/72">
                {session
                  ? `${session.role} at ${session.organization}. This is where the live referral queue, dispatch tools, and intake controls live.`
                  : 'The dashboard holds the live queue, intake forms, QR handoff, ambulance dispatch, and offline sync controls.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {session ? (
                <button
                  onClick={signOut}
                  className="inline-flex h-11 items-center gap-2 rounded-md bg-white px-4 text-sm font-bold text-ink"
                >
                  <LogOut size={16} />
                  Sign out
                </button>
              ) : (
                <>
                  <a
                    href="/login"
                    className="inline-flex h-11 items-center gap-2 rounded-md border border-white/18 bg-white/10 px-4 text-sm font-bold text-white no-underline"
                  >
                    Log in
                  </a>
                  <a
                    href="/signup"
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-white px-4 text-sm font-bold text-ink no-underline"
                  >
                    Create account
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="page-wrap px-4 py-8">
        <div className="grid grid-cols-3 gap-4">
          <MetricCard
            label="Critical"
            value={criticalCount}
            icon={<HeartPulse size={19} />}
            tone="danger"
          />
          <MetricCard
            label="Beds"
            value={availableBeds}
            icon={<BedDouble size={19} />}
            tone="primary"
          />
          <MetricCard
            label="Ambulance"
            value={ambulanceReady}
            icon={<Ambulance size={19} />}
            tone="cyan"
          />
        </div>
      </section>

      <section className="page-wrap grid gap-5 px-4 py-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-lg border border-line bg-white p-6">
          <SectionHeader
            kicker="Referral queue"
            title="Recent patient movement"
            note="Track urgent handoffs, receiving status, and the next care destination in one place."
          />
          <div className="mt-5 grid gap-3">
            {referrals.slice(0, 4).map((referral) => (
              <ReferralRow key={referral.id} referral={referral} />
            ))}
          </div>
        </div>

        <ReferralIntakePanel facilities={facilities} specialties={specialties} />
      </section>

      <section
        id="network"
        className="page-wrap grid gap-5 px-4 py-8 lg:grid-cols-3"
      >
        <div className="rounded-lg border border-line bg-canvas p-6 lg:col-span-2">
          <SectionHeader
            kicker="Facility network"
            title="Beds, routing, and ambulance availability"
            note="See where patients can move next based on care level, capacity, and transport readiness."
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {facilities.slice(0, 3).map((facility) => (
              <FacilityCard key={facility.id} facility={facility} />
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-ink p-6 text-white">
          <img
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=900&q=80"
            alt="Hospital operations corridor"
            className="absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
          <div className="relative flex h-full min-h-[21rem] flex-col justify-end">
            <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-cyan">
              QR handoff
            </p>
            <h2 className="m-0 mt-3 text-3xl font-bold">
              Receiving teams scan once and confirm arrival.
            </h2>
            <p className="m-0 mt-4 text-sm leading-6 text-white/70">
              Receiving hospitals confirm the handoff at arrival, keeping the
              sending clinic and transfer team aligned.
            </p>
          </div>
        </div>
      </section>

      <section className="page-wrap grid gap-5 px-4 py-8 pb-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-lg border border-line bg-white p-6">
          <SectionHeader
            kicker="Ambulance dispatch"
            title="Pending movement"
            note="Keep transport requests visible from assignment through arrival."
          />
          <div className="mt-6 grid gap-3">
            {dispatches.map((dispatch) => (
              <div
                key={dispatch.id}
                className="rounded-md border border-line bg-canvas p-4"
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
        </div>

        <div className="rounded-lg bg-lavender p-6">
          <SectionHeader
            kicker="Offline-first sync"
            title="Care actions keep their place in line"
            note="Field teams can keep working through weak connectivity and reconcile safely when service returns."
          />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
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
      </section>

      <section className="page-wrap px-4 pb-8">
        <ReferralOperationsPanel facilities={facilities} referrals={referrals} />
      </section>
    </main>
  )
}

function MetricCard({
  label,
  value,
  icon,
  tone,
}: {
  label: string
  value: number
  icon: ReactNode
  tone: 'danger' | 'primary' | 'cyan'
}) {
  const toneClass = {
    danger: 'bg-danger/10 text-danger',
    primary: 'bg-primary/10 text-primary',
    cyan: 'bg-cyan/15 text-primary',
  }[tone]

  return (
    <div className="rounded-lg border border-line bg-white p-5">
      <div className={`mb-4 grid size-10 place-items-center rounded-md ${toneClass}`}>
        {icon}
      </div>
      <p className="m-0 text-3xl font-bold text-ink">{value}</p>
      <p className="m-0 mt-1 text-sm font-semibold text-muted">{label}</p>
    </div>
  )
}

function SectionHeader({
  kicker,
  title,
  note,
}: {
  kicker: string
  title: string
  note: string
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-primary">
          {kicker}
        </p>
        <h2 className="m-0 mt-2 text-3xl font-bold tracking-normal text-ink">
          {title}
        </h2>
      </div>
      <p className="m-0 max-w-md text-sm leading-6 text-muted">{note}</p>
    </div>
  )
}

function ReferralRow({ referral }: { referral: Referral }) {
  return (
    <article className="grid gap-4 rounded-md border border-line bg-canvas p-4 md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <UrgencyPill urgency={referral.urgency_level} />
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-muted">
            {referral.status}
          </span>
        </div>
        <h3 className="m-0 mt-3 text-xl font-bold text-ink">
          {referral.patient?.name || 'Patient referral'}
        </h3>
        <p className="m-0 mt-2 text-sm leading-6 text-muted">
          {referral.from_facility?.name || 'Origin clinic'} to{' '}
          {referral.to_facility?.name || 'receiving facility'} for{' '}
          {(referral.symptoms || ['clinical review']).join(', ')}.
        </p>
      </div>
      <button className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-ink px-4 text-sm font-bold text-white">
        Open
        <ArrowUpRight size={16} />
      </button>
    </article>
  )
}

function UrgencyPill({ urgency }: { urgency: Referral['urgency_level'] }) {
  const styles = {
    critical: 'bg-danger text-white',
    high: 'bg-warn text-ink',
    medium: 'bg-primary text-white',
    low: 'bg-success text-white',
  }

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] ${styles[urgency]}`}
    >
      {urgency}
    </span>
  )
}

function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <article className="rounded-md border border-line bg-white p-4">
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

function SyncStep({
  icon,
  title,
  text,
}: {
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <article className="rounded-md border border-line bg-white p-4">
      <div className="grid size-10 place-items-center rounded-md bg-ink text-white">
        {icon}
      </div>
      <h3 className="m-0 mt-5 text-xl font-bold text-ink">{title}</h3>
      <p className="m-0 mt-3 text-sm leading-6 text-muted">{text}</p>
    </article>
  )
}
