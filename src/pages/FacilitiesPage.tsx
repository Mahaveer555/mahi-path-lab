import { Link } from 'react-router-dom'
import { ArrowRight, Info, Activity, FlaskConical, Sofa } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal, HealthcareImage } from '../components/MotionPrimitives'
import { CtaBanner } from '../components/CtaBanner'

const FACILITY_SHOWCASES = [
  {
    id: 'imaging-suites',
    eyebrow: 'Kota Sonography Centre · Illustrative Showcase',
    title: 'Diagnostic Ultrasound Suites',
    description:
      'Representative imagery illustrating bright, uncluttered examination spaces where patients can feel calm during ultrasound visits. Specific room counts and equipment models will be updated only once verified.',
    icon: Activity,
    accentClass: 'text-royal-700',
    primaryImage: MEDIA_ASSETS.heroDiagnostic,
    secondaryImage: MEDIA_ASSETS.sonographyMachine,
    bullets: [
      'Privacy-conscious examination environment',
      'Organized probe & console ergonomics',
      'Calm ambient lighting to reduce anxiety',
    ],
  },
  {
    id: 'pathology-spaces',
    eyebrow: 'Mahi Path Lab · Illustrative Showcase',
    title: 'Laboratory & Sample Collection Spaces',
    description:
      'Representative diagnostic laboratory photography showing hygienic blood collection practices, calibrated bench instruments, and structured sample handling workflows.',
    icon: FlaskConical,
    accentClass: 'text-red-700',
    primaryImage: MEDIA_ASSETS.bloodCollection,
    secondaryImage: MEDIA_ASSETS.precisionPipettes,
    bullets: [
      'Sterile, padded sample collection setup',
      'Orderly reagent & glassware organization',
      'Protective glove & hygiene focus',
    ],
  },
  {
    id: 'waiting-lounges',
    eyebrow: 'Patient Experience · Illustrative Showcase',
    title: 'Waiting Areas & Consultation Spaces',
    description:
      'Calm arrival spaces and reassuring consultation desks help patients and accompanying family members navigate scheduling, preparation questions, and follow-up guidance smoothly.',
    icon: Sofa,
    accentClass: 'text-navy-700',
    primaryImage: MEDIA_ASSETS.waitingArea,
    secondaryImage: MEDIA_ASSETS.medicalConsultation,
    bullets: [
      'Quiet, clearly arranged waiting corridor',
      'Respectful one-on-one enquiry guidance',
      'Accessible layout emphasis',
    ],
  },
]

export function FacilitiesPage() {
  return (
    <>
      <SeoHead
        title="Facilities & Equipment — Kota Sonography Centre & Mahi Path Lab"
        description="Explore illustrative facility and equipment showcases covering ultrasound rooms, clinical pathology benches, sample collection areas, and calm waiting lounges."
        path="/facilities"
        ogImage={MEDIA_ASSETS.waitingArea.src}
      />

      <PageBanner
        eyebrow="Diagnostic Infrastructure"
        title="Facilities & Equipment"
        description="Illustrative visual overview of diagnostic imaging suites, sample collection environments, laboratory benches, and patient waiting areas."
        imageSrc={MEDIA_ASSETS.waitingArea.src}
        imageAlt={MEDIA_ASSETS.waitingArea.alt}
        breadcrumbLabel="Facilities"
        accent="teal"
      />

      {!SITE_CONFIG.isActualCentrePhoto && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
          <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 shadow-xs">
            <Info className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-navy-900">Photo transparency:</strong>{' '}
              {SITE_CONFIG.photoDisclosure} Specific equipment brands, room specs, and accreditation details are not claimed until formally confirmed.
            </span>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20 lg:space-y-28">
        {FACILITY_SHOWCASES.map((section, idx) => {
          const Icon = section.icon
          const reverse = idx % 2 === 1
          return (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              <Reveal className={`lg:col-span-5 space-y-5 ${reverse ? 'lg:order-2' : ''}`}>
                <span className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.13em] ${section.accentClass}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {section.eyebrow}
                </span>
                <h2 className="font-display text-3xl font-bold text-navy-900 leading-tight">
                  {section.title}
                </h2>
                <p className="text-[15.5px] leading-relaxed text-slate-600">{section.description}</p>
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-700 shrink-0" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-royal-700 transition-colors"
                  >
                    Inspect full photo gallery
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.08} className={`lg:col-span-7 grid grid-cols-12 gap-4 ${reverse ? 'lg:order-1' : ''}`}>
                <div className="col-span-8 overflow-hidden rounded-3xl border border-slate-200 bg-surface aspect-[4/3] shadow-sm">
                  <HealthcareImage
                    src={section.primaryImage.src}
                    alt={section.primaryImage.alt}
                    width={section.primaryImage.width}
                    height={section.primaryImage.height}
                    className={`h-full w-full ${section.primaryImage.objectPosition ?? 'object-center'}`}
                  />
                </div>
                <div className="col-span-4 overflow-hidden rounded-3xl border border-slate-200 bg-surface shadow-sm">
                  <HealthcareImage
                    src={section.secondaryImage.src}
                    alt={section.secondaryImage.alt}
                    width={section.secondaryImage.width}
                    height={section.secondaryImage.height}
                    className={`h-full w-full ${section.secondaryImage.objectPosition ?? 'object-center'}`}
                  />
                </div>
              </Reveal>
            </section>
          )
        })}
      </div>

      {/* Extra Lab Detail Strip */}
      <section className="bg-surface border-y border-slate-200/80 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[MEDIA_ASSETS.sampleTubes, MEDIA_ASSETS.labGlassware, MEDIA_ASSETS.imagingSeries].map((asset) => (
              <figure key={asset.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
                <div className="aspect-[4/3] overflow-hidden bg-surface">
                  <HealthcareImage
                    src={asset.src}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    className="h-full w-full"
                  />
                </div>
                <figcaption className="p-4">
                  <p className="font-display text-sm font-bold text-navy-900">{asset.title}</p>
                  <p className="mt-1 text-xs text-slate-600">{asset.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
