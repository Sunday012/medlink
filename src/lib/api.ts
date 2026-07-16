const DEFAULT_API_BASE_URL = 'http://localhost:3000/api/v1'

export const API_BASE_URL =
  import.meta.env.VITE_MEDLINK_API_BASE_URL || DEFAULT_API_BASE_URL

export type Facility = {
  id: string
  name: string
  address?: string
  type: string
  current_available_beds?: number
  bed_capacity?: number
  ambulance_available?: boolean
  is_active?: boolean
}

export type Specialty = {
  id: string
  name: string
  code: string
  description?: string
}

export type Patient = {
  id: string
  name: string
  age?: number
  gender?: 'male' | 'female' | 'other'
  phone?: string
  medical_history?: string
  clinic_id?: string
}

export type Referral = {
  id: string
  urgency_level: 'low' | 'medium' | 'high' | 'critical'
  status: 'created' | 'sent' | 'received' | 'completed' | 'declined'
  symptoms?: string[]
  referral_note?: string
  created_at?: string
  patient?: {
    id?: string
    name?: string
  }
  from_facility?: {
    id?: string
    name?: string
  }
  to_facility?: {
    id?: string
    name?: string
  }
  patient_id?: string
  from_facility_id?: string
  to_facility_id?: string
}

export type DispatchRequest = {
  id: string
  status: string
  urgency_level?: string
  estimated_arrival_time?: string
  ambulance_identifier?: string
  from_facility?: {
    name?: string
  }
  to_facility?: {
    name?: string
  }
}

export type TriageResult = {
  urgency_level: string
  recommended_specialty?: string
  facility_type: string
  reasoning: string
}

export type CreatePatientInput = {
  name: string
  age?: number
  gender?: 'male' | 'female' | 'other'
  phone?: string
  medical_history?: string
  clinic_id: string
}

export type CreateReferralInput = {
  patient_id: string
  from_facility_id: string
  to_facility_id: string
  recommended_specialty_id?: string
  urgency_level: TriageResult['urgency_level']
  symptoms?: string[]
  test_results?: Record<string, unknown>
  offline_recommendation?: string
  referral_note?: string
}

export type ReferralWriteResult = Referral & {
  qr_code?: string
}

export type TriageInput = {
  symptoms: string[]
  test_results?: Record<string, unknown>
}

export type UpdateReferralStatusInput = {
  status: Referral['status']
}

export type CreateAmbulanceDispatchInput = {
  referral_id?: string
  patient_id: string
  from_facility_id: string
  to_facility_id: string
  urgency_level: Referral['urgency_level']
  eta_minutes?: number
}

export type OfflineQueuedAction = {
  id: string
  action_type: string
  entity_type: string
  entity_id: string
  payload: Record<string, unknown>
  sync_failed?: boolean
  sync_error?: string | null
  created_at?: string
  synced_at?: string | null
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
    ...init,
  })

  if (!response.ok) {
    throw new Error(`MedLink API request failed: ${response.status}`)
  }

  return response.json() as Promise<T>
}

export function getFacilities() {
  return fetchJson<Facility[]>('/facilities')
}

export function getRecentReferrals(limit = 8) {
  return fetchJson<Referral[]>(`/referrals?limit=${limit}`)
}

export function getPendingDispatches() {
  return fetchJson<DispatchRequest[]>('/ambulance/dispatch?pending=true')
}

export function getSpecialties() {
  return fetchJson<Specialty[]>('/specialties')
}

export function createPatient(payload: CreatePatientInput) {
  return fetchJson<Patient>('/patients', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function createReferral(payload: CreateReferralInput) {
  return fetchJson<ReferralWriteResult>('/referrals', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function evaluateTriage(payload: TriageInput) {
  return fetchJson<TriageResult>('/triage/evaluate', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateReferralStatus(
  referralId: string,
  payload: UpdateReferralStatusInput,
) {
  return fetchJson<Referral>(`/referrals/${referralId}/status`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function verifyReferralQR(referralId: string, facilityId: string) {
  return fetchJson<Referral>(`/referrals/${referralId}/verify-qr?facilityId=${facilityId}`, {
    method: 'POST',
  })
}

export function createAmbulanceDispatch(payload: CreateAmbulanceDispatchInput) {
  return fetchJson<{
    id: string
  }>(`/ambulance/dispatch`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function retrySyncAction(actionId: string) {
  return fetchJson<OfflineQueuedAction>(`/sync/retry/${actionId}`, {
    method: 'POST',
  })
}
