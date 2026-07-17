import { useQuery } from '@tanstack/react-query'

import {
  getFacilities,
  getPendingDispatches,
  getRecentReferrals,
  getSpecialties,
  type DispatchRequest,
  type Facility,
  type Referral,
} from '#/lib/api'

export const fallbackFacilities: Facility[] = [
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

export const fallbackReferrals: Referral[] = [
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
  {
    id: 'ref-4',
    urgency_level: 'low',
    status: 'completed',
    symptoms: ['follow-up review'],
    patient: { name: 'Yusuf Bello' },
    from_facility: { name: 'Dala Community Clinic' },
    to_facility: { name: 'Murtala Specialist Hospital' },
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
]

export const fallbackDispatches: DispatchRequest[] = [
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

export function useDashboardData() {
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

  return {
    facilities,
    referrals,
    dispatches,
    specialties,
    criticalCount,
    availableBeds,
    ambulanceReady,
  }
}
