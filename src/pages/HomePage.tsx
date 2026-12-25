import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Activity,
  FlaskConical,
  ShieldCheck,
  HeartHandshake,
  Sparkles,
  FileText,
  Clock,
  CheckCircle2,
  MapPin,
  Info,
  Quote,
  Stethoscope,
  Building2,
} from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { Reveal, RevealSide, SectionHeading, HealthcareImage } from '../components/MotionPrimitives'
import { FaqAccordion } from '../components/FaqAccordion'
import { CtaBanner } from '../components/CtaBanner'
import { useContactActions } from '../components/contactContext'
import { useAppointmentModal } from '../components/appointmentModalContext'
import { EASE_CLINICAL } from '../lib/motion'

const HERO_SLIDES = [
  {
    image: MEDIA_ASSETS.indianDoctorHero.src,
    alt: MEDIA_ASSETS.indianDoctorHero.alt,
    eyebrow: 'KOTA SONOGRAPHY CENTRE & MAHI PATH LAB',
    title: 'Compassionate Care,',
    highlight: 'Trusted Diagnostics',
    description:
      'One calm, unified patient portal for Kota Sonography Centre and Mahi Path Lab in Kota, Rajasthan — helping you explore imaging and pathology categories, prepare confidently, and request appointments.',
    accent: 'royal' as const,
    objectPos: 'object-[50%_14%] lg:object-[50%_18%]',
    backdrop: 'bg-white',
    serviceKey: 'both' as const,
  },
  {
    image: MEDIA_ASSETS.indianClinicalReview.src,
    alt: MEDIA_ASSETS.indianClinicalReview.alt,
    eyebrow: 'KOTA SONOGRAPHY CENTRE · DIAGNOSTIC IMAGING',
    title: 'Attentive Imaging,',
    highlight: 'Calm Examination Spaces',
    description:
      'Explore general ultrasound and imaging enquiry categories, understand legal documentation norms, and confirm exact scan availability and preparation steps directly with Kota Sonography Centre.',
    accent: 'royal' as const,
    objectPos: 'object-[50%_12%] lg:object-[50%_14%]',
    backdrop: 'bg-white',
    serviceKey: 'sonography' as const,
  },
  {
    image: MEDIA_ASSETS.indianPatientExam.src,
    alt: MEDIA_ASSETS.indianPatientExam.alt,
    eyebrow: 'MAHI PATH LAB · CLINICAL PATHOLOGY',
    title: 'Organized Pathology,',
    highlight: 'Hygienic Sample Collection',
    description:
      'Browse structured blood test and clinical pathology categories with clear pre-visit preparation guidance. Exact test menus, fees, and report schedules are confirmed directly by Mahi Path Lab.',
    accent: 'teal' as const,
    objectPos: 'object-top lg:object-[60%_10%]',
    backdrop: 'bg-white',
    serviceKey: 'pathology' as const,
  },
]

const WHY_CHOOSE_ITEMS = [
  {
    icon: Activity,
    title: 'Diagnostic Imaging Portal',
    description:
      'Clear enquiry categories for Kota Sonography Centre covering physician-advised ultrasound evaluations and preparation checks.',
    accent: 'royal' as const,
  },
  {
    icon: FlaskConical,
    title: 'Clinical Pathology Guide',
    description:
      'Searchable blood test and laboratory categories for Mahi Path Lab without unverified package prices or invented turnaround promises.',
    accent: 'teal' as const,
  },
  {
    icon: Sparkles,
    title: 'Hygiene-First Environment',
    description:
      'Dedicated focus on clean examination suites, padded sample collection setups, and orderly outpatient diagnostic routines.',
    accent: 'royal' as const,
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Care Focus',
    description:
      'Reassuring, plain-English information helps patients and families feel calm and prepared before travelling in Kota.',
    accent: 'teal' as const,
  },
  {
    icon: Stethoscope,
    title: 'Prescription-Aligned Visits',
    description:
      'Patients are guided to carry referring physician slips and confirm exact tests, fasting rules, and required documents beforehand.',
    accent: 'royal' as const,
  },
  {
    icon: ShieldCheck,
    title: 'Verified Transparency',
    description:
      'Addresses, phone numbers, doctor credentials, timings, and genuine patient reviews appear only once officially confirmed.',
    accent: 'teal' as const,
  },
]

