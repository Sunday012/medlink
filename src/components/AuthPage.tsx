import { Link, useNavigate } from '@tanstack/react-router'
import {
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'
import {
  ArrowLeft,
  Building2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react'

import { getSession, saveSession } from '#/lib/session'

type AuthMode = 'login' | 'signup'

export function AuthPage({ mode }: { mode: AuthMode }) {
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const isSignup = mode === 'signup'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [organization, setOrganization] = useState('')
  const [role, setRole] = useState('care_team')
  const [remember, setRemember] = useState(true)
  const [agreed, setAgreed] = useState(false)

  useEffect(() => {
    setReady(true)
    if (getSession()) {
      navigate({ to: '/dashboard', replace: true })
    }
  }, [navigate])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required.')
      return
    }

    if (isSignup && (!fullName.trim() || !organization.trim())) {
      setError('Full name and organization are required for sign up.')
      return
    }

    if (!agreed) {
      setError('Please accept the MedLink partner terms to continue.')
      return
    }

    const session = {
      fullName: fullName.trim() || email.split('@')[0] || 'MedLink team',
      email: email.trim(),
      role: isSignup ? role : 'care_team',
      organization: organization.trim() || 'MedLink partner',
    }

    saveSession(session, remember)

    navigate({ to: '/dashboard' })
  }

  if (!ready) {
    return null
  }

  return (
    <main className="bg-white text-ink">
      <section className="grid min-h-screen lg:grid-cols-2">
        <BrandPanel />

        <div className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
          <div className="w-full max-w-sm">
            {/* Mobile brand mark */}
            <img
              src="/logo/logo-header-h80.png"
              alt="MedLink"
              className="mb-8 block h-11 w-auto lg:hidden"
            />

            <div className="mb-8">
              <h1 className="m-0 inline-block text-3xl font-extrabold text-ink">
                {isSignup ? 'Sign Up' : 'Log In'}
              </h1>
              <div className="mt-2 h-1 w-14 rounded-full bg-primary" />
            </div>

            <form onSubmit={handleSubmit} className="grid gap-6">
              {isSignup ? (
                <>
                  <Field
                    icon={<User size={18} />}
                    placeholder="Full name"
                    value={fullName}
                    onChange={setFullName}
                    autoComplete="name"
                  />
                  <Field
                    icon={<Building2 size={18} />}
                    placeholder="Organization"
                    value={organization}
                    onChange={setOrganization}
                    autoComplete="organization"
                  />
                  <SelectField
                    value={role}
                    onChange={setRole}
                    options={[
                      { label: 'Care team', value: 'care_team' },
                      { label: 'Clinic desk', value: 'clinic_desk' },
                      { label: 'Hospital intake', value: 'hospital_intake' },
                      { label: 'Ambulance desk', value: 'ambulance_desk' },
                    ]}
                  />
                </>
              ) : null}

              <Field
                icon={<Mail size={18} />}
                placeholder="Email"
                type="email"
                value={email}
                onChange={setEmail}
                autoComplete="email"
              />

              <Field
                icon={<Lock size={18} />}
                placeholder="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={setPassword}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="grid place-items-center text-muted hover:text-primary"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                }
              />

              {!isSignup ? (
                <div className="-mt-2 flex items-center justify-between">
                  <label className="flex items-center gap-2 text-sm font-medium text-muted">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(event) => setRemember(event.target.checked)}
                      className="size-4 rounded border-line text-primary focus:ring-primary"
                    />
                    Keep me signed in
                  </label>
                  <button
                    type="button"
                    className="bg-transparent p-0 text-sm font-bold text-primary"
                  >
                    Forgot password?
                  </button>
                </div>
              ) : null}

              <label className="flex items-start gap-3 text-sm leading-6 text-muted">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(event) => setAgreed(event.target.checked)}
                  className="mt-1 size-4 shrink-0 rounded border-line text-primary focus:ring-primary"
                />
                <span>
                  By continuing, I agree to MedLink's{' '}
                  <TermLink>Terms of Use</TermLink>,{' '}
                  <TermLink>Privacy Policy</TermLink>, and{' '}
                  <TermLink>Data Processing Agreement</TermLink>.
                </span>
              </label>

              {error ? (
                <p className="m-0 rounded-md border border-danger/20 bg-danger/10 px-4 py-3 text-sm font-medium text-danger">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="mx-auto inline-flex h-13 min-w-[220px] items-center justify-center rounded-full bg-primary px-8 text-sm font-bold uppercase tracking-[0.14em] text-white shadow-soft hover:bg-ink"
              >
                {isSignup ? 'Create Account' : 'Sign In'}
              </button>

              <p className="m-0 text-center text-sm font-medium text-muted">
                {isSignup ? 'Already have an account? ' : "Don't have an account? "}
                <Link
                  to={isSignup ? '/login' : '/signup'}
                  className="font-extrabold text-primary underline underline-offset-2"
                >
                  {isSignup ? 'Log in' : 'Sign up'}
                </Link>
              </p>

              <Link
                to="/"
                className="mx-auto inline-flex items-center gap-2 text-sm font-bold text-ink no-underline"
              >
                <ArrowLeft size={18} />
                Back
              </Link>
            </form>
          </div>
        </div>
      </section>
    </main>
  )
}

