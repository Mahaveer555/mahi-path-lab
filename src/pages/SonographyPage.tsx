import { Link } from 'react-router-dom'
import { Activity, ShieldCheck, Info, FileCheck2, ArrowRight, Phone } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal, SectionHeading, HealthcareImage } from '../components/MotionPrimitives'
import { ServiceCategoryCard } from '../components/ServiceCategoryCard'
import { CtaBanner } from '../components/CtaBanner'
import { useContactActions } from '../components/contactContext'
import { useAppointmentModal } from '../components/appointmentModalContext'

export function SonographyPage() {
  const { sonography } = SITE_CONFIG.brands
  const { handleCallClick } = useContactActions()
  const { openAppointmentModal } = useAppointmentModal()

  return (
    <>
      <SeoHead
        title="Sonography & Ultrasound Services — Kota Sonography Centre"
        description="Explore indicative ultrasound and diagnostic imaging categories, general patient preparation notes, and appointment enquiry options for Kota Sonography Centre in Kota, Rajasthan."
        path="/sonography"
        ogImage={MEDIA_ASSETS.heroDiagnostic.src}
      />

      <PageBanner
        eyebrow={`${sonography.name} · Diagnostic Imaging`}
        title="Sonography Services"
        description={sonography.summary}
        imageSrc={MEDIA_ASSETS.heroDiagnostic.src}
        imageAlt={MEDIA_ASSETS.heroDiagnostic.alt}
        parentBreadcrumb={{ label: 'Services' }}
        breadcrumbLabel="Sonography"
        accent="royal"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
            <Activity className="h-4.5 w-4.5 text-royal-700 shrink-0" aria-hidden="true" />
            <span>Need to confirm scan availability or preparation instructions?</span>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openAppointmentModal('sonography')}
              className="rounded-full bg-royal-700 px-5 py-2 text-xs font-semibold text-white hover:bg-navy-900 transition-colors cursor-pointer"
            >
              Request Slot
            </button>
            <button
              type="button"
              onClick={() => handleCallClick('sonography')}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Phone className="h-3.5 w-3.5 text-royal-700" aria-hidden="true" />
              Call Centre
            </button>
          </div>
        </div>
      </section>

      {/* Honesty / Confirmation Notice */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-royal-50/70 p-4 sm:p-5 text-sm text-navy-900">
          <Info className="h-5 w-5 shrink-0 text-royal-700 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-bold">Important service-verification notice:</strong> The imaging categories listed below are general reference categories only. We do not invent specific available scans, equipment models, charges, or reporting claims. Please confirm directly with <strong>{sonography.name}</strong> before visiting.
          </p>
        </div>
      </section>

      {/* Indicative Service Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <Reveal>
          <SectionHeading
            eyebrow="Imaging Categories"
            title="Reference ultrasound & imaging enquiry categories"
            description="Every entry can be confirmed, customized, or hidden from src/config/siteConfig.ts once Kota Sonography Centre finalizes its verified service menu."
            accent="royal"
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SITE_CONFIG.sonographyCategories.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 2) * 0.05}>
              <ServiceCategoryCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Imaging Facilities & Preparation */}
      <section className="bg-surface border-y border-slate-200/80 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Patient Preparation"
              title="General guidance before your imaging visit"
              description="Specific preparation differs by scan type and physician request. Confirm exact directions with Kota Sonography Centre at the time of scheduling."
              accent="royal"
            />
            <div className="space-y-3 pt-2">
              {[
                {
                  title: 'Carry Your Physician’s Requisition',
                  body: 'Bringing the written prescription ensures the front desk and clinician can confirm the exact study requested by your doctor.',
                },
                {
                  title: 'Ask About Fasting or Bladder Filling',
                  body: 'Do not guess preparation rules. Always verify whether fasting, water intake, or no special preparation applies for your prescribed scan.',
                },
                {
                  title: 'Bring Prior Relevant Reports',
                  body: 'If your doctor advised follow-up imaging, previous relevant scan reports can support clinical continuity.',
                },
                {
                  title: 'Wear Comfortable Attire',
                  body: 'Loose, two-piece clothing typically makes diagnostic positioning simpler and more comfortable.',
                },
              ].map((step) => (
                <div key={step.title} className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-white p-4">
                  <FileCheck2 className="h-5 w-5 shrink-0 text-royal-700 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-navy-900">{step.title}</h3>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
              <ShieldCheck className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="font-bold">Legal Compliance:</strong> {SITE_CONFIG.complianceNotice}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-[4/3]">
                <HealthcareImage
                  src={MEDIA_ASSETS.ultrasoundMonitor.src}
                  alt={MEDIA_ASSETS.ultrasoundMonitor.alt}
                  width={MEDIA_ASSETS.ultrasoundMonitor.width}
                  height={MEDIA_ASSETS.ultrasoundMonitor.height}
                  className={`h-full w-full ${MEDIA_ASSETS.ultrasoundMonitor.objectPosition}`}
                />
              </div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-[4/3]">
                <HealthcareImage
                  src={MEDIA_ASSETS.radiologyReview.src}
                  alt={MEDIA_ASSETS.radiologyReview.alt}
                  width={MEDIA_ASSETS.radiologyReview.width}
                  height={MEDIA_ASSETS.radiologyReview.height}
                  className={`h-full w-full ${MEDIA_ASSETS.radiologyReview.objectPosition}`}
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-[16/10]">
              <HealthcareImage
                src={MEDIA_ASSETS.heroDiagnostic.src}
                alt={MEDIA_ASSETS.heroDiagnostic.alt}
                width={MEDIA_ASSETS.heroDiagnostic.width}
                height={MEDIA_ASSETS.heroDiagnostic.height}
                className="h-full w-full"
              />
            </div>
            {!SITE_CONFIG.isActualCentrePhoto && (
              <p className="text-xs text-slate-500">{SITE_CONFIG.photoDisclosure}</p>
            )}
            <Link
              to="/facilities"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-royal-700 hover:text-navy-900 transition-colors"
            >
              View all facilities &amp; equipment imagery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Need to check ultrasound slot availability?"
        description="Submit a brief appointment enquiry for Kota Sonography Centre with your preferred date and time window. Bookings are confirmed only after the centre responds."
        primaryLabel="Request Imaging Enquiry"
        primaryTo="/appointment?service=sonography"
      />
    </>
  )
}
