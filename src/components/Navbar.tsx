import { useEffect, useState, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Clock,
  MapPin,
  Activity,
  FlaskConical,
  ArrowRight,
  MessageCircle,
} from 'lucide-react'
import { SITE_CONFIG, getAnyVerifiedPhone } from '../config/siteConfig'
import { DualBrandHeaderMark, BrandMark } from './BrandMark'
import { useContactActions } from './contactContext'
import { useAppointmentModal } from './appointmentModalContext'

const NAV_AFTER_SERVICES = [
  { label: 'Team', to: '/team' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

const FACILITY_LINKS = [
  { label: 'Diagnostic Ultrasound Suites', to: '/facilities#imaging-suites' },
  { label: 'Laboratory & Sample Collection', to: '/facilities#pathology-spaces' },
  { label: 'Waiting Lounge & Consultation', to: '/facilities#waiting-lounges' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [facilitiesOpen, setFacilitiesOpen] = useState(false)
  const [mobileAccordion, setMobileAccordion] = useState<'services' | 'facilities' | null>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const facilitiesRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const { handleCallClick, handleWhatsAppClick } = useContactActions()
  const { openAppointmentModal } = useAppointmentModal()
  const verifiedPhone = getAnyVerifiedPhone()

  const isServiceActive =
    location.pathname.startsWith('/sonography') || location.pathname.startsWith('/pathology')
  const isFacilityActive = location.pathname.startsWith('/facilities')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
      if (facilitiesRef.current && !facilitiesRef.current.contains(e.target as Node)) {
        setFacilitiesOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13.5px] font-medium transition-colors whitespace-nowrap px-2 py-2 rounded-lg ${
      isActive ? 'text-royal-700' : 'text-slate-700 hover:text-royal-700'
    }`

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      {/* Shri Hari Hospital-style Dark Top Utility Bar */}
      <div className="bg-navy-900 text-white border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
            <span className="font-medium truncate">
              Serving {SITE_CONFIG.regionLabel} · Unified Diagnostic Portal
            </span>
          </div>
          <div className="hidden items-center gap-6 md:flex shrink-0">
            <button
              type="button"
              onClick={() => handleCallClick()}
              className="flex items-center gap-1.5 text-slate-200 transition hover:text-red-300 cursor-pointer"
            >
              <Phone className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              <span>{verifiedPhone ? verifiedPhone.display : 'Phone / Enquiry'}</span>
            </button>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              <span>Timings confirmed at desk</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Crisp White Navigation Bar */}
      <nav
        aria-label="Main navigation"
        className={`w-full bg-white transition-shadow duration-200 border-b ${
          scrolled ? 'border-slate-200 shadow-(--shadow-nav)' : 'border-slate-100'
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex shrink-0 items-center min-w-0"
            aria-label="Kota Sonography Centre and Mahi Path Lab home"
          >
            <DualBrandHeaderMark compact />
          </Link>

          {/* Desktop Navigation (xl+ for generous spacing alongside both full brand names) */}
          <div className="hidden items-center gap-4 xl:flex">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            {/* Services Mega Dropdown */}
            <div
              ref={servicesRef}
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 px-2 py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isServiceActive || servicesOpen ? 'text-royal-700' : 'text-slate-700 hover:text-royal-700'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-2 z-50"
                  >
                    <div className="rounded-2xl border border-slate-100 bg-white p-3 shadow-2xl">
                      <Link
                        to="/sonography"
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-3.5 rounded-xl p-3 hover:bg-royal-50/75 transition-colors"
                      >
                        <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                          <Activity className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-slate-900 group-hover:text-royal-700 flex items-center gap-1.5">
                            Kota Sonography Centre
                            <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                            Diagnostic ultrasound categories, prep guidance &amp; legal compliance.
                          </p>
                        </div>
                      </Link>
                      <div className="my-1.5 h-px bg-slate-100" />
                      <Link
                        to="/pathology"
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-3.5 rounded-xl p-3 hover:bg-red-50/75 transition-colors"
                      >
                        <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-700 text-white">
                          <FlaskConical className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-sm font-bold text-slate-900 group-hover:text-red-700 flex items-center gap-1.5">
                            Mahi Path Lab
                            <ArrowRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                            Pathology &amp; blood test categories, collection &amp; enquiry guide.
                          </p>
                        </div>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Facilities Dropdown */}
            <div
              ref={facilitiesRef}
              className="relative"
              onMouseEnter={() => setFacilitiesOpen(true)}
              onMouseLeave={() => setFacilitiesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setFacilitiesOpen((prev) => !prev)}
                aria-expanded={facilitiesOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 px-2 py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isFacilityActive || facilitiesOpen ? 'text-royal-700' : 'text-slate-700 hover:text-royal-700'
                }`}
              >
                <span>Facilities</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${facilitiesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence>
                {facilitiesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-2 z-50"
                  >
                    <div className="rounded-2xl border border-slate-100 bg-white p-2.5 shadow-2xl">
                      <Link
                        to="/facilities"
                        onClick={() => setFacilitiesOpen(false)}
                        className="mb-1 block rounded-xl bg-royal-50 px-4 py-2.5 text-xs font-bold text-royal-700 transition hover:bg-red-100"
                      >
                        View All Facilities →
                      </Link>
                      {FACILITY_LINKS.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setFacilitiesOpen(false)}
                          className="block rounded-xl px-4 py-2.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-royal-700"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_AFTER_SERVICES.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={() => openAppointmentModal('both')}
              className="rounded-full bg-royal-700 px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-lg shadow-red-600/20 transition duration-200 hover:bg-navy-900 cursor-pointer whitespace-nowrap"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile / Tablet Actions */}
          <div className="flex items-center gap-2.5 xl:hidden shrink-0">
            <button
              type="button"
              onClick={() => openAppointmentModal('both')}
              className="hidden sm:inline-flex items-center rounded-full bg-royal-700 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-red-600/20 hover:bg-navy-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="rounded-xl border border-slate-200 p-2 text-slate-700 transition hover:bg-slate-100 cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Slide-down Mobile Menu matching reference style */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-slate-100 bg-white xl:hidden shadow-lg"
            >
              <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
                <div className="mb-3 space-y-2.5 rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                  <BrandMark brand={SITE_CONFIG.brands.sonography} compact />
                  <div className="h-px bg-slate-200" />
                  <BrandMark brand={SITE_CONFIG.brands.pathology} compact />
                </div>

                <div className="flex flex-col divide-y divide-slate-100 text-sm font-medium text-slate-700">
                  <NavLink to="/" end onClick={() => setMobileOpen(false)} className="py-3">
                    Home
                  </NavLink>
                  <NavLink to="/about" onClick={() => setMobileOpen(false)} className="py-3">
                    About Us
                  </NavLink>

                  <div>
                    <div className="flex items-center justify-between py-3">
                      <span>Services</span>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordion((prev) => (prev === 'services' ? null : 'services'))
                        }
                        aria-label="Toggle services list"
                        className="p-1 text-slate-500 cursor-pointer"
                      >
                        <ChevronDown
                          size={17}
                          className={`transition-transform ${mobileAccordion === 'services' ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                    {mobileAccordion === 'services' && (
                      <div className="grid gap-1 pb-3 pl-3">
                        <NavLink
                          to="/sonography"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-3 py-2 text-slate-600 hover:bg-royal-50 hover:text-royal-700"
                        >
                          Kota Sonography Centre
                        </NavLink>
                        <NavLink
                          to="/pathology"
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-3 py-2 text-slate-600 hover:bg-red-50 hover:text-red-700"
                        >
                          Mahi Path Lab
                        </NavLink>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between py-3">
                      <NavLink to="/facilities" onClick={() => setMobileOpen(false)}>
                        Facilities
                      </NavLink>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileAccordion((prev) => (prev === 'facilities' ? null : 'facilities'))
                        }
                        aria-label="Toggle facilities list"
                        className="p-1 text-slate-500 cursor-pointer"
                      >
                        <ChevronDown
                          size={17}
                          className={`transition-transform ${mobileAccordion === 'facilities' ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                    {mobileAccordion === 'facilities' && (
                      <div className="grid gap-1 pb-3 pl-3">
                        {FACILITY_LINKS.map((item) => (
                          <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 hover:text-royal-700"
                          >
                            {item.label}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>

                  <NavLink to="/team" onClick={() => setMobileOpen(false)} className="py-3">
                    Our Team
                  </NavLink>
                  <NavLink to="/gallery" onClick={() => setMobileOpen(false)} className="py-3">
                    Gallery
                  </NavLink>
                  <NavLink to="/contact" onClick={() => setMobileOpen(false)} className="py-3">
                    Contact Us
                  </NavLink>
                  <NavLink to="/appointment" onClick={() => setMobileOpen(false)} className="py-3 text-royal-700 font-semibold">
                    Appointment Page
                  </NavLink>
                </div>

                <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      openAppointmentModal('both')
                    }}
                    className="w-full rounded-full bg-royal-700 px-5 py-3 text-sm font-semibold text-white shadow-md cursor-pointer"
                  >
                    Book Appointment
                  </button>
                  <div className="grid grid-cols-2 gap-2 sm:w-56 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false)
                        handleCallClick()
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-semibold text-navy-900 cursor-pointer"
                    >
                      <Phone className="h-3.5 w-3.5 text-royal-700" />
                      Call
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileOpen(false)
                        handleWhatsAppClick()
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