export function HomePage() {
  const { handleCallClick } = useContactActions()
  const { openAppointmentModal } = useAppointmentModal()
  const { sonography, pathology } = SITE_CONFIG.brands

  const [slideIndex, setSlideIndex] = useState(0)
  const [reviewIndex, setReviewIndex] = useState(0)
  const testimonials = SITE_CONFIG.testimonials

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5800)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (testimonials.length <= 1) return
    const timer = window.setInterval(() => {
      setReviewIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [testimonials.length])

  const activeSlide = HERO_SLIDES[slideIndex]
  const nextSlide = () => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)
  const prevSlide = () => setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)

  return (
    <>
      <SeoHead
        title="Kota Sonography Centre & Mahi Path Lab | Diagnostic Healthcare in Kota"
        description="Unified diagnostic healthcare website for Kota Sonography Centre and Mahi Path Lab in Kota, Rajasthan. Explore ultrasound and pathology categories, facilities, and appointment requests."
        path="/"
        ogImage={MEDIA_ASSETS.heroDiagnostic.src}
      />

      {/* 1. FULL-BLEED CROSS-FADING HERO SLIDER (Indian healthcare photography) */}
      <section
        className={`relative w-full overflow-hidden transition-colors duration-700 ${activeSlide.backdrop}`}
        aria-label="Featured diagnostic services"
      >
        <div className="relative min-h-[72vh] sm:min-h-[76vh] lg:min-h-[82vh] w-full">
          <AnimatePresence mode="wait">
            <motion.img
              key={activeSlide.image}
              src={activeSlide.image}
              alt={activeSlide.alt}
              initial={{ opacity: 0.25, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_CLINICAL }}
              className={`absolute inset-0 lg:left-[30%] lg:w-[70%] h-full w-full object-cover lg:[mask-image:linear-gradient(to_right,transparent_0%,black_28%,black_100%)] ${activeSlide.objectPos}`}
            />
          </AnimatePresence>

          {/* Subtle mobile light scrim; on desktop the soft mask blends seamlessly into pure white */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/15 lg:from-white lg:via-white/35 lg:to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-950/35 to-transparent lg:hidden"
          />

          <div className="relative z-10 mx-auto flex min-h-[72vh] sm:min-h-[76vh] lg:min-h-[82vh] max-w-7xl items-center px-5 pb-16 pt-10 sm:px-8 lg:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.eyebrow}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="max-w-xl lg:max-w-2xl"
              >
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/92 px-3.5 py-1.5 shadow-md backdrop-blur-sm">
                  <span
                    className={`h-2 w-2 rounded-full shrink-0 ${
                      activeSlide.accent === 'teal' ? 'bg-red-700' : 'bg-royal-700'
                    }`}
                  />
                  <span className="text-[10.5px] sm:text-xs font-bold tracking-[0.09em] text-slate-800">
                    {activeSlide.eyebrow}
                  </span>
                </div>

                <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.65rem]">
                  {activeSlide.title}
                  <span
                    className={`mt-1.5 block ${
                      activeSlide.accent === 'teal' ? 'text-red-700' : 'text-royal-700'
                    }`}
                  >
                    {activeSlide.highlight}
                  </span>
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                  {activeSlide.description}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => openAppointmentModal(activeSlide.serviceKey)}
                    className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-xl transition duration-200 cursor-pointer ${
                      activeSlide.accent === 'teal'
                        ? 'bg-red-700 shadow-red-700/20 hover:bg-red-800'
                        : 'bg-royal-700 shadow-red-600/20 hover:bg-navy-900'
                    }`}
                  >
                    <span>Book Appointment</span>
                    <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCallClick(activeSlide.serviceKey === 'both' ? undefined : activeSlide.serviceKey)
                    }
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/95 px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-md backdrop-blur-sm transition hover:bg-white hover:border-navy-700/40 cursor-pointer"
                  >
                    <Phone size={16} className="text-red-700" />
                    <span>Call / Enquire</span>
                  </button>
                </div>

                {/* Two signature frosted quick-info chips */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
                    <Building2 size={18} className="text-royal-700 shrink-0" />
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-wide text-slate-500">
                        Services Portal
                      </p>
                      <p className="text-xs font-bold text-slate-900">Imaging &amp; Pathology</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
                    <MapPin size={18} className="text-red-700 shrink-0" />
                    <div>
                      <p className="text-[10.5px] font-medium uppercase tracking-wide text-slate-500">
                        Location
                      </p>
                      <p className="text-xs font-bold text-slate-900">{SITE_CONFIG.regionLabel}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Prev / Next Buttons */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero slide"
            className="hidden sm:inline-flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-800 shadow-lg backdrop-blur-sm hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero slide"
            className="hidden sm:inline-flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-800 shadow-lg backdrop-blur-sm hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Pagination Pill Dots */}
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-navy-950/35 px-3 py-1.5 backdrop-blur-xs">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.eyebrow}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === slideIndex ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT SPLIT SECTION (Matches reference Qh grid-[1.15fr_0.85fr]) */}
      <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <RevealSide from="left" className="relative">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-lg shadow-navy-950/8">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <HealthcareImage
                    src={MEDIA_ASSETS.indianPatientExam.src}
                    alt={MEDIA_ASSETS.indianPatientExam.alt}
                    width={MEDIA_ASSETS.indianPatientExam.width}
                    height={MEDIA_ASSETS.indianPatientExam.height}
                    className={`h-full w-full ${MEDIA_ASSETS.indianPatientExam.objectPosition}`}
                  />
                </div>
              </div>
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-5 -left-5 -z-10 h-24 w-24 rounded-full bg-royal-50 border border-red-100"
              />
              {!SITE_CONFIG.isActualCentrePhoto && (
                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
                  <Info className="h-3.5 w-3.5 text-red-700 shrink-0" />
                  <span>Illustrative diagnostic photography shown until actual centre photos are uploaded.</span>
                </div>
              )}
            </RevealSide>

            <RevealSide from="right" delay={0.08}>
              <SectionHeading
                eyebrow="About Both Centres"
                title="Compassionate Diagnostics With"
                highlight="Clear, Honest Guidance"
                description={`This unified website presents ${sonography.name} and ${pathology.name} together so families in ${SITE_CONFIG.regionLabel} can explore diagnostic imaging and clinical pathology information easily in one place.`}
                accent="royal"
              />
              <div className="mt-5 space-y-2.5 text-sm text-slate-600">
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-royal-700 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">{sonography.name}</strong> — Diagnostic imaging enquiry categories, prep guidance, and legal compliance notices.
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-red-700 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">{pathology.name}</strong> — Organized pathology test categories, sample collection guidance, and verification status.
                  </span>
                </p>
              </div>
              <p className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
                {SITE_CONFIG.independenceNotice}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-royal-700 transition-colors"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-800 hover:border-royal-700 hover:text-royal-700 transition-colors"
                >
                  Contact Details
                </Link>
              </div>
            </RevealSide>
          </div>
        </div>
      </section>

      {/* 3. SERVICES / DEPARTMENTS SHOWCASE (bg-slate-50, 2-col featured + clean grid) */}
      <section className="overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Services"
              title="Comprehensive Diagnostic Care Under"
              highlight="One Unified Portal"
              description="Explore both dedicated brands and their indicative reference categories. Exact scan availability, laboratory test menus, fees, and timings are confirmed directly by each centre."
              align="center"
              accent="royal"
            />
          </Reveal>

          {/* Primary 2-Column Brand Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal delay={0.04}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <HealthcareImage
                    src={MEDIA_ASSETS.sonographyMachine.src}
                    alt={MEDIA_ASSETS.sonographyMachine.alt}
                    width={MEDIA_ASSETS.sonographyMachine.width}
                    height={MEDIA_ASSETS.sonographyMachine.height}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${MEDIA_ASSETS.sonographyMachine.objectPosition}`}
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy-900/92 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    <Activity className="h-3.5 w-3.5 text-red-300" />
                    Diagnostic Imaging
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-slate-900">{sonography.name}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600 flex-1">{sonography.summary}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to="/sonography"
                      className="inline-flex items-center gap-2 rounded-full bg-royal-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-navy-900 transition-colors"
                    >
                      View Imaging Services
                      <ArrowRight size={15} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openAppointmentModal('sonography')}
                      className="text-xs sm:text-sm font-semibold text-royal-700 hover:underline cursor-pointer"
                    >
                      Book Enquiry
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <HealthcareImage
                    src={MEDIA_ASSETS.sampleVial.src}
                    alt={MEDIA_ASSETS.sampleVial.alt}
                    width={MEDIA_ASSETS.sampleVial.width}
                    height={MEDIA_ASSETS.sampleVial.height}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105 object-center"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-slate-900/92 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    <FlaskConical className="h-3.5 w-3.5 text-red-200" />
                    Clinical Pathology
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold text-slate-900">{pathology.name}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-slate-600 flex-1">{pathology.summary}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      to="/pathology"
                      className="inline-flex items-center gap-2 rounded-full bg-red-700 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors"
                    >
                      View Lab Categories
                      <ArrowRight size={15} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openAppointmentModal('pathology')}
                      className="text-xs sm:text-sm font-semibold text-red-700 hover:underline cursor-pointer"
                    >
                      Book Enquiry
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>

          {/* 6 Horizontal Split Photo Cards — matching reference "Comprehensive Care Under One Roof" */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              ...SITE_CONFIG.sonographyCategories.slice(0, 3),
              ...SITE_CONFIG.pathologyCategories.slice(0, 3),
            ].map((item, idx) => {
              const isSonography = item.brand === 'sonography'
              return (
                <Reveal key={item.id} delay={(idx % 2) * 0.05}>
                  <Link
                    to={isSonography ? '/sonography' : '/pathology'}
                    className={`group grid h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:grid-cols-[0.42fr_0.58fr] ${
                      isSonography ? 'hover:border-red-200' : 'hover:border-red-200'
                    }`}
                  >
                    <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[210px] w-full overflow-hidden bg-slate-100">
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                          item.imagePosition ?? 'object-center'
                        }`}
                      />
                    </div>
                    <div className="flex flex-col justify-center p-6 sm:p-7">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10.5px] font-bold uppercase tracking-[0.11em] ${
                            isSonography ? 'text-royal-700' : 'text-red-700'
                          }`}
                        >
                          {isSonography ? sonography.shortName : pathology.shortName}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                          <Clock className="h-3 w-3" />
                          Confirm
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg sm:text-[1.18rem] font-bold text-slate-900 leading-snug group-hover:text-royal-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-[13.5px] leading-6 text-slate-600">
                        {item.shortDescription}
                      </p>
                      <span
                        className={`mt-4 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold ${
                          isSonography ? 'text-royal-700' : 'text-red-700'
                        }`}
                      >
                        View Service{' '}
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US (Matches reference Zv 6-card icon-flip + dark 3-column summary bar) */}
      <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Care That Puts"
              highlight="Patients First"
              description="Thoughtful organization, hygiene focus, and honest verified details bring peace of mind to diagnostic imaging and pathology visits."
              align="center"
              accent="royal"
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon
              const isTeal = item.accent === 'teal'
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.05}>
                  <div className="group h-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-red-100 hover:shadow-xl">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition duration-300 ${
                        isTeal
                          ? 'bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white'
                          : 'bg-royal-50 text-royal-700 group-hover:bg-royal-700 group-hover:text-white'
                      }`}
                    >
                      <Icon size={23} strokeWidth={1.8} />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>

          {/* Dark 3-Column Summary Strip (100% factual, zero fake statistics) */}
          <Reveal delay={0.1}>
            <div className="mt-10 overflow-hidden rounded-xl bg-navy-900 shadow-lg">
              <div className="grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="px-6 py-6 text-center sm:py-7">
                  <p className="font-display text-2xl font-bold text-white">2 Brands</p>
                  <p className="mt-1 text-sm text-slate-300">Kota Sonography Centre &amp; Mahi Path Lab</p>
                </div>
                <div className="px-6 py-6 text-center sm:py-7">
                  <p className="font-display text-2xl font-bold text-red-300">100%</p>
                  <p className="mt-1 text-sm text-slate-300">Verified Details Policy (Zero Fake Data)</p>
                </div>
                <div className="px-6 py-6 text-center sm:py-7">
                  <p className="font-display text-2xl font-bold text-white">Kota, RJ</p>
                  <p className="mt-1 text-sm text-slate-300">Patient-Friendly Unified Portal</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. FACILITIES & GALLERY PREVIEW */}
      <section className="overflow-hidden bg-navy-900 py-16 sm:py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                eyebrow="Facilities & Environment"
                title="Illustrative Spaces for"
                highlight="Modern Diagnostics"
                description="Preview representative ultrasound rooms, hygienic sample collection setups, and calm waiting spaces."
                tone="dark"
                accent="teal"
              />
            </Reveal>
            <Reveal delay={0.08} className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-royal-50 transition-colors"
              >
                All Facilities <ArrowRight size={15} />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                View Gallery
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { asset: MEDIA_ASSETS.ultrasoundMonitor, to: '/facilities#imaging-suites' },
              { asset: MEDIA_ASSETS.indianCorridor, to: '/facilities#pathology-spaces' },
              { asset: MEDIA_ASSETS.clinicRoomClean, to: '/facilities#waiting-lounges' },
            ].map(({ asset, to }, idx) => (
              <Reveal key={asset.id} delay={idx * 0.06}>
                <Link
                  to={to}
                  className="group relative block overflow-hidden rounded-2xl border border-white/10 aspect-[4/3]"
                >
                  <HealthcareImage
                    src={asset.src}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                      asset.objectPosition ?? 'object-center'
                    }`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent p-5">
                    <p className="text-[10.5px] font-bold uppercase tracking-wider text-red-300">
                      {asset.category}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">{asset.title}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {!SITE_CONFIG.isActualCentrePhoto && (
            <p className="mt-5 text-xs text-slate-400">{SITE_CONFIG.photoDisclosure}</p>
          )}
        </div>
      </section>

      {/* 6. PATIENT REVIEWS SLIDER CARD (Matches reference Yv carousel layout — genuine only!) */}
      <section className="overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Patient Reviews"
              title="What Our Patients"
              highlight="Say About Us"
              description="We publish only genuine, permissioned patient feedback — never fabricated quotes or synthetic star ratings."
              align="center"
              accent="royal"
            />
          </Reveal>

          <div className="relative mt-10">
            <div className="relative flex min-h-[290px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white px-8 py-12 sm:px-16 text-center shadow-sm">
              {testimonials.length > 0 ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={testimonials[reviewIndex].id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.35 }}
                      className="max-w-2xl"
                    >
                      <Quote size={30} className="mx-auto mb-3 text-red-100" aria-hidden="true" />
                      <p className="text-base leading-8 text-slate-600 sm:text-lg">
                        “{testimonials[reviewIndex].quote}”
                      </p>
                      <h3 className="mt-6 font-display text-lg font-bold text-slate-900">
                        {testimonials[reviewIndex].authorName}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-400">
                        {testimonials[reviewIndex].verifiedSource} · {testimonials[reviewIndex].dateLabel}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {testimonials.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous review"
                        onClick={() =>
                          setReviewIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
                        }
                        className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-royal-700 hover:bg-royal-700 hover:text-white transition cursor-pointer"
                      >
                        <ChevronLeft size={18} />
                      </button>
                      <button
                        type="button"
                        aria-label="Next review"
                        onClick={() => setReviewIndex((prev) => (prev + 1) % testimonials.length)}
                        className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-royal-700 hover:bg-royal-700 hover:text-white transition cursor-pointer"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </>
                  )}
                </>
              ) : (
                <div className="max-w-xl">
                  <Quote size={34} className="mx-auto mb-3 text-red-600/30" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    Verified patient feedback coming soon
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    No unverified or placeholder patient testimonials are displayed. Once real, permissioned reviews for Kota Sonography Centre or Mahi Path Lab are added to <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-navy-900">siteConfig.ts</code>, the interactive review slider activates automatically.
                  </p>
                </div>
              )}
            </div>

            {testimonials.length > 1 && (
              <div className="mt-5 flex justify-center gap-1.5">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`Go to review ${idx + 1}`}
                    onClick={() => setReviewIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === reviewIndex ? 'w-7 bg-royal-700' : 'w-1.5 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Frequently Asked Questions"
              title="Helpful Guidance Before"
              highlight="Your Visit"
              description="Clear answers covering booking confirmation, legal compliance, preparation checks, and both diagnostic identities."
              align="center"
              accent="teal"
            />
          </Reveal>
          <Reveal delay={0.06} className="mt-10">
            <FaqAccordion items={SITE_CONFIG.faqs} />
          </Reveal>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-500">
            <FileText className="h-3.5 w-3.5 text-royal-700" />
            <span>Have a specific prescription enquiry? Use Book Appointment to prepare your summary.</span>
          </div>
        </div>
      </section>

      {/* 8. FULL-BLEED PHOTOGRAPHIC CTA BANNER */}
      <CtaBanner />
    </>
  )
}
