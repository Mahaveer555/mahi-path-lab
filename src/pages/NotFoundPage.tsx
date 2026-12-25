import { Link } from 'react-router-dom'
import { Home, CalendarCheck, Activity, FlaskConical } from 'lucide-react'
import { SeoHead } from '../components/SeoHead'

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="The requested page could not be found on the Kota Sonography Centre & Mahi Path Lab portal."
        path="/404"
        noIndex
      />
      <section className="mx-auto flex min-h-[68vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <span className="inline-flex items-center rounded-full bg-royal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-royal-700">
          Error 404
        </span>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-extrabold text-navy-900">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate-600">
          The page you are looking for may have moved or does not exist. Use the links below to return to Kota Sonography Centre &amp; Mahi Path Lab.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-royal-700 transition-colors"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/appointment"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-surface transition-colors"
          >
            <CalendarCheck className="h-4 w-4 text-red-700" aria-hidden="true" />
            Book Appointment
          </Link>
        </div>

        <div className="mt-10 grid w-full max-w-lg grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <Link
            to="/sonography"
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-royal-700/40 transition-colors"
          >
            <Activity className="h-5 w-5 text-royal-700 shrink-0" aria-hidden="true" />
            <span className="font-display text-sm font-bold text-navy-900">Sonography Services</span>
          </Link>
          <Link
            to="/pathology"
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 hover:border-red-700/40 transition-colors"
          >
            <FlaskConical className="h-5 w-5 text-red-700 shrink-0" aria-hidden="true" />
            <span className="font-display text-sm font-bold text-navy-900">Pathology &amp; Lab Tests</span>
          </Link>
        </div>
      </section>
    </>
  )
}
