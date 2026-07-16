import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { z } from 'zod'
import { AlertTriangle, Loader2, QrCode, Sparkles } from 'lucide-react'

import {
  createPatient,
  createReferral,
  evaluateTriage,
  type Facility,
  type ReferralWriteResult,
  type Specialty,
  type TriageResult,
} from '#/lib/api'
import { useAppForm } from '#/hooks/demo.form'

const schema = z.object({
  patientName: z.string().min(1, 'Patient name is required'),
  age: z.string().optional(),
  gender: z.string().optional(),
  phone: z.string().optional(),
  medicalHistory: z.string().optional(),
  clinicId: z.string().min(1, 'Sending clinic is required'),
  receivingFacilityId: z.string().min(1, 'Receiving facility is required'),
  specialtyId: z.string().optional(),
  urgencyLevel: z.string().optional(),
  symptoms: z.string().min(3, 'Add at least one symptom'),
  referralNote: z.string().optional(),
})

type IntakeValues = z.infer<typeof schema>

type IntakeResult = {
  patient: Awaited<ReturnType<typeof createPatient>>
  triage: TriageResult
  referral: ReferralWriteResult
}

export function ReferralIntakePanel({
  facilities,
  specialties,
}: {
  facilities: Facility[]
  specialties: Specialty[]
}) {
  const [result, setResult] = useState<IntakeResult | null>(null)
  const [failure, setFailure] = useState<string | null>(null)

  const submitMutation = useMutation({
    mutationFn: async (values: IntakeValues) => {
      const symptoms = values.symptoms
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)

      const triage = await evaluateTriage({ symptoms })
      const patient = await createPatient({
        name: values.patientName,
        age: values.age ? Number(values.age) : undefined,
        gender:
          values.gender === 'male' ||
          values.gender === 'female' ||
          values.gender === 'other'
            ? values.gender
            : undefined,
        phone: values.phone || undefined,
        medical_history: values.medicalHistory || undefined,
        clinic_id: values.clinicId,
      })

      const specialty = specialties.find((entry) => {
        const target = triage.recommended_specialty?.toLowerCase()
        if (!target) return false
        return (
          entry.id === values.specialtyId ||
          entry.code.toLowerCase() === target ||
          entry.name.toLowerCase() === target
        )
      })

      const referral = await createReferral({
        patient_id: patient.id,
        from_facility_id: values.clinicId,
        to_facility_id: values.receivingFacilityId,
        recommended_specialty_id: values.specialtyId || specialty?.id,
        urgency_level:
          (values.urgencyLevel as TriageResult['urgency_level']) ||
          triage.urgency_level,
        symptoms,
        offline_recommendation: triage.reasoning,
        referral_note: values.referralNote || undefined,
      })

      return { patient, triage, referral }
    },
    onSuccess: (data) => {
      setResult(data)
      setFailure(null)
    },
    onError: (error) => {
      setFailure(
        error instanceof Error
          ? error.message
          : 'Could not submit the referral right now.',
      )
    },
  })

  const form = useAppForm({
    defaultValues: {
      patientName: '',
      age: '',
      gender: '',
      phone: '',
      medicalHistory: '',
      clinicId: '',
      receivingFacilityId: '',
      specialtyId: '',
      urgencyLevel: '',
      symptoms: '',
      referralNote: '',
    },
    validators: {
      onBlur: schema,
    },
    onSubmit: async ({ value }) => {
      await submitMutation.mutateAsync(value)
    },
  })

  const clinicOptions = facilities.map((facility) => ({
    label: facility.name,
    value: facility.id,
  }))

  const specialtyOptions = specialties.map((specialty) => ({
    label: `${specialty.code} - ${specialty.name}`,
    value: specialty.id,
  }))

  return (
    <section
      id="intake"
      className="rounded-lg border border-line bg-white p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-primary">
            Referral intake
          </p>
          <h2 className="m-0 mt-2 text-3xl font-bold text-ink">
            Assess, create patient, and send the referral
          </h2>
          <p className="m-0 mt-3 max-w-xl text-sm leading-6 text-muted">
            This writes to the backend for triage, patient registration, and
            referral creation. It is the part of MedLink that actually moves
            work forward.
          </p>
        </div>
        <span className="grid size-11 place-items-center rounded-md bg-primary/10 text-primary">
          <Sparkles size={20} />
        </span>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          e.stopPropagation()
          form.handleSubmit()
        }}
        className="mt-6 space-y-5"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <form.AppField name="patientName">
            {(field) => <field.TextField label="Patient name" />}
          </form.AppField>
          <form.AppField name="phone">
            {(field) => <field.TextField label="Phone number" />}
          </form.AppField>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <form.AppField name="age">
            {(field) => <field.TextField label="Age" />}
          </form.AppField>
          <form.AppField name="gender">
            {(field) => (
              <field.Select
                label="Gender"
                placeholder="Select gender"
                values={[
                  { label: 'Male', value: 'male' },
                  { label: 'Female', value: 'female' },
                  { label: 'Other', value: 'other' },
                ]}
              />
            )}
          </form.AppField>
          <form.AppField name="clinicId">
            {(field) => (
              <field.Select
                label="Sending clinic"
                placeholder="Choose clinic"
                values={clinicOptions}
              />
            )}
          </form.AppField>
        </div>

        <form.AppField name="medicalHistory">
          {(field) => <field.TextArea label="Medical history" rows={3} />}
        </form.AppField>

        <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
          <form.AppField name="symptoms">
            {(field) => (
              <field.TextArea
                label="Symptoms"
                rows={4}
              />
            )}
          </form.AppField>
          <div className="grid gap-4">
            <form.AppField name="receivingFacilityId">
              {(field) => (
                <field.Select
                  label="Receiving facility"
                  placeholder="Choose destination"
                  values={clinicOptions}
                />
              )}
            </form.AppField>
            <form.AppField name="specialtyId">
              {(field) => (
                <field.Select
                  label="Recommended specialty"
                  placeholder="Let triage decide"
                  values={specialtyOptions}
                />
              )}
            </form.AppField>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
          <form.AppField name="urgencyLevel">
            {(field) => (
              <field.Select
                label="Urgency override"
                placeholder="Use triage result"
                values={[
                  { label: 'Low', value: 'low' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'High', value: 'high' },
                  { label: 'Critical', value: 'critical' },
                ]}
              />
            )}
          </form.AppField>
          <form.AppField name="referralNote">
            {(field) => <field.TextArea label="Referral note" rows={3} />}
          </form.AppField>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitMutation.isPending}
            className="inline-flex h-11 items-center gap-2 rounded-md bg-ink px-5 text-sm font-bold text-white"
          >
            {submitMutation.isPending ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Sending
              </>
            ) : (
              <>
                Create patient and referral
                <QrCode size={16} />
              </>
            )}
          </button>
          {failure ? (
            <span className="inline-flex items-center gap-2 rounded-md border border-danger/20 bg-danger/10 px-3 py-2 text-sm font-semibold text-danger">
              <AlertTriangle size={16} />
              {failure}
            </span>
          ) : null}
        </div>
      </form>

      {result ? (
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-md border border-line bg-canvas p-4">
            <p className="m-0 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Triage result
            </p>
            <h3 className="m-0 mt-2 text-2xl font-bold text-ink">
              {result.triage.urgency_level} care
            </h3>
            <p className="m-0 mt-2 text-sm leading-6 text-muted">
              {result.triage.reasoning}
            </p>
          </div>
          <div className="rounded-md border border-line bg-canvas p-4">
            <p className="m-0 text-sm font-bold uppercase tracking-[0.2em] text-primary">
              Referral saved
            </p>
            <p className="m-0 mt-2 text-sm text-muted">
              Referral ID: <span className="font-semibold text-ink">{result.referral.id}</span>
            </p>
            {result.referral.qr_code ? (
              <img
                src={result.referral.qr_code}
                alt="Referral QR code"
                className="mt-4 w-full max-w-[220px] rounded-md border border-line bg-white p-2"
              />
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  )
}