function BrandPanel() {
  return (
    <div className="relative hidden overflow-hidden bg-mint lg:flex lg:flex-col lg:justify-between lg:px-14 lg:py-16">
      {/* one soft, low-contrast highlight — keeps the panel airy, not a heavy block */}
      <div className="pointer-events-none absolute -right-32 top-1/4 size-96 rounded-full bg-white/40 blur-3xl" />

      <div className="relative max-w-md">
        <img
          src="/logo/logo-header-h120.png"
          alt="MedLink"
          className="h-12 w-auto"
        />
        <p className="mt-14 text-4xl font-extrabold leading-[1.1] text-ink">
          Every care handoff,
          <br />
          one connected network.
        </p>
        <p className="mt-5 max-w-sm text-base leading-7 text-muted">
          Sign in to move a patient from intake to the right receiving desk —
          referrals, QR handoff, and ambulance dispatch in one place.
        </p>
      </div>

      {/* app-preview card, mirroring the referral queue */}
      <div className="relative mt-12 w-full max-w-sm">
        <div className="rounded-2xl border border-white/70 bg-white/80 p-5 shadow-deep backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <ShieldCheck size={20} />
            </span>
            <div>
              <p className="m-0 text-sm font-bold text-ink">Referral #A-2048</p>
              <p className="m-0 text-xs font-medium text-muted">
                Kano General → Aminu Kano Teaching Hospital
              </p>
            </div>
          </div>
          <div className="mt-4 grid gap-2.5">
            <PreviewRow label="Urgency" value="Critical" tone="danger" />
            <PreviewRow label="Specialty" value="Cardiology" tone="primary" />
            <PreviewRow label="Status" value="Received" tone="success" />
          </div>
        </div>
      </div>
    </div>
  )
}

function PreviewRow({
  label,
  value,
  tone,
}: {
  label: string
  value: string
  tone: 'danger' | 'primary' | 'success'
}) {
  const toneClass =
    tone === 'danger'
      ? 'bg-danger/10 text-danger'
      : tone === 'success'
        ? 'bg-success/10 text-success'
        : 'bg-primary/10 text-primary'
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold text-muted">{label}</span>
      <span
        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${toneClass}`}
      >
        {value}
      </span>
    </div>
  )
}

function TermLink({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      className="bg-transparent p-0 font-bold text-primary underline underline-offset-2"
    >
      {children}
    </button>
  )
}

function Field({
  icon,
  placeholder,
  value,
  onChange,
  type = 'text',
  autoComplete,
  trailing,
}: {
  icon: ReactNode
  placeholder: string
  value: string
  onChange: (value: string) => void
  type?: string
  autoComplete?: string
  trailing?: ReactNode
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line pb-2 focus-within:border-primary">
      <span className="text-muted">{icon}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="h-8 w-full border-0 bg-transparent text-base text-ink outline-none placeholder:text-muted/70"
      />
      {trailing}
    </div>
  )
}

function SelectField({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (value: string) => void
  options: Array<{ label: string; value: string }>
}) {
  return (
    <div className="flex items-center gap-3 border-b border-line pb-2 focus-within:border-primary">
      <span className="text-muted">
        <ShieldCheck size={18} />
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-8 w-full border-0 bg-transparent text-base text-ink outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
