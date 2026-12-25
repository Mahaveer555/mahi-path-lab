import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Info } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import type { MediaAsset } from '../config/mediaConfig'

interface LightboxProps {
  items: MediaAsset[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined
  const activeItem = isOpen ? items[activeIndex!] : null

  useEffect(() => {
    if (!isOpen || activeIndex === null) return
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length)
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex])

  return (
    <AnimatePresence>
      {isOpen && activeItem && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 p-4 sm:p-8 backdrop-blur-sm"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="absolute right-4 top-4 sm:right-6 sm:top-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={(e) => {
                  e.stopPropagation()
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={(e) => {
                  e.stopPropagation()
                  onChangeIndex((activeIndex + 1) % items.length)
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <motion.figure
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-navy-900 border border-white/10 shadow-2xl"
          >
            <div className="flex items-center justify-center bg-navy-950 max-h-[68vh] overflow-hidden">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain"
              />
            </div>
            <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 sm:px-6 text-white">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-red-300">
                    {activeItem.category}
                  </span>
                  <span className="text-xs text-slate-400 tabular-nums">
                    {activeIndex + 1} / {items.length}
                  </span>
                </div>
                <p className="font-display text-base font-bold">{activeItem.title}</p>
                <p className="text-xs sm:text-sm text-slate-300">{activeItem.caption}</p>
              </div>
              {!SITE_CONFIG.isActualCentrePhoto && (
                <p className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-[11px] text-slate-300 border border-white/10">
                  <Info className="h-3.5 w-3.5 text-red-300 shrink-0" aria-hidden="true" />
                  <span>Illustrative photo</span>
                </p>
              )}
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
