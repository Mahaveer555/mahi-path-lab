import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'
import { motion } from 'framer-motion'

interface PageBannerProps {
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  breadcrumbLabel: string
  parentBreadcrumb?: { label: string; to?: string }
  accent?: 'royal' | 'teal'
}

export function PageBanner({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  breadcrumbLabel,
  parentBreadcrumb,
}: PageBannerProps) {
  return (
    <section className="relative flex min-h-[300px] sm:min-h-[340px] items-center overflow-hidden bg-[#07131d]">
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        loading="eager"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#07131d]/75"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-red-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-200 sm:text-base">
            {description}
          </p>

          <nav aria-label="Breadcrumb" className="mt-7">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 text-slate-300 transition hover:text-white"
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Home</span>
                </Link>
              </li>
              {parentBreadcrumb && (
                <>
                  <li className="text-slate-500" aria-hidden="true">/</li>
                  <li>
                    {parentBreadcrumb.to ? (
                      <Link to={parentBreadcrumb.to} className="text-slate-300 transition hover:text-white">
                        {parentBreadcrumb.label}
                      </Link>
                    ) : (
                      <span className="text-slate-300">{parentBreadcrumb.label}</span>
                    )}
                  </li>
                </>
              )}
              <li className="text-slate-500" aria-hidden="true">/</li>
              <li className="text-red-400 font-medium" aria-current="page">
                {breadcrumbLabel}
              </li>
            </ol>
          </nav>
        </motion.div>
      </div>
    </section>
  )
}
