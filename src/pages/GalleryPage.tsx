import { useState, useMemo } from 'react'
import { ZoomIn, Info } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { GALLERY_LIST, MEDIA_ASSETS, type GalleryCategory } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal, HealthcareImage } from '../components/MotionPrimitives'
import { Lightbox } from '../components/Lightbox'
import { CtaBanner } from '../components/CtaBanner'

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Sonography & Imaging',
  'Pathology & Lab',
  'Reception & Spaces',
]

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_LIST
    return GALLERY_LIST.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <>
      <SeoHead
        title="Gallery — Kota Sonography Centre & Mahi Path Lab"
        description="Browse responsive illustrative healthcare gallery photography covering ultrasound imaging, clinical pathology laboratories, sample collection, and waiting lounge environments."
        path="/gallery"
        ogImage={GALLERY_LIST[0]?.src}
      />

      <PageBanner
        eyebrow="Visual Gallery"
        title="Gallery"
        description="Illustrative diagnostic imaging, clinical pathology laboratory, sample collection, and outpatient space photography. Click any image for lightbox viewing."
        imageSrc={MEDIA_ASSETS.radiologyReview.src}
        imageAlt={MEDIA_ASSETS.radiologyReview.alt}
        breadcrumbLabel="Gallery"
        accent="teal"
      />

      <section className="bg-slate-50 border-b border-slate-200/80 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5">
          {!SITE_CONFIG.isActualCentrePhoto && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 shadow-xs">
              <Info className="h-4 w-4 shrink-0 text-royal-700 mt-0.5" aria-hidden="true" />
              <span>
                <strong className="font-semibold text-navy-900">Illustrative imagery note:</strong>{' '}
                {SITE_CONFIG.photoDisclosure}
              </span>
            </div>
          )}

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery by category">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat
              const count =
                cat === 'All'
                  ? GALLERY_LIST.length
                  : GALLERY_LIST.filter((item) => item.category === cat).length
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat)
                    setActiveIndex(null)
                  }}
                  className={[
                    'inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
                    active
                      ? 'bg-navy-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-navy-700/35 hover:text-navy-900',
                  ].join(' ')}
                >
                  <span>{cat}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                      active ? 'bg-white/20 text-white' : 'bg-surface text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Responsive Image Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((asset, idx) => (
            <Reveal key={asset.id} delay={(idx % 3) * 0.04}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${asset.title}`}
                className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-(--shadow-card) transition-all duration-300 hover:-translate-y-0.5 hover:shadow-(--shadow-card-hover) cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                  <HealthcareImage
                    src={asset.src}
                    alt={asset.alt}
                    width={asset.width}
                    height={asset.height}
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                      asset.objectPosition ?? 'object-center'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-navy-950/0 group-hover:bg-navy-950/28 transition-colors flex items-center justify-center"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-navy-900 opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all shadow-lg">
                      <ZoomIn className="h-5 w-5" />
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-navy-950/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-xs">
                    {asset.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-display text-base font-bold text-navy-900 leading-snug">
                    {asset.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 flex-1">
                    {asset.caption}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <Lightbox
        items={filteredItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />

      <CtaBanner />
    </>
  )
}
