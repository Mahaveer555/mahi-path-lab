import { Info, ShieldCheck, Activity, FlaskConical } from 'lucide-react'
import { SITE_CONFIG } from '../config/siteConfig'
import { MEDIA_ASSETS } from '../config/mediaConfig'
import { SeoHead } from '../components/SeoHead'
import { PageBanner } from '../components/PageBanner'
import { Reveal, SectionHeading } from '../components/MotionPrimitives'
import { TeamCard } from '../components/TeamCard'
import { CtaBanner } from '../components/CtaBanner'

export function TeamPage() {
  const imagingTeam = SITE_CONFIG.teamMembers.filter((m) => m.brand === 'sonography')
  const pathologyTeam = SITE_CONFIG.teamMembers.filter((m) => m.brand === 'pathology')

  return (
    <>
      <SeoHead
        title="Our Team — Kota Sonography Centre & Mahi Path Lab"
        description="Verified clinical leadership, radiologist, pathologist, and technical team directory for Kota Sonography Centre and Mahi Path Lab. Only confirmed credentials are published."
        path="/team"
      />

      <PageBanner
        eyebrow="Clinical & Technical Directory"
        title="Our Medical Team"
        description="Verified role placeholders for Kota Sonography Centre and Mahi Path Lab. Real names, qualifications, and registration numbers appear only once confirmed."
        imageSrc={MEDIA_ASSETS.medicalConsultation.src}
        imageAlt={MEDIA_ASSETS.medicalConsultation.alt}
        breadcrumbLabel="Our Team"
        accent="royal"
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-[13px] leading-relaxed text-slate-600 shadow-xs">
          <Info className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-navy-900">No fabricated credentials:</strong>{' '}
            Update <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-navy-900 border border-slate-200">teamMembers</code> inside <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-navy-900 border border-slate-200">src/config/siteConfig.ts</code> and set <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-navy-900 border border-slate-200">confirmed: true</code> to display official profiles and portraits.
          </span>
        </div>
      </section>

      {/* Kota Sonography Centre Team */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <Reveal>
          <div className="flex items-center gap-2 text-royal-700 mb-2">
            <Activity className="h-4 w-4" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.13em]">
              {SITE_CONFIG.brands.sonography.name}
            </span>
          </div>
          <SectionHeading
            eyebrow="Diagnostic Imaging Team"
            title="Radiology & ultrasound support roles"
            description="Profiles for Kota Sonography Centre remain separate from Mahi Path Lab unless shared staffing is formally confirmed."
            accent="royal"
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {imagingTeam.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.06}>
              <TeamCard member={member} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mahi Path Lab Team */}
      <section className="bg-surface border-y border-slate-200/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex items-center gap-2 text-red-700 mb-2">
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.13em]">
                {SITE_CONFIG.brands.pathology.name}
              </span>
            </div>
            <SectionHeading
              eyebrow="Clinical Pathology Team"
              title="Pathology & sample collection support roles"
              description="Verified pathologist qualifications, laboratory registration details, and technician profiles will be added here upon confirmation."
              accent="teal"
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {pathologyTeam.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.06}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-10 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 text-xs sm:text-sm text-slate-600">
              <ShieldCheck className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
              <p>
                Patients seeking confirmation of consultant availability, reporting physician timings, or specific specialist sessions may send an enquiry via the Appointment page before travelling.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Want to confirm specialist timings?"
        description="Submit a short scheduling enquiry to check which clinician sessions are available before your diagnostic visit."
      />
    </>
  )
}
