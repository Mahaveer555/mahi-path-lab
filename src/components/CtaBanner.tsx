import { Link } from 'react-router-dom'
import { ArrowRight, Phone, HeartPulse } from 'lucide-react'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { useContactActions } from './contactContext'
import { useAppointmentModal } from './appointmentModalContext'
import { Reveal } from './MotionPrimitives'

interface CtaBannerProps {
  title?: string
  highlight?: string
  description?: string
  primaryLabel?: string
  primaryTo?: string
}

/**
 * Full-bleed photographic dark-scrim CTA section matching Shri Hari Hospital's
 * signature "Your Health, Our Mission" closing band.
 */
export function CtaBanner({
  title = 'Your Health,',
  highlight = 'Our Priority',
  description = 'For appointment requests, scan or test availability enquiries, or visit preparation guidance, connect with Kota Sonography Centre or Mahi Path Lab. Bookings are confirmed only after the respective centre responds.',
  primaryLabel = 'Book Appointment',
}: CtaBannerProps) {
  const { handleCallClick } = useContactActions()
  const { openAppointmentModal } = useAppointmentModal()

  return (
    <section className="relative overflow-hidden bg-navy-950">
      <img
        src={MEDIA_ASSETS.waitingArea.src}
        alt={MEDIA_ASSETS.waitingArea.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[#07131d]/72" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <Reveal className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <HeartPulse size={16} className="text-red-300" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-white">
              Kota Sonography Centre &amp; Mahi Path Lab
            </span>
          </div>

          <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
            <span className="block text-red-300 mt-1">{highlight}</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
            {description}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={() => openAppointmentModal('both')}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-royal-700 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-royal-900/30 transition hover:bg-royal-600 cursor-pointer"
            >
              <span>{primaryLabel}</span>
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleCallClick()}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 cursor-pointer"
            >
              <Phone size={16} className="text-red-300" aria-hidden="true" />
              <span>Call / Contact Centre</span>
            </button>
          </div>

          <p className="mt-5 text-xs text-slate-300">
            Prefer the detailed booking page?{' '}
            <Link to="/appointment" className="underline underline-offset-2 text-white hover:text-red-300">
              Open full appointment form
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
