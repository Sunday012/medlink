import { createFileRoute } from '@tanstack/react-router'
import {
  Ambulance,
  BadgeCheck,
  ClipboardList,
  CloudCog,
  Cross,
  MapPinned,
  QrCode,
} from 'lucide-react'

export const Route = createFileRoute('/about')({
  component: About,
})

const protocolCards = [
  {
    icon: <ClipboardList size={22} />,
    title: 'Patient intake',
    text: 'Clinics create patient records and keep enough context for safe referral handoff.',
  },
  {
    icon: <Cross size={22} />,
    title: 'Triage decision',
    text: 'Symptoms and test results are evaluated against active clinical rules.',
  },
  {
    icon: <MapPinned size={22} />,
    title: 'Facility matching',
    text: 'Receiving care is selected by facility type, specialty, beds, and distance.',
  },
  {
    icon: <QrCode size={22} />,
    title: 'QR verification',
    text: 'Receiving hospitals scan and confirm the referral at arrival.',
  },
  {
    icon: <Ambulance size={22} />,
    title: 'Dispatch support',
    text: 'Critical referrals can move into ambulance request and status tracking.',
  },
  {
    icon: <CloudCog size={22} />,
    title: 'Offline sync',
    text: 'Queued actions reconcile when connectivity returns, preserving field work.',
  },
]

function About() {
  return (
    <main className="bg-canvas text-ink">
      <section className="page-wrap grid gap-6 px-4 py-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] bg-ink p-6 text-white shadow-deep sm:p-8">
          <p className="m-0 text-sm font-bold uppercase tracking-[0.28em] text-cyan">
            Protocol
          </p>
          <h1 className="m-0 mt-5 text-5xl font-bold leading-none sm:text-6xl">
            One clinical trail from first touch to receiving desk.
          </h1>
          <p className="m-0 mt-6 text-lg leading-8 text-white/72">
            MedLink AI connects patient intake, triage decisions, facility
            matching, ambulance dispatch, and offline queue recovery into a
            single referral workflow.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {protocolCards.map((card) => (
            <article
              key={card.title}
              className="rounded-[1.5rem] border border-line bg-white p-5 shadow-subtle"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                {card.icon}
              </span>
              <h2 className="m-0 mt-5 text-xl font-bold text-ink">
                {card.title}
              </h2>
              <p className="m-0 mt-3 text-sm leading-6 text-muted">
                {card.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-wrap px-4 pb-16">
        <div className="rounded-[2rem] bg-lavender p-6 shadow-soft sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-center">
            <div>
              <p className="m-0 text-sm font-bold uppercase tracking-[0.24em] text-primary">
                Operating stance
              </p>
              <h2 className="m-0 mt-3 text-3xl font-bold text-ink">
                Built for real clinic conditions.
              </h2>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {[
                'Care teams see the latest referral movement.',
                'Weak network moments do not erase work in progress.',
                'The interface stays calm when decisions are urgent.',
              ].map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-3xl bg-white p-4 text-sm font-semibold leading-6 text-ink shadow-subtle"
                >
                  <BadgeCheck className="mt-0.5 shrink-0 text-success" size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
