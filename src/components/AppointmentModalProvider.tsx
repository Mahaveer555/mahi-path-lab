import { useState, useCallback, useEffect, type ReactNode, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  X,
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  MessageCircle,
  Info,
  ArrowRight,
} from 'lucide-react'
import { SITE_CONFIG, buildWhatsAppUrl, type BrandKey } from '../config/siteConfig'
import { AppointmentModalContext } from './appointmentModalContext'
import { useContactActions } from './contactContext'

type ModalService = 'sonography' | 'pathology' | 'both'

function getTodayIso(): string {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function AppointmentModalProvider({ children }: { children: ReactNode }) {
  const { sonography, pathology } = SITE_CONFIG.brands
  const { handleWhatsAppClick } = useContactActions()

  const [isOpen, setIsOpen] = useState(false)
  const [service, setService] = useState<ModalService>('sonography')
  const [category, setCategory] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)

  const openAppointmentModal = useCallback((initialBrand: BrandKey | 'both' = 'sonography', initialCategory = '') => {
    setService(initialBrand)
    setCategory(initialCategory)
    setErrors({})
    setSubmitted(false)
    setCopied(false)
    setIsOpen(true)
  }, [])

  const closeAppointmentModal = useCallback(() => {
    setIsOpen(false)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  const serviceLabel =
    service === 'sonography'
      ? sonography.name
      : service === 'pathology'
        ? pathology.name
        : `${sonography.name} & ${pathology.name}`

  const summaryText = [
    'APPOINTMENT REQUEST (Not confirmed until centre responds)',
    `Service: ${serviceLabel}`,
    category ? `Category: ${category}` : '',
    `Patient Name: ${name.trim()}`,
    `Mobile: ${phone.trim()}`,
    `Preferred Date: ${date}`,
    message.trim() ? `Note: ${message.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (name.trim().length < 2) next.name = 'Enter patient full name.'
    const digits = phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) next.phone = 'Enter a valid 10-digit mobile number.'
    if (!date || date < getTodayIso()) next.date = 'Choose today or a future date.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSubmitted(true)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <AppointmentModalContext.Provider value={{ openAppointmentModal, closeAppointmentModal }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={closeAppointmentModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-appt-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', duration: 0.35, bounce: 0.1 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-slate-200"
            >
              {/* Dark Modal Header */}
              <div className="relative bg-navy-900 px-6 py-5 text-white">
                <button
                  type="button"
                  onClick={closeAppointmentModal}
                  aria-label="Close appointment popup"
                  className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
                <p className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.15em] text-red-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                  Quick Appointment Enquiry
                </p>
                <h2 id="quick-appt-title" className="mt-1 font-display text-xl font-bold text-white pr-10">
                  Request an Appointment
                </h2>
                <p className="mt-1 text-xs text-slate-300">
                  Kota Sonography Centre &amp; Mahi Path Lab · {SITE_CONFIG.regionLabel}
                </p>
              </div>

              <div className="p-6">
                <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/75 p-3 text-[11.5px] leading-relaxed text-amber-950">
                  <Info className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                  <span>
                    Requests are <strong>not confirmed until the centre responds</strong>. No backend storage is connected yet.
                  </span>
                </div>

                {submitted ? (
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
                      <div>
                        <p className="font-display text-sm font-bold text-navy-900">Request summary ready</p>
                        <p className="mt-0.5 text-xs text-slate-700">
                          Copy the summary below to share once verified phone/WhatsApp details are active.
                        </p>
                      </div>
                    </div>
                    <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-navy-900 font-mono leading-relaxed">
                      {summaryText}
                    </pre>
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-semibold text-white hover:bg-royal-700 cursor-pointer"
                      >
                        {copied ? <Check className="h-3.5 w-3.5 text-red-300" /> : <Copy className="h-3.5 w-3.5" />}
                        {copied ? 'Copied' : 'Copy Summary'}
                      </button>
                      {buildWhatsAppUrl(service === 'pathology' ? pathology : sonography, summaryText) && (
                        <button
                          type="button"
                          onClick={() =>
                            handleWhatsAppClick(service === 'pathology' ? 'pathology' : 'sonography', summaryText)
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#20bd5a] cursor-pointer"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          Send on WhatsApp
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="rounded-full border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div>
                      <label htmlFor="modal-service" className="block text-xs font-semibold text-navy-900 mb-1">
                        Select Service <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="modal-service"
                        value={service}
                        onChange={(e) => setService(e.target.value as ModalService)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-700 focus:outline-none focus:ring-2 focus:ring-royal-700/15"
                      >
                        <option value="sonography">{sonography.name} (Ultrasound &amp; Imaging)</option>
                        <option value="pathology">{pathology.name} (Pathology &amp; Lab Tests)</option>
                        <option value="both">Both Services (Coordinated Enquiry)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label htmlFor="modal-name" className="block text-xs font-semibold text-navy-900 mb-1">
                          Patient Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="modal-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 ${
                            errors.name
                              ? 'border-red-400 focus:ring-red-100'
                              : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 flex items-center gap-1 text-[11px] text-red-600">
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="modal-phone" className="block text-xs font-semibold text-navy-900 mb-1">
                          Mobile Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="modal-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="10-digit number"
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-red-400 focus:ring-red-100'
                              : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                          }`}
                        />
                        {errors.phone && (
                          <p className="mt-1 flex items-center gap-1 text-[11px] text-red-600">
                            <AlertCircle className="h-3 w-3 shrink-0" />
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="modal-date" className="block text-xs font-semibold text-navy-900 mb-1">
                        Preferred Date <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="modal-date"
                        type="date"
                        required
                        min={getTodayIso()}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-navy-900 focus:outline-none focus:ring-2 ${
                          errors.date
                            ? 'border-red-400 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      />
                      {errors.date && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-red-600">
                          <AlertCircle className="h-3 w-3 shrink-0" />
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="modal-msg" className="block text-xs font-semibold text-navy-900 mb-1">
                        Message <span className="font-normal text-slate-400">(optional — avoid sensitive records)</span>
                      </label>
                      <textarea
                        id="modal-msg"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="General scheduling preference or enquiry..."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-navy-900 focus:border-royal-700 focus:outline-none focus:ring-2 focus:ring-royal-700/15 resize-none"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="inline-flex w-full sm:flex-1 items-center justify-center gap-2 rounded-full bg-royal-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/20 hover:bg-royal-600 transition-colors cursor-pointer"
                      >
                        <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                        Prepare Request
                      </button>
                      <Link
                        to="/appointment"
                        onClick={closeAppointmentModal}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-navy-900 whitespace-nowrap"
                      >
                        Full booking page
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AppointmentModalContext.Provider>
  )
}
