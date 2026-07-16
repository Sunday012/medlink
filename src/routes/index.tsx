import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  ChevronRight,
  Clock,
  HeartPulse,
  MapPin,
  Network,
  QrCode,
  Quote,
  ShieldCheck,
} from 'lucide-react'
import type { ReactNode } from 'react'

export const Route = createFileRoute('/')({ component: HomeRoute })

function HomeRoute() {
  return (
    <main className="bg-white text-ink">
      <section className="relative min-h-[520px] overflow-hidden bg-ink text-white">
        <img
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2400&q=85"
          alt="Care team coordinating a patient transfer"
          className="absolute inset-0 h-full w-full object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-ink/18 to-ink/88" />

        <div className="page-wrap relative flex min-h-[520px] items-center justify-center px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-5xl text-center">
            <p className="m-0 text-sm font-bold uppercase tracking-[0.32em] text-cyan">
              MedLink referral network
            </p>
            <h1 className="m-0 mt-6 text-4xl font-extrabold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
              We&apos;re here when you need us
              <span className="block sm:inline"> — for every care handoff.</span>
            </h1>
            <p className="m-0 mt-6 mx-auto max-w-3xl text-lg leading-8 text-white/80 sm:text-xl">
              MedLink gives clinics, hospitals, and transport teams one place
              to move a patient from intake to the right receiving desk.
            </p>
          </div>
        </div>
      </section>

      <section className="page-wrap relative z-10 -mt-8 px-4 pb-10">
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard
            icon={<HeartPulse size={28} />}
            title="Clinical intake"
            text="Capture symptoms, history, and urgency in a structured flow that keeps the referral clear."
            image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
            tint="blue"
          />
          <FeatureCard
            icon={<MapPin size={28} />}
            title="Facility routing"
            text="Match the next care stop by specialty, bed availability, and destination readiness."
            image="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80"
            tint="mint"
          />
          <FeatureCard
            icon={<BadgeCheck size={28} />}
            title="Arrival confirmation"
            text="Use QR verification and status updates so the sending clinic and receiving team stay aligned."
            image="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=900&q=80"
            tint="sage"
          />
        </div>
      </section>

      <section className="page-wrap grid gap-6 px-4 py-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="rounded-lg border border-line bg-canvas p-6">
          <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-primary">
            Why MedLink
          </p>
          <h2 className="m-0 mt-3 text-3xl font-bold text-ink">
            Built for referral teams that need the next step to stay visible.
          </h2>
          <p className="m-0 mt-4 text-sm leading-7 text-muted">
            Instead of chasing calls, paper notes, and scattered messages,
            teams can move a patient with one shared handoff flow.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            'Frontline teams can start faster.',
            'Receiving facilities see the next step clearly.',
            'Ambulance movement stays tied to the referral.',
            'Offline work can be recovered when service returns.',
          ].map((item) => (
            <div
              key={item}
              className="flex gap-3 rounded-md border border-line bg-white p-4 text-sm font-semibold leading-6 text-ink"
            >
              <ShieldCheck className="mt-0.5 shrink-0 text-primary" size={18} />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* Social proof — pattern adapted from the Hims "Success is the standard" section */}
      <section className="bg-canvas">
        <div className="page-wrap px-4 py-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-primary">
              Why it holds up
            </p>
            <h2 className="m-0 mt-3 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
              Every handoff, accounted for.
            </h2>
            <p className="m-0 mt-4 text-base leading-7 text-muted">
              When a patient moves between desks, nothing should fall through.
              MedLink keeps the referral, the routing, and the arrival tied to a
              single record — from the first intake to the receiving team.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <TestimonialCard
              quote="The receiving desk sees the patient before they arrive."
              name="Intake lead"
              org="Partner clinic"
            />
            <StatCard />
            <TestimonialCard
              quote="No more chasing calls just to confirm a bed is open."
              name="Charge nurse"
              org="Receiving hospital"
            />
          </div>

          <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-muted">
            Testimonials shown are illustrative placeholders — swap in verified
            partner quotes before launch. Figures describe the MedLink handoff
            model, not audited service metrics.
          </p>
        </div>
      </section>

      {/* Captioned image tiles — pattern adapted from the ProxyMedicine "Why choose" grid */}
      <section className="page-wrap px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-primary">
            The handoff, step by step
          </p>
          <h2 className="m-0 mt-3 text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
            Why care teams choose MedLink
          </h2>
          <p className="m-0 mt-4 text-base leading-7 text-muted">
            Every plan fits the way your desk already works — and moves the
            patient to where they need to be next.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <ShowcaseTile
            image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
            icon={<Clock size={18} />}
            caption="Start a referral in under two minutes."
          />
          <ShowcaseTile
            image="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=900&q=80"
            icon={<Network size={18} />}
            caption="Route to the right receiving desk."
          />
          <ShowcaseTile
            image="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80"
            icon={<QrCode size={18} />}
            caption="Confirm arrival with a QR scan."
          />
        </div>
      </section>

      {/* Resource hub — pattern adapted from the Cleveland Clinic "Health Library" block */}
      <section className="page-wrap px-4 py-8">
        <div className="grid overflow-hidden rounded-lg border border-line lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center bg-gradient-to-br from-primary to-ink p-8 text-white lg:p-10">
            <span className="grid size-12 place-items-center rounded-md bg-white/12 text-white">
              <BookOpen size={22} />
            </span>
            <h2 className="m-0 mt-5 text-3xl font-bold">MedLink resource hub</h2>
            <p className="m-0 mt-3 max-w-sm text-sm leading-7 text-white/75">
              Playbooks, security documentation, and integration guides for
              every desk in the network.
            </p>
          </div>

          <div className="bg-canvas p-8 lg:p-10">
            <div className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {[
                'For clinics',
                'For hospitals',
                'For transport teams',
                'Security & compliance',
                'API & integrations',
                'Support center',
              ].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="flex items-center justify-between gap-3 border-b border-line py-3 text-sm font-semibold text-ink no-underline hover:text-primary"
                >
                  {item}
                  <ChevronRight size={16} className="shrink-0 text-primary" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="page-wrap px-4 pb-16">
        <div className="rounded-lg bg-ink p-6 text-white lg:p-8">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-cyan">
                For care teams
              </p>
              <h2 className="m-0 mt-3 text-3xl font-bold">
                The operational console sits behind the front door.
              </h2>
              <p className="m-0 mt-4 max-w-2xl text-sm leading-7 text-white/72">
                Log in when you need the live referral queue, intake form, QR
                handoff, ambulance dispatch, and sync tools.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/login"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-bold text-ink no-underline"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/18 bg-white/10 px-6 text-sm font-bold text-white no-underline"
              >
                Sign up
              </Link>
              <Link
                to="/dashboard"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-bold text-white no-underline"
              >
                Open dashboard
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function FeatureCard({
  icon,
  title,
  text,
  image,
  tint,
}: {
  icon: ReactNode
  title: string
  text: string
  image: string
  tint: 'blue' | 'mint' | 'sage'
}) {
  const overlay = {
    blue: 'from-sky-500/18 via-sky-200/10 to-white/0',
    mint: 'from-emerald-500/14 via-emerald-200/10 to-white/0',
    sage: 'from-lime-500/14 via-lime-200/10 to-white/0',
  }[tint]

  const iconBg = {
    blue: 'bg-sky-50 text-primary',
    mint: 'bg-emerald-50 text-success',
    sage: 'bg-lime-50 text-success',
  }[tint]

  return (
    <article className="overflow-hidden rounded-lg border border-line bg-white">
      <div className={`relative h-56 bg-canvas`}>
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-t ${overlay}`} />
        <span className={`absolute bottom-4 left-4 grid size-12 place-items-center rounded-md ${iconBg}`}>
          {icon}
        </span>
      </div>
      <div className="p-5">
        <h2 className="m-0 text-2xl font-bold text-ink">{title}</h2>
        <p className="m-0 mt-3 text-sm leading-6 text-muted">{text}</p>
      </div>
    </article>
  )
}

function TestimonialCard({
  quote,
  name,
  org,
}: {
  quote: string
  name: string
  org: string
}) {
  return (
    <article className="flex min-h-[300px] flex-col justify-between rounded-lg border border-line bg-white p-7">
      <Quote className="text-primary/25" size={40} />
      <p className="m-0 mt-4 text-2xl font-bold leading-snug text-primary">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="mt-8">
        <p className="m-0 text-sm font-bold text-ink">{name}</p>
        <p className="m-0 text-sm font-medium text-muted">{org}</p>
      </div>
    </article>
  )
}

function StatCard() {
  return (
    <article className="flex min-h-[300px] flex-col rounded-lg bg-ink p-7 text-white">
      <p className="m-0 text-sm font-bold uppercase tracking-[0.2em] text-cyan">
        One patient, one thread
      </p>
      <div className="mt-auto">
        <p className="m-0 text-6xl font-extrabold leading-none">100%</p>
        <p className="m-0 mt-2 text-sm font-semibold text-white/72">
          of the handoff on a single shared record
        </p>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/12 pt-5 text-center">
        {[
          { value: '4', label: 'team roles' },
          { value: '5', label: 'statuses' },
          { value: 'QR', label: 'verified' },
        ].map((stat) => (
          <div key={stat.label}>
            <p className="m-0 text-xl font-extrabold">{stat.value}</p>
            <p className="m-0 mt-1 text-xs font-medium text-white/60">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </article>
  )
}

function ShowcaseTile({
  image,
  icon,
  caption,
}: {
  image: string
  icon: ReactNode
  caption: string
}) {
  return (
    <article className="relative h-80 overflow-hidden rounded-lg bg-ink">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/35 to-ink/0" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="grid size-10 place-items-center rounded-md bg-white/15 text-white backdrop-blur">
          {icon}
        </span>
        <p className="m-0 mt-3 text-2xl font-bold leading-snug text-white">
          {caption}
        </p>
      </div>
    </article>
  )
}
