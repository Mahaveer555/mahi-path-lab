import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/** Matches reference site Framer Motion reveal timings (easeOut, y: 15, duration 0.45-0.6s). */
export function Reveal({ children, className = '', delay = 0, y = 15 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(delay, 0.25), ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function RevealSide({
  children,
  from = 'left',
  className = '',
  delay = 0,
}: {
  children: ReactNode
  from?: 'left' | 'right'
  className?: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: from === 'left' ? -25 : 25 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: string
  highlight?: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  accent?: 'royal' | 'teal' | 'navy'
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  tone = 'light',
}: SectionHeadingProps) {
  const accentText = tone === 'dark' ? 'text-red-400' : 'text-red-600'
  const lineBg = tone === 'dark' ? 'bg-red-400' : 'bg-red-600'
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div className={`mb-4 flex items-center gap-3 ${isCenter ? 'justify-center' : 'justify-start'}`}>
        <span aria-hidden="true" className={`h-px w-8 sm:w-9 shrink-0 ${lineBg}`} />
        <span className={`text-xs sm:text-sm font-bold uppercase tracking-[0.16em] ${accentText}`}>
          {eyebrow}
        </span>
        {isCenter && <span aria-hidden="true" className={`h-px w-8 sm:w-9 shrink-0 ${lineBg}`} />}
      </div>
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight ${
          tone === 'dark' ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
        {highlight && <span className={`block mt-1 ${accentText}`}>{highlight}</span>}
      </h2>
      {description && (
        <p
          className={`mt-5 text-sm sm:text-base leading-7 ${
            tone === 'dark' ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}

interface HealthcareImageProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  priority?: boolean
}

export function HealthcareImage({
  src,
  alt,
  width,
  height,
  className = '',
  priority = false,
}: HealthcareImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      className={`object-cover ${className}`}
    />
  )
}
