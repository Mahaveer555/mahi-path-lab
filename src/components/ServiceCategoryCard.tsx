import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock3, Info } from 'lucide-react'
import type { DiagnosticCategoryItem } from '../config/siteConfig'

interface ServiceCategoryCardProps {
  item: DiagnosticCategoryItem
}

/**
 * Horizontal photo-left / text-right split card matching the reference
 * "Comprehensive Care Under One Roof" department card aesthetic.
 */
export function ServiceCategoryCard({ item }: ServiceCategoryCardProps) {
  const isSonography = item.brand === 'sonography'

  return (
    <article
      className={[
        'group grid h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:grid-cols-[0.42fr_0.58fr]',
        isSonography ? 'hover:border-red-200' : 'hover:border-red-200',
      ].join(' ')}
    >
      {/* Left Flush Edge-to-Edge Photograph */}
      <div className="relative aspect-[16/10] sm:aspect-auto sm:min-h-[260px] w-full overflow-hidden bg-slate-100">
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            item.imagePosition ?? 'object-center'
          }`}
        />
        <span
          className={[
            'absolute left-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white shadow-sm',
            isSonography ? 'bg-navy-900/85' : 'bg-slate-900/90',
          ].join(' ')}
        >
          {item.categoryGroup}
        </span>
      </div>

      {/* Right Clean White Content Area */}
      <div className="flex flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span
              className={`text-[10.5px] font-bold uppercase tracking-[0.11em] ${
                isSonography ? 'text-royal-700' : 'text-red-700'
              }`}
            >
              {isSonography ? 'Kota Sonography' : 'Mahi Path Lab'}
            </span>
            <span
              className={[
                'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                item.confirmed ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600',
              ].join(' ')}
            >
              {item.confirmed ? (
                <>
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Confirmed
                </>
              ) : (
                <>
                  <Clock3 className="h-3 w-3" aria-hidden="true" />
                  Confirm at Desk
                </>
              )}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-bold text-slate-900 leading-snug">
            {item.title}
          </h3>
          <p className="mt-2 text-[13px] leading-6 text-slate-600">{item.details}</p>

          <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-slate-50 p-2.5 text-[11.5px] leading-relaxed text-slate-600 border border-slate-100">
            <Info
              className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${isSonography ? 'text-royal-700' : 'text-red-700'}`}
              aria-hidden="true"
            />
            <span>{item.preparationNote}</span>
          </div>
        </div>

        <Link
          to={`/appointment?service=${item.brand}&category=${encodeURIComponent(item.title)}`}
          className={[
            'mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-bold transition-colors',
            isSonography ? 'text-royal-700 hover:text-navy-900' : 'text-red-700 hover:text-navy-900',
          ].join(' ')}
        >
          <span>Enquire About Availability</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
