import { useState, useMemo, type FormEvent } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Printer,
  Info,
  ShieldCheck,
  Clock,
  MessageCircle,
  Phone,
  FileText,
} from 'lucide-react'
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal } from '../components/MotionPrimitives'
import { useContactActions } from '../components/contactContext'

type SelectedService = 'sonography' | 'pathology' | 'both'

interface AppointmentValues {
  patientName: string
  mobile: string
  service: SelectedService
  category: string
  preferredDate: string
  preferredTime: string
  message: string
}

type AppointmentErrors = Partial<Record<keyof AppointmentValues, string>>

const TIME_WINDOWS = [
  'Morning (early preference — confirm exact hours)',
  'Late Morning (confirm exact hours)',
  'Afternoon (confirm exact hours)',
  'Evening (confirm exact hours)',
  'Flexible / First available slot',
]

function getTodayIso(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function validate(values: AppointmentValues): AppointmentErrors {
  const errors: AppointmentErrors = {}
  if (values.patientName.trim().length < 2) {
    errors.patientName = 'Please enter the patient’s full name.'
  }
  const digits = values.mobile.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.'
  }
  if (!values.preferredDate) {
    errors.preferredDate = 'Please select a preferred date.'
  } else if (values.preferredDate < getTodayIso()) {
    errors.preferredDate = 'Please choose today or a future date.'
  }
  if (!values.preferredTime) {
    errors.preferredTime = 'Please select a preferred time window.'
  }
  return errors
}

