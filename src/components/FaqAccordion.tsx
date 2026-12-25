import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import type { FaqItem } from '../config/siteConfig'

interface FaqAccordionProps {
  items: readonly FaqItem[]
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null)

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-(--shadow-card)">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                id={`faq-btn-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-surface/60 transition-colors cursor-pointer"
              >
                <div className="space-y-1">
                  <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.12em] text-red-700">
                    {item.category}
                  </span>
                  <span className="block font-display text-[15.5px] sm:text-base font-semibold text-navy-900 leading-snug">
                    {item.question}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={[
                    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors',
                    isOpen
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-slate-200 bg-surface text-slate-600',
                  ].join(' ')}
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 sm:px-7 pb-5 text-sm sm:text-[14.5px] leading-relaxed text-slate-600 max-w-3xl">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
