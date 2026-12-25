import { Link } from 'react-router-dom'
import { Target, Eye, HeartHandshake, ShieldCheck, Microscope, Activity, ArrowRight, Info } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal, SectionHeading, HealthcareImage } from '../components/MotionPrimitives'
import { CtaBanner } from '../components/CtaBanner'

const PHILOSOPHY_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Honest Clinical Representation',
    description:
      'Every claim, qualification, test menu, fee, and photo credit is kept accurate and verifiable so patients can make informed decisions.',
  },
  {
    icon: HeartHandshake,
    title: 'Patient Dignity & Privacy',
    description:
      'Diagnostic visits often involve personal health worries. Respectful communication and minimal online data collection safeguard patient comfort.',
  },
  {
    icon: Activity,
    title: 'Thoughtful Coordination',
    description:
      'Presenting Kota Sonography Centre and Mahi Path Lab together helps patients navigate imaging and laboratory enquiries cleanly from one place.',
  },
  {
    icon: Microscope,
    title: 'Orderly Diagnostic Standards',
    description:
      'Emphasis on clean environments, clear preparation checks, and timely communication with referring physicians supports smoother follow-up care.',
  },
]

export function AboutPage() {
  const { sonography, pathology } = SITE_CONFIG.brands

  return (
    <>
      <SeoHead
        title="About Us — Kota Sonography Centre & Mahi Path Lab"
        description="Learn about the patient-focused philosophy, mission, vision, and independent dual-brand structure of Kota Sonography Centre and Mahi Path Lab in Kota, Rajasthan."
        path="/about"
        ogImage={MEDIA_ASSETS.medicalConsultation.src}
      />

      {/* Reference-style Dark Full-Bleed Inner Banner */}
      <PageBanner
        eyebrow="Kota Sonography Centre & Mahi Path Lab"
        title="About Us"
        description={`Clear, patient-first diagnostic information for ${sonography.name} and ${pathology.name} in ${SITE_CONFIG.regionLabel} — preserving each brand's independent verified profile.`}
        imageSrc={MEDIA_ASSETS.imagingSeries.src}
        imageAlt={MEDIA_ASSETS.imagingSeries.alt}
        breadcrumbLabel="About Us"
        accent="royal"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 shadow-xs">
          <Info className="h-4 w-4 shrink-0 text-royal-700 mt-0.5" aria-hidden="true" />
          <span>{SITE_CONFIG.independenceNotice}</span>
        </div>
      </section>

      {/* Brand Introductions */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-(--shadow-card) border-t-4 border-t-royal-700">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-royal-700">
                Brand 1 · Diagnostic Imaging
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900">{sonography.name}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {sonography.summary} Patients seeking physician-advised ultrasound evaluations can review general enquiry categories, understand legal and documentation norms, and submit scheduling requests directly.
              </p>
              <p className="mt-4 rounded-xl bg-royal-50/70 p-3.5 text-xs text-slate-700 border border-royal-700/15">
                {sonography.ownershipNote}
              </p>
              <Link
                to="/sonography"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-royal-700 hover:text-navy-900 transition-colors"
              >
                Visit Sonography Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 shadow-(--shadow-card) border-t-4 border-t-teal-700">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-red-700">
                Brand 2 · Clinical Pathology
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy-900">{pathology.name}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                {pathology.summary} Visitors can browse indicative investigation categories, review general sample-handling guidance, and confirm exact test menus and fees directly once contact details are published.
              </p>
              <p className="mt-4 rounded-xl bg-red-50/70 p-3.5 text-xs text-slate-700 border border-red-700/15">
                {pathology.ownershipNote}
              </p>
              <Link
                to="/pathology"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-red-700 hover:text-navy-900 transition-colors"
              >
                Visit Pathology &amp; Lab Tests
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-navy-900 py-16 lg:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-royal-700/30 text-red-200 ring-1 ring-red-300/25">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-white">Our Mission</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                To support patients and referring physicians in Kota with approachable, transparent, and well-organized diagnostic enquiry experiences across ultrasound imaging and clinical pathology — grounded in respect, hygiene, and accurate communication.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-8 sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-700/35 text-red-200 ring-1 ring-red-300/25">
                <Eye className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                To foster enduring community trust by prioritizing patient reassurance over promotional claims, keeping verified clinical information easy to access, and maintaining calm, modern outpatient standards.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Healthcare Philosophy */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Healthcare Philosophy"
            title="Principles guiding every patient interaction"
            description="Diagnostics shape critical healthcare conversations. Calm clarity matters at every touchpoint."
            accent="teal"
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PHILOSOPHY_PILLARS.map((item, idx) => {
            const Icon = item.icon
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-(--shadow-card)">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-navy-900 border border-slate-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Patient Care Approach & Verified Team Note */}
      <section className="bg-surface border-y border-slate-200/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-sm">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <HealthcareImage
                  src={MEDIA_ASSETS.waitingArea.src}
                  alt={MEDIA_ASSETS.waitingArea.alt}
                  width={MEDIA_ASSETS.waitingArea.width}
                  height={MEDIA_ASSETS.waitingArea.height}
                  className="h-full w-full"
                />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-4">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-royal-700">
              <span className="h-px w-6 bg-royal-700" aria-hidden="true" />
              Team &amp; Verification
            </p>
            <h2 className="font-display text-3xl font-bold text-navy-900">
              Verified clinicians, never fabricated profiles
            </h2>
            <p className="text-[15.5px] leading-relaxed text-slate-600">
              We never display invented doctor names, degrees, registration numbers, or stock headshots posing as real staff. Detailed clinician and technician profiles for both Kota Sonography Centre and Mahi Path Lab will be published as soon as they are formally confirmed.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-royal-700 transition-colors"
              >
                View Team Directory
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
              >
                Explore Facilities
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