export function AppointmentPage() {
  const [searchParams] = useSearchParams()
  const { sonography, pathology } = SITE_CONFIG.brands
  const { handleCallClick, handleWhatsAppClick } = useContactActions()

  const initialServiceParam = searchParams.get('service')
  const initialService: SelectedService =
    initialServiceParam === 'sonography' || initialServiceParam === 'pathology'
      ? initialServiceParam
      : 'sonography'
  const initialCategory = searchParams.get('category') || ''

  const [values, setValues] = useState<AppointmentValues>({
    patientName: '',
    mobile: '',
    service: initialService,
    category: initialCategory,
    preferredDate: '',
    preferredTime: '',
    message: '',
  })
  const [errors, setErrors] = useState<AppointmentErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [confirmedRequest, setConfirmedRequest] = useState<AppointmentValues | null>(null)
  const [copied, setCopied] = useState(false)

  const categoryOptions = useMemo(() => {
    const imaging = SITE_CONFIG.sonographyCategories.map((c) => c.title)
    const lab = SITE_CONFIG.pathologyCategories.map((c) => c.title)
    if (values.service === 'sonography') return imaging
    if (values.service === 'pathology') return lab
    return [...imaging, ...lab]
  }, [values.service])

  const serviceDisplayLabel = (service: SelectedService) =>
    service === 'sonography'
      ? sonography.name
      : service === 'pathology'
        ? pathology.name
        : `${sonography.name} & ${pathology.name}`

  const formatSummary = (data: AppointmentValues) =>
    [
      'APPOINTMENT REQUEST (Unconfirmed until centre responds)',
      `Service: ${serviceDisplayLabel(data.service)}`,
      data.category ? `Category / Enquiry: ${data.category}` : '',
      `Patient Name: ${data.patientName.trim()}`,
      `Mobile Number: ${data.mobile.trim()}`,
      `Preferred Date: ${data.preferredDate}`,
      `Preferred Time Window: ${data.preferredTime}`,
      data.message.trim() ? `Notes: ${data.message.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setConfirmedRequest({ ...values })
      window.scrollTo({ top: 120, behavior: 'smooth' })
    }, 380)
  }

  const handleCopy = async () => {
    if (!confirmedRequest) return
    try {
      await navigator.clipboard.writeText(formatSummary(confirmedRequest))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return (
    <>
      <SeoHead
        title="Book Appointment Request — Kota Sonography Centre & Mahi Path Lab"
        description="Submit a validated appointment request preview for Kota Sonography Centre or Mahi Path Lab in Kota, Rajasthan. Bookings are confirmed only after the centre responds."
        path="/appointment"
      />

      <PageBanner
        eyebrow="Appointment Enquiry"
        title="Book Appointment"
        description={`Select ${sonography.name}, ${pathology.name}, or both services to prepare a validated scheduling request. Bookings are confirmed only after the centre responds.`}
        imageSrc={MEDIA_ASSETS.heroDiagnostic.src}
        imageAlt={MEDIA_ASSETS.heroDiagnostic.alt}
        breadcrumbLabel="Appointment"
        accent="royal"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Form Column */}
          <Reveal className="lg:col-span-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-(--shadow-card)">
              {/* Mandatory Confirmation & Backend Honesty Notice */}
              <div className="mb-7 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/75 p-4 text-xs sm:text-[13px] leading-relaxed text-amber-950">
                <Info className="h-4.5 w-4.5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold">Important — Not an instant confirmed booking</p>
                  <p className="mt-1">
                    Appointment requests are <strong>not confirmed until the respective centre responds</strong> and verifies availability. No backend booking storage is implemented on this website build — submitting generates a validated request summary ready to copy, print, or forward once verified contact channels are active.
                  </p>
                </div>
              </div>

              {confirmedRequest ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
                    <div>
                      <h2 className="font-display text-xl font-bold text-navy-900">
                        Appointment request prepared
                      </h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        Your details have been validated locally. Please note this slot is <strong>pending confirmation</strong> — it has not been saved to a server or locked into a clinic schedule.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-surface p-5 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                      Request Summary
                    </p>
                    <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <dt className="text-xs text-slate-500">Patient Name</dt>
                        <dd className="mt-0.5 font-semibold text-navy-900">{confirmedRequest.patientName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Mobile Number</dt>
                        <dd className="mt-0.5 font-semibold text-navy-900 tabular-nums">{confirmedRequest.mobile}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Selected Service</dt>
                        <dd className="mt-0.5 font-semibold text-navy-900">{serviceDisplayLabel(confirmedRequest.service)}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Category / Enquiry</dt>
                        <dd className="mt-0.5 font-semibold text-navy-900">{confirmedRequest.category || 'General enquiry'}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Preferred Date</dt>
                        <dd className="mt-0.5 font-semibold text-navy-900 tabular-nums">{confirmedRequest.preferredDate}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Preferred Time Window</dt>
                        <dd className="mt-0.5 font-semibold text-navy-900">{confirmedRequest.preferredTime}</dd>
                      </div>
                      {confirmedRequest.message && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-slate-500">Additional Note</dt>
                          <dd className="mt-0.5 text-slate-700">{confirmedRequest.message}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <div className="no-print flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-royal-700 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="h-4 w-4 text-red-300" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Summary Copied' : 'Copy Summary'}
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-surface cursor-pointer"
                    >
                      <Printer className="h-4 w-4" />
                      Print Summary
                    </button>
                    {buildWhatsAppUrl(
                      confirmedRequest.service === 'pathology' ? pathology : sonography,
                      formatSummary(confirmedRequest),
                    ) && (
                      <button
                        type="button"
                        onClick={() =>
                          handleWhatsAppClick(
                            confirmedRequest.service === 'pathology' ? 'pathology' : 'sonography',
                            formatSummary(confirmedRequest),
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setConfirmedRequest(null)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm font-semibold text-slate-700 hover:text-navy-900 cursor-pointer"
                    >
                      Edit Request
                    </button>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2 text-xs leading-relaxed text-slate-600">
                    <p className="font-display text-sm font-bold text-navy-900">Next Steps</p>
                    <p>1. Share this summary once verified phone/WhatsApp details are active for the selected centre.</p>
                    <p>2. Confirm exact availability, charges, opening hours, and scan/test preparation instructions.</p>
                    <p>3. Carry your physician’s referral prescription and any required identification on the day of your visit.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Brand / Service Radio Cards */}
                  <fieldset>
                    <legend className="text-xs font-semibold text-navy-900 mb-2.5">
                      Select Diagnostic Service <span className="text-red-600">*</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        {
                          value: 'sonography' as SelectedService,
                          title: sonography.name,
                          sub: 'Imaging enquiry',
                          ring: 'border-royal-700 bg-royal-50/70 ring-1 ring-royal-700',
                        },
                        {
                          value: 'pathology' as SelectedService,
                          title: pathology.name,
                          sub: 'Lab test enquiry',
                          ring: 'border-red-700 bg-red-50/70 ring-1 ring-red-700',
                        },
                        {
                          value: 'both' as SelectedService,
                          title: 'Both Services',
                          sub: 'Coordinated enquiry',
                          ring: 'border-navy-900 bg-surface ring-1 ring-navy-900',
                        },
                      ].map((opt) => {
                        const selected = values.service === opt.value
                        return (
                          <label
                            key={opt.value}
                            className={[
                              'flex cursor-pointer flex-col rounded-xl border p-3.5 transition-all',
                              selected ? opt.ring : 'border-slate-200 bg-white hover:border-slate-300',
                            ].join(' ')}
                          >
                            <input
                              type="radio"
                              name="service"
                              value={opt.value}
                              checked={selected}
                              onChange={() =>
                                setValues((v) => ({ ...v, service: opt.value, category: '' }))
                              }
                              className="sr-only"
                            />
                            <span className="font-display text-sm font-bold text-navy-900 leading-snug">
                              {opt.title}
                            </span>
                            <span className="mt-0.5 text-[11px] text-slate-500">{opt.sub}</span>
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="appt-name" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Patient Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="appt-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.patientName}
                        onChange={(e) => setValues((v) => ({ ...v, patientName: e.target.value }))}
                        aria-invalid={Boolean(errors.patientName)}
                        aria-describedby={errors.patientName ? 'appt-name-err' : undefined}
                        placeholder="Full name of patient"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.patientName
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      />
                      {errors.patientName && (
                        <p id="appt-name-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.patientName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="appt-mobile" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="appt-mobile"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={values.mobile}
                        onChange={(e) => setValues((v) => ({ ...v, mobile: e.target.value }))}
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={errors.mobile ? 'appt-mobile-err' : undefined}
                        placeholder="10-digit mobile number"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.mobile
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      />
                      {errors.mobile && (
                        <p id="appt-mobile-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="appt-category" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      General Service Category <span className="font-normal text-slate-400">(optional)</span>
                    </label>
                    <select
                      id="appt-category"
                      value={values.category}
                      onChange={(e) => setValues((v) => ({ ...v, category: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 focus:border-royal-700 focus:outline-none focus:ring-2 focus:ring-royal-700/15"
                    >
                      <option value="">General scheduling enquiry (confirm exact scan/test at desk)</option>
                      {categoryOptions.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="appt-date" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Preferred Date <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="appt-date"
                        type="date"
                        required
                        min={getTodayIso()}
                        value={values.preferredDate}
                        onChange={(e) => setValues((v) => ({ ...v, preferredDate: e.target.value }))}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'appt-date-err' : undefined}
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 ${
                          errors.preferredDate
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      />
                      {errors.preferredDate && (
                        <p id="appt-date-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="appt-time" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Preferred Time Window <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="appt-time"
                        required
                        value={values.preferredTime}
                        onChange={(e) => setValues((v) => ({ ...v, preferredTime: e.target.value }))}
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={errors.preferredTime ? 'appt-time-err' : undefined}
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 focus:outline-none focus:ring-2 ${
                          errors.preferredTime
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      >
                        <option value="">Select preferred window</option>
                        {TIME_WINDOWS.map((windowLabel) => (
                          <option key={windowLabel} value={windowLabel}>
                            {windowLabel}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p id="appt-time-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="appt-message" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Additional Message <span className="font-normal text-slate-400">(optional)</span>
                    </label>
                    <textarea
                      id="appt-message"
                      rows={3}
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                      placeholder="General scheduling preference only — please do NOT enter sensitive medical records, ID numbers, or detailed test reports."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-royal-700 focus:outline-none focus:ring-2 focus:ring-royal-700/15 resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white hover:bg-royal-700 disabled:opacity-70 transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Validating Request...' : 'Review Appointment Request'}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Helpful Sidebar */}
          <Reveal delay={0.08} className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl border border-slate-200 bg-surface p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-navy-900">Before You Visit</h2>
              <ul className="space-y-3 text-xs sm:text-[13px] leading-relaxed text-slate-600">
                <li className="flex items-start gap-2.5">
                  <FileText className="h-4 w-4 shrink-0 text-royal-700 mt-0.5" aria-hidden="true" />
                  <span>Bring your referring doctor’s prescription slip and any required documents.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
                  <span>Confirm exact opening hours, fasting rules, and turnaround schedules before travelling.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-navy-700 mt-0.5" aria-hidden="true" />
                  <span>Avoid typing confidential clinical history or government ID numbers into web forms.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-navy-900 p-6 text-white space-y-4">
              <h2 className="font-display text-lg font-bold text-white">Direct Contact Options</h2>
              <p className="text-xs leading-relaxed text-slate-300">
                Prefer checking directly by phone or WhatsApp? Buttons automatically activate once verified numbers are added in <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-[10.5px]">siteConfig.ts</code>.
              </p>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleCallClick()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-navy-900 hover:bg-royal-50 cursor-pointer"
                >
                  <Phone className="h-4 w-4 text-royal-700" aria-hidden="true" />
                  Call Centre
                </button>
                <button
                  type="button"
                  onClick={() => handleWhatsAppClick()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 text-sm font-semibold text-white hover:bg-red-600 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Enquiry
                </button>
              </div>
              <Link
                to="/contact"
                className="block text-center text-xs font-semibold text-red-300 hover:text-white transition-colors pt-1"
              >
                View separate brand contact cards &rarr;
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
