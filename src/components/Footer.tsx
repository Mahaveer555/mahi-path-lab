import { Link } from 'react-router-dom'
import { MapPin, Phone, Clock, ShieldCheck, ArrowUpRight, Headphones } from 'lucide-react'
import { SITE_CONFIG, buildTelUrl, getAnyVerifiedPhone } from '../config/siteConfig'
import { BrandMark } from './BrandMark'
import { useContactActions } from './contactContext'

const CURRENT_YEAR = new Date().getFullYear()

function FooterHeading({ title }: { title: string }) {
  return (
    <div>
      <h3 className="font-display text-base font-semibold tracking-tight text-white">{title}</h3>
      <span className="mt-2.5 block h-[2px] w-8 rounded-full bg-red-400" aria-hidden="true" />
    </div>
  )
}

export function Footer() {
  const { sonography, pathology } = SITE_CONFIG.brands
  const { handleCallClick } = useContactActions()
  const verifiedPhone = getAnyVerifiedPhone()

  const sonographyTel = buildTelUrl(sonography)
  const pathologyTel = buildTelUrl(pathology)

  return (
    <footer className="relative overflow-hidden bg-[#0b1620] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-royal-600/6 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-red-600/6 blur-3xl"
      />

      {/* Top Enquiry Bar */}
      <div className="border-b border-white/10 bg-[#111f2b]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-500/12 text-red-400">
              <Headphones size={21} strokeWidth={1.8} aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-red-300">
                Diagnostic Enquiries
              </p>
              <p className="mt-0.5 text-sm text-slate-300">
                Kota Sonography Centre &amp; Mahi Path Lab · {SITE_CONFIG.regionLabel}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleCallClick()}
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-5 py-2.5 transition duration-300 hover:border-red-400/35 hover:bg-red-500/10 cursor-pointer"
          >
            <Phone size={15} className="text-red-300" aria-hidden="true" />
            <span className="text-sm font-semibold tabular-nums">
              {verifiedPhone ? verifiedPhone.display : 'Call / Enquire'}
            </span>
            <ArrowUpRight
              size={15}
              className="text-slate-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-300"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Main 4-Column Footer Grid — matching reference clean layout */}
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.75fr_0.9fr_1.15fr] lg:gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-block">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
                <BrandMark brand={sonography} compact />
                <span aria-hidden="true" className="hidden sm:block h-7 w-px bg-slate-200" />
                <div className="h-px bg-slate-200 sm:hidden" />
                <BrandMark brand={pathology} compact />
              </div>
            </Link>
            <h2 className="mt-7 font-display text-xl font-semibold tracking-tight text-white">
              Kota Sonography Centre &amp; Mahi Path Lab
            </h2>
            <p className="mt-1.5 text-sm font-medium text-red-300">
              Diagnostic Imaging &amp; Clinical Pathology
            </p>
            <p className="mt-4 max-w-sm text-[13.5px] leading-7 text-slate-400">
              Dedicated to clear patient communication, calm outpatient visits, and transparent diagnostic information in {SITE_CONFIG.regionLabel}.
            </p>
            <div className="mt-6 inline-flex border-l-2 border-red-400 pl-4">
              <div>
                <p className="text-sm font-medium text-slate-200">Accurate Diagnostics, Trusted Care</p>
                <p className="mt-0.5 text-xs text-slate-400">Confirm timings &amp; slots before visiting</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <FooterHeading title="Quick Links" />
            <ul className="mt-6 space-y-3.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Team', path: '/team' },
                { name: 'Facilities', path: '/facilities' },
                { name: 'Gallery', path: '/gallery' },
                { name: 'Contact Us', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-[14px] text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.8}
                      className="text-slate-600 transition-colors group-hover:text-red-300"
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <FooterHeading title="Services" />
            <ul className="mt-6 space-y-3.5">
              {[
                { name: 'Sonography Services', path: '/sonography' },
                { name: 'Pathology & Lab Tests', path: '/pathology' },
                { name: 'Imaging Suites', path: '/facilities#imaging-suites' },
                { name: 'Sample Collection', path: '/facilities#pathology-spaces' },
                { name: 'Waiting Lounge', path: '/facilities#waiting-lounges' },
                { name: 'Book Appointment', path: '/appointment' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="group flex items-center gap-2 text-[14px] text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-white"
                  >
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.8}
                      className="text-slate-600 transition-colors group-hover:text-red-300"
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean 3-Card Contact Information Column (Matching Reference Screenshot) */}
          <div>
            <FooterHeading title="Contact Information" />
            <div className="mt-6 space-y-3.5">
              {/* VISIT US */}
              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/12 text-red-400">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <div className="text-xs leading-relaxed text-slate-300 space-y-1.5">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Visit Us
                  </p>
                  <p>
                    <strong className="font-semibold text-white">{sonography.shortName}:</strong>{' '}
                    {[sonography.address.line1, sonography.address.line2, sonography.cityRegion].filter(Boolean).join(', ')}
                    {sonography.address.postalCode ? ` (${sonography.address.postalCode})` : ''}
                  </p>
                  <p>
                    <strong className="font-semibold text-white">{pathology.shortName}:</strong>{' '}
                    {[pathology.address.line1, pathology.address.line2, pathology.cityRegion].filter(Boolean).join(', ')}
                    {pathology.address.postalCode ? ` (${pathology.address.postalCode})` : ''}
                  </p>
                </div>
              </div>

              {/* CALL US */}
              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-royal-600/18 text-red-300">
                  <Phone size={17} aria-hidden="true" />
                </span>
                <div className="text-xs leading-relaxed text-slate-300 space-y-1">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Call Us
                  </p>
                  {sonographyTel ? (
                    <a
                      href={sonographyTel}
                      className="block font-medium text-white hover:text-red-300 transition-colors tabular-nums"
                    >
                      {sonography.contact.displayPhone} <span className="text-slate-400 font-normal">(Sonography)</span>
                    </a>
                  ) : null}
                  {pathologyTel ? (
                    <a
                      href={pathologyTel}
                      className="block font-medium text-white hover:text-red-300 transition-colors tabular-nums"
                    >
                      {pathology.contact.displayPhone} <span className="text-slate-400 font-normal">(Path Lab)</span>
                    </a>
                  ) : null}
                </div>
              </div>

              {/* TIMINGS */}
              <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/12 text-red-400">
                  <Clock size={17} aria-hidden="true" />
                </span>
                <div className="text-xs leading-relaxed text-slate-300 space-y-1">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Listed Timings
                  </p>
                  <p>
                    {sonography.shortName}:{' '}
                    {sonography.openingHours.entries[0]?.hours ?? 'Please call to confirm'}
                  </p>
                  <p>
                    {pathology.shortName}:{' '}
                    {pathology.openingHours.entries[0]?.hours ?? 'Please call to confirm'}
                  </p>
                  <p className="text-[11px] text-slate-400">Call ahead to confirm exact hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Legal Compliance Notice */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400">
          <div className="flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
            <p>{SITE_CONFIG.complianceNotice}</p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-500 pb-16 sm:pb-0">
          <p>
            &copy; {CURRENT_YEAR} Kota Sonography Centre &amp; Mahi Path Lab &nbsp;|&nbsp; All Rights Reserved.
          </p>
          <p>Public directory details listed — please confirm before visiting.</p>
        </div>
      </div>
    </footer>
  )
}
