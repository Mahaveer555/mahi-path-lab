import { useState, useCallback, useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Phone, MessageCircle, X, CalendarCheck, ArrowRight, Info } from 'lucide-react'
import {
  SITE_CONFIG,
  buildTelUrl,
  buildWhatsAppUrl,
  getAnyVerifiedPhone,
  getAnyVerifiedWhatsApp,
  type BrandKey,
} from '../config/siteConfig'
import { ContactActionContext } from './contactContext'

type PendingAction = {
  channel: 'phone' | 'whatsapp'
  brandKey?: BrandKey
} | null

export function ContactActionProvider({ children }: { children: ReactNode }) {
  const [pendingModal, setPendingModal] = useState<PendingAction>(null)

  const handleCallClick = useCallback((brandKey?: BrandKey) => {
    if (brandKey) {
      const brand = SITE_CONFIG.brands[brandKey]
      const tel = buildTelUrl(brand)
      if (tel) {
        window.location.href = tel
        return
      }
      setPendingModal({ channel: 'phone', brandKey })
      return
    }
    const verified = getAnyVerifiedPhone()
    if (verified) {
      window.location.href = verified.telUrl
      return
    }
    setPendingModal({ channel: 'phone' })
  }, [])

  const handleWhatsAppClick = useCallback((brandKey?: BrandKey, message?: string) => {
    const defaultMsg =
      message ||
      'Hello, I would like to enquire about appointment availability and service confirmation.'
    if (brandKey) {
      const brand = SITE_CONFIG.brands[brandKey]
      const url = buildWhatsAppUrl(brand, defaultMsg)
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer')
        return
      }
      setPendingModal({ channel: 'whatsapp', brandKey })
      return
    }
    const verified = getAnyVerifiedWhatsApp()
    if (verified) {
      const url = buildWhatsAppUrl(verified.brand, defaultMsg)
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer')
        return
      }
    }
    setPendingModal({ channel: 'whatsapp' })
  }, [])

  useEffect(() => {
    if (!pendingModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPendingModal(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [pendingModal])

  const targetBrand = pendingModal?.brandKey ? SITE_CONFIG.brands[pendingModal.brandKey] : null

  return (
    <ContactActionContext.Provider value={{ handleCallClick, handleWhatsAppClick }}>
      {children}
      <AnimatePresence>
        {pendingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-pending-title"
            onClick={() => setPendingModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setPendingModal(null)}
                aria-label="Close contact notice"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-navy-900 transition-colors cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-royal-50 text-royal-700 ring-1 ring-royal-700/10">
                {pendingModal.channel === 'phone' ? (
                  <Phone className="h-5 w-5" />
                ) : (
                  <MessageCircle className="h-5 w-5 text-red-700" />
                )}
              </div>

              <h3 id="contact-pending-title" className="font-display text-xl font-bold text-navy-900 pr-8">
                {pendingModal.channel === 'phone'
                  ? 'Direct Phone Number Pending'
                  : 'WhatsApp Number Pending'}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {targetBrand ? (
                  <>
                    The verified {pendingModal.channel === 'phone' ? 'telephone' : 'WhatsApp'} number for{' '}
                    <strong className="font-semibold text-navy-900">{targetBrand.name}</strong> has not been
                    supplied yet. To prevent misdirected calls, no placeholder number is dialed.
                  </>
                ) : (
                  <>
                    Verified direct {pendingModal.channel === 'phone' ? 'telephone' : 'WhatsApp'} numbers for{' '}
                    <strong className="font-semibold text-navy-900">Kota Sonography Centre</strong> and{' '}
                    <strong className="font-semibold text-navy-900">Mahi Path Lab</strong> have not been
                    supplied yet.
                  </>
                )}
              </p>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-surface p-3.5 text-xs leading-relaxed text-slate-600 border border-slate-200/80">
                <Info className="h-4 w-4 shrink-0 text-red-700 mt-0.5" />
                <span>
                  Once verified numbers are added inside <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-navy-900 border border-slate-200">src/config/siteConfig.ts</code>, this button automatically activates direct {pendingModal.channel === 'phone' ? 'calling' : 'WhatsApp chat'}.
                </span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/appointment"
                  onClick={() => setPendingModal(null)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Appointment Request
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setPendingModal(null)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-surface transition-colors"
                >
                  Contact Details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ContactActionContext.Provider>
  )
}
