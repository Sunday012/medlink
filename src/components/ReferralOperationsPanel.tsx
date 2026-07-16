import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  Ambulance,
  BadgeCheck,
  Loader2,
  RefreshCcw,
  ShieldCheck,
  ScanFace,
  RotateCcw,
} from 'lucide-react'

import {
  createAmbulanceDispatch,
  retrySyncAction,
  updateReferralStatus,
  verifyReferralQR,
  type Facility,
  type Referral,
} from '#/lib/api'

type StatusMessage = {
  tone: 'success' | 'danger' | 'muted'
  text: string
}

const referralStatuses: Referral['status'][] = [
  'created',
  'sent',
  'received',
  'completed',
  'declined',
]

export function ReferralOperationsPanel({
  facilities,
  referrals,
}: {
  facilities: Facility[]
  referrals: Referral[]
}) {
  const queryClient = useQueryClient()
  const [message, setMessage] = useState<StatusMessage | null>(null)

  const firstReferral = referrals[0]
  const firstFacility = facilities[0]

  const [statusReferralId, setStatusReferralId] = useState('')
  const [statusValue, setStatusValue] = useState<Referral['status']>('received')

  const [verifyReferralId, setVerifyReferralId] = useState('')
  const [verifyFacilityId, setVerifyFacilityId] = useState('')

  const [dispatchReferralId, setDispatchReferralId] = useState('')
  const [patientId, setPatientId] = useState('')
  const [fromFacilityId, setFromFacilityId] = useState('')
  const [toFacilityId, setToFacilityId] = useState('')
  const [urgencyLevel, setUrgencyLevel] = useState<Referral['urgency_level']>(
    'high',
  )
  const [etaMinutes, setEtaMinutes] = useState('20')

  const [syncActionId, setSyncActionId] = useState('')

  useEffect(() => {
    if (!statusReferralId && firstReferral?.id) {
      setStatusReferralId(firstReferral.id)
    }
    if (!verifyReferralId && firstReferral?.id) {
      setVerifyReferralId(firstReferral.id)
    }
    if (!dispatchReferralId && firstReferral?.id) {
      setDispatchReferralId(firstReferral.id)
    }
    if (!verifyFacilityId && firstFacility?.id) {
      setVerifyFacilityId(firstFacility.id)
    }
    if (!fromFacilityId && firstReferral?.from_facility_id) {
      setFromFacilityId(firstReferral.from_facility_id)
    }
    if (!toFacilityId && firstReferral?.to_facility_id) {
      setToFacilityId(firstReferral.to_facility_id)
    }
    if (!patientId && firstReferral?.patient_id) {
      setPatientId(firstReferral.patient_id)
    }
  }, [
    dispatchReferralId,
    firstFacility?.id,
    firstReferral?.from_facility_id,
    firstReferral?.id,
    firstReferral?.patient_id,
    firstReferral?.to_facility_id,
    fromFacilityId,
    patientId,
    statusReferralId,
    toFacilityId,
    verifyFacilityId,
    verifyReferralId,
  ])

  useEffect(() => {
    const seededReferral = referrals.find(
      (referral) => referral.id === dispatchReferralId,
    )
    if (!seededReferral) return

    setPatientId(
      seededReferral.patient_id || seededReferral.patient?.id || patientId,
    )
    setFromFacilityId(
      seededReferral.from_facility_id ||
        seededReferral.from_facility?.id ||
        fromFacilityId,
    )
    setToFacilityId(
      seededReferral.to_facility_id || seededReferral.to_facility?.id || toFacilityId,
    )
    setUrgencyLevel(seededReferral.urgency_level || urgencyLevel)
  }, [dispatchReferralId, referrals])

  const referralOptions = useMemo(
    () =>
      referrals.map((referral) => ({
        label: `${referral.patient?.name || 'Patient'} • ${referral.urgency_level} • ${referral.status}`,
        value: referral.id,
      })),
    [referrals],
  )

  const facilityOptions = useMemo(
    () =>
      facilities.map((facility) => ({
        label: facility.name,
        value: facility.id,
      })),
    [facilities],
  )

  const statusMutation = useMutation({
    mutationFn: async () => {
      if (!statusReferralId) {
        throw new Error('Choose a referral first.')
      }

      return updateReferralStatus(statusReferralId, {
        status: statusValue,
      })
    },
    onSuccess: async () => {
      setMessage({
        tone: 'success',
        text: 'Referral status updated and live lists refreshed.',
      })
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['recent-referrals'] }),
        queryClient.invalidateQueries({ queryKey: ['pending-dispatches'] }),
      ])
    },
    onError: (error) => {
      setMessage({
        tone: 'danger',
        text:
          error instanceof Error
            ? error.message
            : 'Could not update referral status.',
      })
    },
  })

  const verifyMutation = useMutation({
    mutationFn: async () => {
      if (!verifyReferralId || !verifyFacilityId) {
        throw new Error('Choose a referral and facility first.')
      }

      return verifyReferralQR(verifyReferralId, verifyFacilityId)
    },
    onSuccess: async () => {
      setMessage({
        tone: 'success',
        text: 'QR verification completed for the receiving facility.',
      })
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['recent-referrals'] }),
        queryClient.invalidateQueries({ queryKey: ['pending-dispatches'] }),
      ])
    },
    onError: (error) => {
      setMessage({
        tone: 'danger',
        text:
          error instanceof Error
            ? error.message
            : 'Could not verify the referral QR.',
      })
    },
  })

  const dispatchMutation = useMutation({
    mutationFn: async () => {
      if (!patientId || !fromFacilityId || !toFacilityId) {
        throw new Error('Patient and facility IDs are required.')
      }

      return createAmbulanceDispatch({
        referral_id: dispatchReferralId || undefined,
        patient_id: patientId,
        from_facility_id: fromFacilityId,
        to_facility_id: toFacilityId,
        urgency_level: urgencyLevel,
        eta_minutes: etaMinutes ? Number(etaMinutes) : undefined,
      })
    },
    onSuccess: async () => {
      setMessage({
        tone: 'success',
        text: 'Ambulance dispatch request created.',
      })
      await queryClient.invalidateQueries({ queryKey: ['pending-dispatches'] })
    },
    onError: (error) => {
      setMessage({
        tone: 'danger',
        text:
          error instanceof Error
            ? error.message
            : 'Could not create the dispatch request.',
      })
    },
  })

  const retryMutation = useMutation({
    mutationFn: async () => {
      if (!syncActionId) {
        throw new Error('Enter a queued action id.')
      }

      return retrySyncAction(syncActionId)
    },
    onSuccess: () => {
      setMessage({
        tone: 'success',
        text: 'Queued action replayed successfully.',
      })
    },
    onError: (error) => {
      setMessage({
        tone: 'danger',
        text:
          error instanceof Error
            ? error.message
            : 'Could not retry the queued action.',
      })
    },
  })

  return (
    <section id="operations" className="rounded-lg border border-line bg-white p-5">
      <div className="flex flex-col gap-3 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-primary">
            Live writes
          </p>
          <h2 className="m-0 mt-2 text-2xl font-bold text-ink">
            Wire the operational flows through the backend
          </h2>
          <p className="m-0 mt-2 max-w-2xl text-sm leading-6 text-muted">
            These controls hit the real referral, dispatch, QR, and offline sync
            endpoints so the UI can do more than display snapshots.
          </p>
        </div>
        {message ? (
          <div
            className={`inline-flex max-w-xl items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium ${
              message.tone === 'success'
                ? 'border-success/20 bg-success/10 text-success'
                : message.tone === 'danger'
                  ? 'border-danger/20 bg-danger/10 text-danger'
                  : 'border-line bg-canvas text-muted'
            }`}
          >
            <BadgeCheck size={16} />
            {message.text}
          </div>
        ) : null}
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <form
          className="rounded-lg border border-line bg-canvas p-4"
          onSubmit={(event) => {
            event.preventDefault()
            setMessage(null)
            statusMutation.mutate()
          }}
        >
          <PanelHeading
            icon={<ShieldCheck size={17} />}
            title="Update status"
            text="Advance a referral from created to received or completed."
          />
          <div className="mt-4 grid gap-3">
            <LabelledSelect
              label="Referral"
              value={statusReferralId}
              onChange={setStatusReferralId}
              options={referralOptions}
            />
            <LabelledSelect
              label="Status"
              value={statusValue}
              onChange={(value) => setStatusValue(value as Referral['status'])}
              options={referralStatuses.map((status) => ({
                label: status,
                value: status,
              }))}
            />
            <button
              type="submit"
              disabled={statusMutation.isPending}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-ink px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {statusMutation.isPending ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCcw size={16} />
              )}
              Save status
            </button>
          </div>
        </form>

        <form
          className="rounded-lg border border-line bg-canvas p-4"
          onSubmit={(event) => {
            event.preventDefault()
            setMessage(null)
            verifyMutation.mutate()
          }}
        >
          <PanelHeading
            icon={<ScanFace size={17} />}
            title="Verify QR"
            text="Confirm the handoff at the receiving facility."
          />
          <div className="mt-4 grid gap-3">
            <LabelledSelect
              label="Referral"
              value={verifyReferralId}
              onChange={setVerifyReferralId}
              options={referralOptions}
            />
            <LabelledSelect
              label="Receiving facility"
              value={verifyFacilityId}
              onChange={setVerifyFacilityId}
              options={facilityOptions}
            />
            <button
              type="submit"
              disabled={verifyMutation.isPending}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {verifyMutation.isPending ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <BadgeCheck size={16} />
              )}
              Verify handoff
            </button>
          </div>
        </form>

        <form
          className="rounded-lg border border-line bg-canvas p-4"
          onSubmit={(event) => {
            event.preventDefault()
            setMessage(null)
            dispatchMutation.mutate()
          }}
        >
          <PanelHeading
            icon={<Ambulance size={17} />}
            title="Request ambulance"
            text="Create a dispatch from a patient and facility route."
          />
          <div className="mt-4 grid gap-3">
            <LabelledSelect
              label="Seed referral"
              value={dispatchReferralId}
              onChange={setDispatchReferralId}
              options={referralOptions}
            />
            <LabelledInput
              label="Patient ID"
              value={patientId}
              onChange={setPatientId}
            />
            <div className="grid gap-3 md:grid-cols-2">
              <LabelledSelect
                label="From facility"
                value={fromFacilityId}
                onChange={setFromFacilityId}
                options={facilityOptions}
              />
              <LabelledSelect
                label="To facility"
                value={toFacilityId}
                onChange={setToFacilityId}
                options={facilityOptions}
              />
            </div>
            <div className="grid gap-3 md:grid-cols-[0.8fr_0.6fr]">
              <LabelledSelect
                label="Urgency"
                value={urgencyLevel}
                onChange={(value) => setUrgencyLevel(value as Referral['urgency_level'])}
                options={[
                  { label: 'Low', value: 'low' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'High', value: 'high' },
                  { label: 'Critical', value: 'critical' },
                ]}
              />
              <LabelledInput
                label="ETA minutes"
                value={etaMinutes}
                onChange={setEtaMinutes}
                inputMode="numeric"
              />
            </div>
            <button
              type="submit"
              disabled={dispatchMutation.isPending}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-ink px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {dispatchMutation.isPending ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Ambulance size={16} />
              )}
              Dispatch ambulance
            </button>
          </div>
        </form>

        <form
          className="rounded-lg border border-line bg-canvas p-4"
          onSubmit={(event) => {
            event.preventDefault()
            setMessage(null)
            retryMutation.mutate()
          }}
        >
          <PanelHeading
            icon={<RotateCcw size={17} />}
            title="Retry sync"
            text="Replay a failed queued action from the offline queue."
          />
          <div className="mt-4 grid gap-3">
            <LabelledInput
              label="Action ID"
              value={syncActionId}
              onChange={setSyncActionId}
            />
            <button
              type="submit"
              disabled={retryMutation.isPending}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-ink px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {retryMutation.isPending ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <RefreshCcw size={16} />
              )}
              Retry action
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

function PanelHeading({
  icon,
  title,
  text,
}: {
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-primary/10 text-primary">
        {icon}
      </span>
      <div>
        <h3 className="m-0 text-sm font-bold uppercase tracking-[0.2em] text-ink">
          {title}
        </h3>
        <p className="m-0 mt-1 text-sm leading-6 text-muted">{text}</p>
      </div>
    </div>
  )
}

function LabelledInput({
  label,
  value,
  onChange,
  inputMode,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  inputMode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'
}) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-ink">
      <span>{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode={inputMode}
        className="h-10 rounded-md border border-line bg-white px-3 text-sm text-ink outline-none focus:border-primary"
      />
    </label>
  )
}

function LabelledSelect<T extends string>({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: T | string
  onChange: (value: T | string) => void
  options: Array<{ label: string; value: T | string }>
}) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-ink">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-md border border-line bg-white px-3 text-sm text-ink outline-none focus:border-primary"
      >
        <option value="">Choose one</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}
