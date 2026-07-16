export type MedLinkSession = {
  fullName: string
  email: string
  role: string
  organization: string
}

const SESSION_KEY = 'medlink-session'
const SESSION_STORAGE_KEY = 'medlink-session-temporary'

export function getSession(): MedLinkSession | null {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = window.localStorage.getItem(SESSION_KEY)
  if (raw) {
    try {
      return JSON.parse(raw) as MedLinkSession
    } catch {
      return null
    }
  }

  const temporary = window.sessionStorage.getItem(SESSION_STORAGE_KEY)
  if (!temporary) {
    return null
  }

  try {
    return JSON.parse(temporary) as MedLinkSession
  } catch {
    return null
  }
}

export function saveSession(session: MedLinkSession, persistent = true) {
  window.localStorage.removeItem(SESSION_KEY)
  window.sessionStorage.removeItem(SESSION_STORAGE_KEY)

  const target = persistent ? window.localStorage : window.sessionStorage
  target.setItem(
    persistent ? SESSION_KEY : SESSION_STORAGE_KEY,
    JSON.stringify(session),
  )
}

export function clearSession() {
  window.localStorage.removeItem(SESSION_KEY)
  window.sessionStorage.removeItem(SESSION_STORAGE_KEY)
}
