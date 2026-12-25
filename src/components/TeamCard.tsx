import { BadgeCheck, Stethoscope, Microscope, UserRound } from 'lucide-react'
import { SITE_CONFIG, type TeamMemberProfile } from '../config/siteConfig'

interface TeamCardProps {
  member: TeamMemberProfile
}

export function TeamCard({ member }: TeamCardProps) {
  const isSonography = member.brand === 'sonography'
  const brand = SITE_CONFIG.brands[member.brand]

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-(--shadow-card) transition-shadow hover:shadow-(--shadow-card-hover)">
      <div
        className={[
          'relative flex items-center justify-center h-52 px-6 border-b border-slate-100',
          isSonography ? 'bg-gradient-to-br from-navy-900 to-navy-800' : 'bg-gradient-to-br from-red-800 to-navy-900',
        ].join(' ')}
      >
        <div aria-hidden="true" className="absolute inset-0 bg-medical-grid-dark opacity-50" />
        {member.confirmed && member.photoUrl ? (
          <img
            src={member.photoUrl}
            alt={member.name || member.roleTitle}
            className="absolute inset-0 h-full w-full object-cover object-top"
            loading="lazy"
          />
        ) : (
          <div className="relative flex flex-col items-center text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-white/12 text-white ring-1 ring-white/25 backdrop-blur-sm">
              {member.id.includes('technician') ? (
                <UserRound className="h-8 w-8" aria-hidden="true" />
              ) : isSonography ? (
                <Stethoscope className="h-8 w-8" aria-hidden="true" />
              ) : (
                <Microscope className="h-8 w-8" aria-hidden="true" />
              )}
            </span>
            <span className="mt-3 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-200 ring-1 ring-white/15">
              Verified Portrait Pending
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={[
              'text-[10.5px] font-bold uppercase tracking-[0.11em]',
              isSonography ? 'text-royal-700' : 'text-red-700',
            ].join(' ')}
          >
            {brand.name}
          </span>
          {member.confirmed ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
              <BadgeCheck className="h-3 w-3" aria-hidden="true" />
              Verified
            </span>
          ) : (
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
              Profile Pending
            </span>
          )}
        </div>

        <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
          {member.confirmed && member.name ? member.name : member.roleTitle}
        </h3>
        <p className="mt-0.5 text-xs font-medium text-slate-500">
          {member.confirmed && member.qualifications ? member.qualifications : member.department}
        </p>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 flex-1">
          {member.focusSummary}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-xs">
          <div>
            <dt className="text-slate-400 font-medium">Registration</dt>
            <dd className="mt-0.5 font-semibold text-navy-900">
              {member.confirmed && member.registrationNumber ? member.registrationNumber : 'To be updated'}
            </dd>
          </div>
          <div>
            <dt className="text-slate-400 font-medium">Experience</dt>
            <dd className="mt-0.5 font-semibold text-navy-900">
              {member.confirmed && member.experienceNote ? member.experienceNote : 'To be updated'}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
