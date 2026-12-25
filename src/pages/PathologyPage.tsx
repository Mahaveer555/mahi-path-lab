import { useState, useMemo } from 'react'
import { FlaskConical, Search, Info, Phone, Home, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal, SectionHeading, HealthcareImage } from '../components/MotionPrimitives'
import { ServiceCategoryCard } from '../components/ServiceCategoryCard'
import { CtaBanner } from '../components/CtaBanner'
import { useContactActions } from '../components/contactContext'
import { useAppointmentModal } from '../components/appointmentModalContext'

export function PathologyPage() {
  const { pathology } = SITE_CONFIG.brands
  const { handleCallClick } = useContactActions()
  const { openAppointmentModal } = useAppointmentModal()
  const [query, setQuery] = useState('')
  const [selectedGroup, setSelectedGroup] = useState<string>('All')

  const groups = useMemo(
    () => ['All', ...Array.from(new Set(SITE_CONFIG.pathologyCategories.map((c) => c.categoryGroup)))],
    [],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return SITE_CONFIG.pathologyCategories.filter((item) => {
      const matchGroup = selectedGroup === 'All' || item.categoryGroup === selectedGroup
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.categoryGroup.toLowerCase().includes(q)
      return matchGroup && matchQuery
    })
  }, [query, selectedGroup])

  const homeCollection = pathology.homeCollection

  return (
    <>
      <SeoHead
        title="Pathology & Lab Tests — Mahi Path Lab"
        description="Browse indicative blood test and clinical pathology categories, sample collection guidance, and appointment enquiries for Mahi Path Lab in Kota, Rajasthan."
        path="/pathology"
        ogImage={MEDIA_ASSETS.bloodCollection.src}
      />

      <PageBanner
        eyebrow={`${pathology.name} · Clinical Pathology`}
        title="Pathology & Lab Tests"
        description={pathology.summary}
        imageSrc={MEDIA_ASSETS.bloodCollection.src}
        imageAlt={MEDIA_ASSETS.bloodCollection.alt}
        parentBreadcrumb={{ label: 'Services' }}
        breadcrumbLabel="Pathology"
        accent="teal"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
          <div className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
            <FlaskConical className="h-4.5 w-4.5 text-red-700 shrink-0" aria-hidden="true" />
            <span>Have a doctor’s prescription? Confirm exact tests, fees &amp; timings.</span>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openAppointmentModal('pathology')}
              className="rounded-full bg-red-700 px-5 py-2 text-xs font-semibold text-white hover:bg-red-800 transition-colors cursor-pointer"
            >
              Enquire for Lab Visit
            </button>
            <button
              type="button"
              onClick={() => handleCallClick('pathology')}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Phone className="h-3.5 w-3.5 text-red-700" aria-hidden="true" />
              Call Lab Desk
            </button>
          </div>
        </div>
      </section>

      {/* Transparency Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/75 p-4 sm:p-5 text-sm text-navy-900">
          <Info className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong className="font-bold">Accurate pricing &amp; availability policy:</strong> No test prices, unverified turnaround times, or unconfirmed test availability claims are displayed here. Please confirm your doctor’s exact prescription list directly with <strong>{pathology.name}</strong>.
          </p>
        </div>
      </section>

      {/* Filterable Pathology Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <Reveal>
            <SectionHeading
              eyebrow="Investigation Categories"
              title="Browse indicative clinical pathology categories"
              description="Filter by group or search by keyword. Individual test menus update centrally once verified by Mahi Path Lab."
              accent="teal"
            />
          </Reveal>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search category (e.g., blood, thyroid)"
              aria-label="Search pathology categories"
              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-red-700 focus:outline-none focus:ring-2 focus:ring-red-700/15"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {groups.map((group) => {
            const active = selectedGroup === group
            return (
              <button
                key={group}
                type="button"
                onClick={() => setSelectedGroup(group)}
                className={[
                  'rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
                  active
                    ? 'bg-red-700 text-white'
                    : 'bg-surface text-slate-700 border border-slate-200 hover:border-red-700/35 hover:text-red-700',
                ].join(' ')}
              >
                {group}
              </button>
            )
          })}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((item, idx) => (
              <Reveal key={item.id} delay={(idx % 2) * 0.05}>
                <ServiceCategoryCard item={item} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-surface p-10 text-center">
            <p className="font-display text-lg font-bold text-navy-900">No matching category found</p>
            <p className="mt-2 text-sm text-slate-600">
              Try clearing your filter or send a general enquiry to confirm whether a specific prescribed test is supported.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setSelectedGroup('All')
              }}
              className="mt-4 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Sample Collection & Home Collection Status */}
      <section className="bg-surface border-y border-slate-200/80 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Sample Collection"
              title="Clean, reassuring sample collection guidance"
              description="Proper preparation and sterile handling support reliable laboratory testing."
              accent="teal"
            />

            <div className="space-y-3">
              {[
                {
                  title: 'Verify Fasting Requirements Beforehand',
                  body: 'Some metabolic or lipid blood checks require fasting, while others do not. Always confirm with your physician and Mahi Path Lab before skipping meals.',
                },
                {
                  title: 'Continue Prescribed Medications Unless Advised',
                  body: 'Never stop regular medication solely for a blood test without speaking directly with your prescribing doctor.',
                },
                {
                  title: 'Use Sterile Approved Containers',
                  body: 'For non-blood samples, obtain approved collection containers and handling instructions directly from the laboratory desk.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate-600">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Dynamic Home Collection Status */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <div className="flex items-start gap-3.5">
                <span
                  className={[
                    'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                    homeCollection?.confirmed && homeCollection.available
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-slate-600',
                  ].join(' ')}
                >
                  <Home className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-base font-bold text-navy-900">
                      Home Sample Collection
                    </h3>
                    {homeCollection?.confirmed && homeCollection.available ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Confirmed Available
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                        <Clock3 className="h-3 w-3" aria-hidden="true" />
                        Confirmation Required
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {homeCollection?.coverageNote}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-[4/5]">
              <HealthcareImage
                src={MEDIA_ASSETS.labTechnician.src}
                alt={MEDIA_ASSETS.labTechnician.alt}
                width={MEDIA_ASSETS.labTechnician.width}
                height={MEDIA_ASSETS.labTechnician.height}
                className={`h-full w-full ${MEDIA_ASSETS.labTechnician.objectPosition}`}
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-[4/5]">
              <HealthcareImage
                src={MEDIA_ASSETS.sampleVial.src}
                alt={MEDIA_ASSETS.sampleVial.alt}
                width={MEDIA_ASSETS.sampleVial.width}
                height={MEDIA_ASSETS.sampleVial.height}
                className="h-full w-full"
              />
            </div>
            <div className="col-span-2 overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-[16/9]">
              <HealthcareImage
                src={MEDIA_ASSETS.microscopyAnalysis.src}
                alt={MEDIA_ASSETS.microscopyAnalysis.alt}
                width={MEDIA_ASSETS.microscopyAnalysis.width}
                height={MEDIA_ASSETS.microscopyAnalysis.height}
                className={`h-full w-full ${MEDIA_ASSETS.microscopyAnalysis.objectPosition}`}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Have a prescription for laboratory tests?"
        description="Send a quick enquiry for Mahi Path Lab to confirm test availability, preparation guidance, fees, and collection timings before your visit."
        primaryLabel="Request Lab Enquiry"
        primaryTo="/appointment?service=pathology"
      />
    </>
  )
}
