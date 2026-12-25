import { useState, type FormEvent } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Info,
  ExternalLink,
} from 'lucide-react'
import {
  SITE_CONFIG,
  formatBrandAddress,
  buildWhatsAppUrl,
  type BrandKey,
} from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal, SectionHeading } from '../components/MotionPrimitives'
import { useContactActions } from '../components/contactContext'

interface ContactFormValues {
  name: string
  phone: string
  email: string
  brand: BrandKey | 'both'
  message: string
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>

function validate(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).'
  }
  const digits = values.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 13) {
    errors.phone = 'Please enter a valid 10-digit mobile number.'
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address or leave this field blank.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a brief enquiry message (at least 10 characters).'
  }
  return errors
}

export function ContactPage() {
  const { sonography, pathology } = SITE_CONFIG.brands
  const { handleCallClick, handleWhatsAppClick } = useContactActions()

  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    phone: '',
    email: '',
    brand: 'both',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null)
  const [copied, setCopied] = useState(false)
  const [mapBrandKey, setMapBrandKey] = useState<BrandKey>('sonography')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSubmitted({ ...values })
    }, 350)
  }

  const getSummaryText = (data: ContactFormValues) => {
    const label =
      data.brand === 'sonography'
        ? sonography.name
        : data.brand === 'pathology'
          ? pathology.name
          : `${sonography.name} & ${pathology.name}`
    return [
      `Enquiry For: ${label}`,
      `Name: ${data.name.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : '',
      `Message: ${data.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleCopy = async () => {
    if (!submitted) return
    try {
      await navigator.clipboard.writeText(getSummaryText(submitted))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  const selectedMapBrand = SITE_CONFIG.brands[mapBrandKey]
  const verifiedMapBrand =
    selectedMapBrand.map.confirmed && selectedMapBrand.map.embedUrl ? selectedMapBrand : null

  return (
    <>
      <SeoHead
        title="Contact Us — Kota Sonography Centre & Mahi Path Lab"
        description="Find individual contact status, addresses, opening hours, WhatsApp enquiry options, map placeholder, and validated enquiry form for Kota Sonography Centre and Mahi Path Lab in Kota, Rajasthan."
        path="/contact"
      />

      <PageBanner
        eyebrow="Get In Touch"
        title="Contact Us"
        description="Separate verified contact details, opening hours, enquiry form, and map slot for Kota Sonography Centre and Mahi Path Lab in Kota, Rajasthan."
        imageSrc={MEDIA_ASSETS.waitingArea.src}
        imageAlt={MEDIA_ASSETS.waitingArea.alt}
        breadcrumbLabel="Contact Us"
        accent="teal"
      />

      {/* Dual Brand Contact Cards */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {[sonography, pathology].map((brand) => {
            const isSonography = brand.id === 'sonography'
            return (
              <Reveal key={brand.id}>
                <article
                  className={[
                    'flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-(--shadow-card) border-t-4',
                    isSonography ? 'border-t-royal-700' : 'border-t-teal-700',
                  ].join(' ')}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
                        isSonography ? 'text-royal-700' : 'text-red-700'
                      }`}
                    >
                      {brand.descriptor}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                        brand.contact.confirmed
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {brand.contact.confirmed ? 'Public Listing' : 'Pending Verification'}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-bold text-navy-900">{brand.name}</h2>

                  <dl className="mt-6 space-y-4 text-sm flex-1">
                    <div className="flex items-start gap-3">
                      <MapPin className={`h-4.5 w-4.5 shrink-0 mt-0.5 ${isSonography ? 'text-royal-700' : 'text-red-700'}`} aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Address</dt>
                        <dd className="mt-0.5 text-slate-700 leading-relaxed">{formatBrandAddress(brand)}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className={`h-4.5 w-4.5 shrink-0 mt-0.5 ${isSonography ? 'text-royal-700' : 'text-red-700'}`} aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Telephone</dt>
                        <dd className="mt-0.5 text-slate-700">
                          {brand.contact.confirmed && brand.contact.displayPhone
                            ? brand.contact.displayPhone
                            : 'Verified number to be published'}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className={`h-4.5 w-4.5 shrink-0 mt-0.5 ${isSonography ? 'text-royal-700' : 'text-red-700'}`} aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Email</dt>
                        <dd className="mt-0.5 text-slate-700">
                          {brand.contact.confirmed && brand.contact.email ? (
                            <a href={`mailto:${brand.contact.email}`} className="underline underline-offset-2 hover:text-navy-900">
                              {brand.contact.email}
                            </a>
                          ) : (
                            'Not publicly listed'
                          )}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className={`h-4.5 w-4.5 shrink-0 mt-0.5 ${isSonography ? 'text-royal-700' : 'text-red-700'}`} aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">Opening Hours</dt>
                        {brand.openingHours.confirmed && brand.openingHours.entries.length > 0 ? (
                          <dd className="mt-1 space-y-1 text-slate-700 tabular-nums">
                            {brand.openingHours.entries.map((entry) => (
                              <div key={entry.days} className="flex justify-between gap-4">
                                <span className="font-medium">{entry.days}</span>
                                <span>{entry.hours}</span>
                              </div>
                            ))}
                          </dd>
                        ) : (
                          <dd className="mt-0.5 text-slate-600 text-xs leading-relaxed">
                            {brand.openingHours.note}
                          </dd>
                        )}
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleCallClick(brand.id)}
                      className={[
                        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-colors cursor-pointer',
                        isSonography ? 'bg-navy-900 hover:bg-royal-700' : 'bg-red-700 hover:bg-red-800',
                      ].join(' ')}
                    >
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      Call Now
                    </button>
                    <button
                      type="button"
                      onClick={() => handleWhatsAppClick(brand.id)}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 text-red-700" aria-hidden="true" />
                      WhatsApp
                    </button>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* Enquiry Form + Map Section */}
      <section className="bg-surface border-t border-slate-200/80 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-9 shadow-(--shadow-card)">
              <SectionHeading
                eyebrow="Send an Enquiry"
                title="Write to the centre desk"
                description="Share a general question about availability, timings, or preparation. Please do not include confidential medical records."
                accent="royal"
              />

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-royal-50/70 border border-royal-700/15 p-3.5 text-xs leading-relaxed text-navy-900">
                <Info className="h-4 w-4 shrink-0 text-royal-700 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Preview notice:</strong> This frontend demo validates your message locally and prepares a shareable summary — no backend server or database storage is currently connected.
                </span>
              </div>

              {submitted ? (
                <div className="mt-7 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-navy-900">
                        Enquiry summary ready
                      </h3>
                      <p className="mt-1 text-sm text-slate-700">
                        Your message passed validation. Because no backend submission API is connected yet, nothing has been stored or transmitted automatically. Copy your summary below or send it once verified contact channels are active.
                      </p>
                    </div>
                  </div>
                  <pre className="whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-xs text-navy-900 font-mono leading-relaxed">
                    {getSummaryText(submitted)}
                  </pre>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                    >
                      {copied ? <Check className="h-4 w-4 text-red-300" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Copied Summary' : 'Copy Enquiry Text'}
                    </button>
                    {buildWhatsAppUrl(
                      submitted.brand === 'pathology' ? pathology : sonography,
                      getSummaryText(submitted),
                    ) && (
                      <button
                        type="button"
                        onClick={() =>
                          handleWhatsAppClick(
                            submitted.brand === 'pathology' ? 'pathology' : 'sonography',
                            getSummaryText(submitted),
                          )
                        }
                        className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send via WhatsApp
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(null)
                        setValues({ name: '', phone: '', email: '', brand: 'both', message: '' })
                      }}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-err' : undefined}
                        placeholder="Enter your name"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Mobile Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-err' : undefined}
                        placeholder="10-digit mobile number"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      />
                      {errors.phone && (
                        <p id="contact-phone-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Email Address <span className="font-normal text-slate-400">(optional)</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-err' : undefined}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                            : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-brand" className="block text-xs font-semibold text-navy-900 mb-1.5">
                        Regarding Service <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-brand"
                        value={values.brand}
                        onChange={(e) =>
                          setValues((v) => ({ ...v, brand: e.target.value as BrandKey | 'both' }))
                        }
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-navy-900 focus:border-royal-700 focus:outline-none focus:ring-2 focus:ring-royal-700/15"
                      >
                        <option value="both">General / Both Services</option>
                        <option value="sonography">{sonography.name}</option>
                        <option value="pathology">{pathology.name}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-navy-900 mb-1.5">
                      Enquiry Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-msg-err' : undefined}
                      placeholder="Ask about opening hours, address confirmation, or general scheduling..."
                      className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 resize-y ${
                        errors.message
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
                          : 'border-slate-300 focus:border-royal-700 focus:ring-royal-700/15'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-msg-err" className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white hover:bg-royal-700 disabled:opacity-70 transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Preparing Summary...' : 'Prepare Enquiry Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Verified Google Map Slot */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-(--shadow-card)">
              <div className="border-b border-slate-100 px-6 py-5 space-y-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-red-700">
                    Location Map · {SITE_CONFIG.regionLabel}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-navy-900">
                    Interactive Map &amp; Directions
                  </h2>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[sonography, pathology].map((b) => {
                    const active = mapBrandKey === b.id
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setMapBrandKey(b.id)}
                        className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? b.id === 'sonography'
                              ? 'bg-royal-700 text-white'
                              : 'bg-red-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {b.shortName}
                      </button>
                    )
                  })}
                </div>
              </div>

              {verifiedMapBrand ? (
                <div className="space-y-0">
                  <iframe
                    title={`${verifiedMapBrand.name} verified location map`}
                    src={verifiedMapBrand.map.embedUrl}
                    className="h-[340px] w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                  {verifiedMapBrand.map.directionsUrl && (
                    <div className="p-4 border-t border-slate-100">
                      <a
                        href={verifiedMapBrand.map.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-royal-700 hover:text-navy-900"
                      >
                        Open Directions in Google Maps
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>
              ) : (
                <div className="relative flex min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-navy-900 to-navy-800 px-8 py-12 text-center text-white overflow-hidden">
                  <div aria-hidden="true" className="absolute inset-0 bg-medical-grid-dark opacity-50" />
                  <div className="relative max-w-xs space-y-3">
                    <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/12 ring-1 ring-white/20">
                      <MapPin className="h-7 w-7 text-red-300" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">
                      Verified Map Pin Pending
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                      We do not embed an unverified Kota landmark pretending to be either clinic. Once official street addresses and Google Maps embed URLs are entered in <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-white">siteConfig.ts</code>, the live map renders here automatically.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
