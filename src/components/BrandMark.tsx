import { SITE_CONFIG, type BrandProfile } from '../config/siteConfig'

interface BrandMarkProps {
  brand: BrandProfile
  inverted?: boolean
  compact?: boolean
}

export function BrandMark({ brand, inverted = false, compact = false }: BrandMarkProps) {
  const isSonography = brand.id === 'sonography'

  if (brand.logoUrl) {
    return (
      <div className="flex items-center gap-2.5">
        <img
          src={brand.logoUrl}
          alt={brand.name}
          className={compact ? 'h-8 w-auto object-contain' : 'h-10 w-auto object-contain'}
        />
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2.5 min-w-0">
      <span
        aria-hidden="true"
        className={[
          'inline-flex shrink-0 items-center justify-center rounded-lg font-display font-bold tracking-tight transition-colors',
          compact ? 'h-8 w-8 text-[10px]' : 'h-9 w-9 text-[11px]',
          inverted
            ? isSonography
              ? 'bg-royal-600/25 text-red-200 ring-1 ring-red-300/30'
              : 'bg-red-600/25 text-red-200 ring-1 ring-red-300/30'
            : isSonography
              ? 'bg-red-600 text-white'
              : 'bg-slate-900 text-white',
        ].join(' ')}
      >
        {brand.monogram}
      </span>
      <span className="flex flex-col leading-tight min-w-0">
        <span
          className={[
            'font-display font-bold tracking-tight truncate',
            compact ? 'text-[12.5px] sm:text-[13.5px]' : 'text-[13.5px] sm:text-[14.5px]',
            inverted ? 'text-white' : 'text-navy-900',
          ].join(' ')}
        >
          {brand.name}
        </span>
        <span
          className={[
            'text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.11em] truncate',
            inverted
              ? isSonography
                ? 'text-red-200/85'
                : 'text-red-200/85'
              : isSonography
                ? 'text-red-600'
                : 'text-slate-600',
          ].join(' ')}
        >
          {brand.descriptor}
        </span>
      </span>
    </div>
  )
}

interface DualBrandHeaderMarkProps {
  inverted?: boolean
  compact?: boolean
}

export function DualBrandHeaderMark({ inverted = false, compact = false }: DualBrandHeaderMarkProps) {
  const { sonography, pathology } = SITE_CONFIG.brands

  return (
    <div className="flex items-center min-w-0">
      {/* Mobile (<640px): cleanly stacked so BOTH brand names remain clearly visible */}
      <div className="flex flex-col gap-0.5 sm:hidden min-w-0">
        <span className="flex items-center gap-1.5 min-w-0">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-[3px] shrink-0 ${inverted ? 'bg-red-400' : 'bg-red-600'}`}
          />
          <span
            className={`font-display text-[12.5px] font-bold leading-tight tracking-tight truncate ${
              inverted ? 'text-white' : 'text-slate-900'
            }`}
          >
            {sonography.name}
          </span>
        </span>
        <span className="flex items-center gap-1.5 min-w-0">
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-[3px] shrink-0 ${inverted ? 'bg-slate-300' : 'bg-slate-900'}`}
          />
          <span
            className={`font-display text-[12.5px] font-bold leading-tight tracking-tight truncate ${
              inverted ? 'text-red-200' : 'text-slate-800'
            }`}
          >
            {pathology.name}
          </span>
        </span>
      </div>

      {/* Tablet & Desktop (>=640px): side-by-side equal dual-brand wordmark */}
      <div className="hidden sm:flex items-center gap-3.5 min-w-0">
        <BrandMark brand={sonography} inverted={inverted} compact={compact} />
        <span
          aria-hidden="true"
          className={`h-7 w-px shrink-0 ${inverted ? 'bg-white/20' : 'bg-slate-200'}`}
        />
        <BrandMark brand={pathology} inverted={inverted} compact={compact} />
      </div>
    </div>
  )
}
