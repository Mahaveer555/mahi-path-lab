/**
 * CENTRAL EDITABLE BUSINESS CONFIGURATION
 * -------------------------------------------------------------------------
 * Both brands operate under one unified website experience.
 * IMPORTANT: Do NOT assume shared legal ownership, address, phone number,
 * doctors, facilities, or timings unless explicitly confirmed.
 *
 * Replace empty strings / null values below with verified details and set
 * the corresponding `confirmed` / `isVerified` flags to `true`.
 * UI components automatically adapt when verified details are entered:
 *  - `tel:` links activate once `phone` is filled in
 *  - WhatsApp `https://wa.me/...` links activate once `whatsappNumber` is filled in
 *  - Google Maps embed activates once `mapEmbedUrl` is filled in
 *  - Testimonials render automatically once genuine entries are added
 *  - Canonical URLs & verified JSON-LD fields emit automatically once configured
 */

export type BrandKey = 'sonography' | 'pathology'

export interface OperatingHoursEntry {
  days: string
  hours: string
}

export interface SocialLinks {
  facebook: string
  instagram: string
  googleProfile: string
  youtube: string
}

export interface BrandProfile {
  id: BrandKey
  name: string
  shortName: string
  monogram: string
  descriptor: string
  tagline: string
  summary: string
  accentHex: string
  accentSoftClass: string
  accentTextClass: string
  accentBorderClass: string
  logoUrl: string // Supply path or URL to replace text-based brand treatment
  cityRegion: string
  address: {
    line1: string
    line2: string
    landmark: string
    postalCode: string
    confirmed: boolean
  }
  contact: {
    phone: string // E.g. '+91XXXXXXXXXX' — leave blank until verified
    displayPhone: string // E.g. '+91 XXXXX XXXXX' — leave blank until verified
    whatsappNumber: string // Digits only with country code, e.g. '91XXXXXXXXXX'
    email: string
    confirmed: boolean
  }
  openingHours: {
    entries: OperatingHoursEntry[]
    note: string
    confirmed: boolean
  }
  map: {
    embedUrl: string // Verified Google Maps iframe embed src URL
    directionsUrl: string // Verified Google Maps link
    confirmed: boolean
  }
  social: SocialLinks
  ownershipNote: string
  homeCollection?: {
    confirmed: boolean
    available: boolean
    coverageNote: string
  }
}

export interface DiagnosticCategoryItem {
  id: string
  brand: BrandKey
  title: string
  shortDescription: string
  details: string
  categoryGroup: string
  preparationNote: string
  confirmed: boolean // Flip to true once the centre confirms this service is offered
  exampleTopics?: string[]
  imageSrc: string
  imageAlt: string
  imagePosition?: string
}

export interface TeamMemberProfile {
  id: string
  brand: BrandKey
  roleTitle: string
  department: string
  name: string // Leave blank until verified
  qualifications: string // Leave blank until verified
  registrationNumber: string // Leave blank until verified
  experienceNote: string // Leave blank until verified
  focusSummary: string
  photoUrl: string // Leave blank until official portrait is supplied
  confirmed: boolean
}

export interface TestimonialItem {
  id: string
  authorName: string
  serviceBrand: BrandKey | 'both'
  quote: string
  dateLabel: string
  verifiedSource: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  category: 'General' | 'Sonography' | 'Pathology' | 'Appointments'
}

export const SITE_CONFIG = {
  // Set via VITE_SITE_URL env var or enter verified production origin here (no trailing slash)
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || '',
  siteDisplayTitle: 'Kota Sonography Centre & Mahi Path Lab',
  city: 'Kota',
  state: 'Rajasthan',
  country: 'India',
  regionLabel: 'Kota, Rajasthan',

  // Flip to true ONLY when photographs in public/images/ are replaced with actual centre photos
  isActualCentrePhoto: false,
  photoDisclosure:
    'Illustrative diagnostic photography shown for presentation purposes. Actual centre photographs will be uploaded once supplied.',

  // Optional future enquiry endpoint (leave empty to keep honest client-side preview mode)
  enquiryApiUrl: (import.meta.env.VITE_ENQUIRY_API_URL as string | undefined) || '',

  // Legal/relationship transparency note displayed where appropriate
  independenceNotice:
    'Kota Sonography Centre and Mahi Path Lab are presented together on this unified portal for patient convenience. Legal ownership, street addresses, clinicians, service menus, and operating hours remain independently configurable and should not be assumed shared until confirmed.',

  brands: {
    sonography: {
      id: 'sonography',
      name: 'Kota Sonography Centre',
      shortName: 'Kota Sonography',
      monogram: 'KSC',
      descriptor: 'Diagnostic Imaging',
      tagline: 'Calm, attentive ultrasound and diagnostic imaging care in Kota, Rajasthan.',
      summary:
        'A dedicated diagnostic imaging identity focused on patient comfort, clear appointment coordination, and respectful communication throughout every imaging visit.',
      accentHex: '#DC2626',
      accentSoftClass: 'bg-royal-50',
      accentTextClass: 'text-royal-700',
      accentBorderClass: 'border-royal-700/20',
      logoUrl: '',
      cityRegion: 'Kota, Rajasthan',
      address: {
        line1: '6-B, MBS Road, Civil Line',
        line2: 'Nayapura',
        landmark: 'Near Hotel Phool Plaza',
        postalCode: '324001',
        confirmed: true,
      },
      contact: {
        phone: '+919414266303',
        displayPhone: '+91 94142 66303',
        whatsappNumber: '919414266303',
        email: '',
        confirmed: true,
      },
      openingHours: {
        entries: [
          { days: 'Working Days', hours: 'Opens 9:00 AM (confirm closing time)' },
          { days: 'Sunday', hours: 'Please call to confirm' },
        ] as OperatingHoursEntry[],
        note: 'Public directory lists opening from 9:00 AM. Please call ahead to confirm exact closing time and Sunday slots.',
        confirmed: true,
      },
      map: {
        embedUrl:
          'https://maps.google.com/maps?q=Kota%20Sonography%20Centre%2C%206-B%20MBS%20Road%2C%20Nayapura%2C%20Kota%2C%20Rajasthan%20324001&t=&z=15&ie=UTF8&iwloc=&output=embed',
        directionsUrl:
          'https://www.google.com/maps/search/?api=1&query=Kota+Sonography+Centre+6-B+MBS+Road+Nayapura+Kota+Rajasthan+324001',
        confirmed: true,
      },
      social: {
        facebook: '',
        instagram: '',
        googleProfile: '',
        youtube: '',
      },
      ownershipNote:
        'Ownership, clinical registration details, and facility location for Kota Sonography Centre are pending verification.',
    } satisfies BrandProfile,

    pathology: {
      id: 'pathology',
      name: 'Mahi Path Lab',
      shortName: 'Mahi Path Lab',
      monogram: 'MPL',
      descriptor: 'Clinical Pathology',
      tagline: 'Organized clinical laboratory testing and patient-friendly sample collection in Kota, Rajasthan.',
      summary:
        'A dedicated clinical pathology identity emphasizing hygienic sample collection, clear pre-visit guidance, and dependable communication with patients and referring clinicians.',
      accentHex: '#B91C1C',
      accentSoftClass: 'bg-red-50',
      accentTextClass: 'text-red-700',
      accentBorderClass: 'border-red-700/20',
      logoUrl: '',
      cityRegion: 'Kota, Rajasthan',
      address: {
        line1: 'Nayapura',
        line2: '',
        landmark: 'Kota Main Area (confirm exact shop/building no.)',
        postalCode: '324001',
        confirmed: true,
      },
      contact: {
        phone: '+919571809676',
        displayPhone: '+91 95718 09676',
        whatsappNumber: '919571809676',
        email: '',
        confirmed: true,
      },
      openingHours: {
        entries: [
          { days: 'Daily (Listed)', hours: 'Open up to 9:00 PM (confirm opening time)' },
        ] as OperatingHoursEntry[],
        note: 'Public directory lists evening availability up to 9:00 PM. Please call ahead to confirm exact morning collection hours and Sunday schedule.',
        confirmed: true,
      },
      map: {
        embedUrl:
          'https://maps.google.com/maps?q=Mahi%20Path%20Lab%2C%20Nayapura%2C%20Kota%2C%20Rajasthan%20324001&t=&z=15&ie=UTF8&iwloc=&output=embed',
        directionsUrl:
          'https://www.google.com/maps/search/?api=1&query=Mahi+Path+Lab+Nayapura+Kota+Rajasthan+324001',
        confirmed: true,
      },
      social: {
        facebook: '',
        instagram: '',
        googleProfile: '',
        youtube: '',
      },
      ownershipNote:
        'Ownership, laboratory registration details, and facility location for Mahi Path Lab are pending verification.',
      homeCollection: {
        confirmed: false,
        available: false,
        coverageNote:
          'Home sample collection availability, service areas in Kota, and applicable terms have not yet been confirmed. Please enquire directly with Mahi Path Lab.',
      },
    } satisfies BrandProfile,
  },

  /**
   * INDICATIVE SONOGRAPHY SERVICE CATEGORIES
   * Listed strictly as general diagnostic imaging reference categories awaiting confirmation.
   * Set `confirmed: true` only for scans actually provided by Kota Sonography Centre.
   */
  sonographyCategories: [
    {
      id: 'abdominal-pelvic',
      brand: 'sonography',
      categoryGroup: 'General Ultrasound',
      title: 'Abdominal & Pelvic Imaging',
      shortDescription:
        'General reference category covering routine abdominal and pelvic ultrasound enquiries as advised by a referring physician.',
      details:
        'Patients frequently enquire about ultrasound imaging to assist physicians in evaluating abdominal or pelvic concerns. Exact study types, scanner capabilities, and appointment availability must be confirmed directly with Kota Sonography Centre.',
      preparationNote:
        'Preparation requirements vary by specific study. Please ask the centre directly whether fasting or bladder filling applies before your visit.',
      confirmed: false,
      exampleTopics: ['Enquiries with physician requisition', 'Pre-visit preparation check', 'Appointment slot confirmation'],
      imageSrc: '/images/sonography-machine.jpg',
      imageAlt: 'Illustrative photograph of a modern white ultrasound machine against a soft blue wall',
      imagePosition: 'object-[50%_58%]',
    },
    {
      id: 'obstetric-care',
      brand: 'sonography',
      categoryGroup: 'Women’s & Obstetric Imaging',
      title: 'Obstetric & Gynaecological Imaging',
      shortDescription:
        'Reference category for pregnancy-related and gynaecological imaging enquiries under appropriate medical guidance.',
      details:
        'All obstetric imaging enquiries follow applicable Indian regulatory compliance and require valid medical referral documentation where mandated. Please contact Kota Sonography Centre to confirm available scan types and required paperwork.',
      preparationNote:
        'Bring your referring doctor’s prescription and any applicable identification documents as required by law and centre policy.',
      confirmed: false,
      exampleTopics: ['Referral prescription required', 'Regulatory compliance observed', 'Confirm scan availability directly'],
      imageSrc: '/images/indian-patient-exam.jpg',
      imageAlt: 'Illustrative photograph of an Indian doctor providing attentive patient care',
      imagePosition: 'object-top',
    },
    {
      id: 'small-parts-superficial',
      brand: 'sonography',
      categoryGroup: 'Focused Imaging',
      title: 'Small Parts & Superficial Ultrasound',
      shortDescription:
        'General enquiry category for physician-recommended high-resolution superficial or targeted diagnostic imaging.',
      details:
        'Availability of targeted imaging studies depends on transducer availability and specialist scheduling. Please confirm directly with Kota Sonography Centre before booking travel.',
      preparationNote:
        'Wearing comfortable, loose-fitting clothing can help make diagnostic visits smoother. Specific instructions are confirmed at booking.',
      confirmed: false,
      exampleTopics: ['Targeted study availability check', 'Specialist schedule enquiry', 'Comfortable attire guidance'],
      imageSrc: '/images/ultrasound-monitor.jpg',
      imageAlt: 'Illustrative close-up of a diagnostic Doppler ultrasound monitor showing grayscale and teal imaging lines',
      imagePosition: 'object-[50%_38%]',
    },
    {
      id: 'vascular-doppler',
      brand: 'sonography',
      categoryGroup: 'Vascular Assessment',
      title: 'Colour Doppler & Vascular Enquiries',
      shortDescription:
        'Indicative category for physician-advised vascular flow evaluation enquiries — subject to equipment and specialist confirmation.',
      details:
        'Not all ultrasound centres offer every Doppler study at all hours. Please contact Kota Sonography Centre directly to verify whether your prescribed Doppler examination is offered and scheduled.',
      preparationNote:
        'Bring prior relevant reports (if any) and your doctor’s exact requisition wording so the desk can confirm suitability.',
      confirmed: false,
      exampleTopics: ['Equipment availability check', 'Exact requisition verification', 'Prior report guidance'],
      imageSrc: '/images/imaging-series.jpg',
      imageAlt: 'Illustrative photograph of clinicians reviewing cross-sectional diagnostic imaging panels',
      imagePosition: 'object-center',
    },
    {
      id: 'musculoskeletal-guided',
      brand: 'sonography',
      categoryGroup: 'Follow-Up & Specialist Review',
      title: 'Follow-Up & Physician-Referred Studies',
      shortDescription:
        'General category for repeat monitoring scans or specialized diagnostic imaging enquiries advised by your clinician.',
      details:
        'Sharing the general scan name written on your prescription helps the centre advise whether the study is available, what to bring, and when to attend.',
      preparationNote:
        'Avoid sharing sensitive full medical records through unverified online forms. Discuss specific clinical details directly with the centre.',
      confirmed: false,
      exampleTopics: ['Prescription-matched booking check', 'Previous report comparison query', 'Direct centre guidance'],
      imageSrc: '/images/radiology-review.jpg',
      imageAlt: 'Illustrative photograph of a medical specialist carefully reviewing a diagnostic imaging film',
      imagePosition: 'object-top',
    },
  ] satisfies DiagnosticCategoryItem[],

  /**
   * INDICATIVE PATHOLOGY & LAB TEST CATEGORIES
   * Zero fabricated prices, zero fabricated turnaround times, zero unconfirmed test claims.
   * Set `confirmed: true` only for investigations actually performed by Mahi Path Lab.
   */
  pathologyCategories: [
    {
      id: 'hematology',
      brand: 'pathology',
      categoryGroup: 'Core Blood Investigations',
      title: 'Hematology & Routine Blood Studies',
      shortDescription:
        'Indicative category for physician-advised routine blood count and cellular analysis enquiries.',
      details:
        'Final test menu availability, sample volume guidance, charges, and report timelines are provided solely by Mahi Path Lab upon confirmation.',
      preparationNote:
        'Some routine blood checks require no fasting, while combined panels may require it. Always confirm with the lab beforehand.',
      confirmed: false,
      exampleTopics: ['Menu confirmation required', 'Transparent fee enquiry at desk', 'Verified report timing on visit'],
      imageSrc: '/images/sample-tubes.jpg',
      imageAlt: 'Illustrative photograph of capped diagnostic blood collection tubes on a soft pale-teal surface',
      imagePosition: 'object-center',
    },
    {
      id: 'biochemistry',
      brand: 'pathology',
      categoryGroup: 'Core Blood Investigations',
      title: 'Clinical Biochemistry & Metabolic Checks',
      shortDescription:
        'Indicative category covering physician-recommended metabolic, organ function, and biochemical marker enquiries.',
      details:
        'Because test availability and analyzer configurations can vary, please verify the exact parameter list from your prescription directly with Mahi Path Lab.',
      preparationNote:
        'Biochemical panels sometimes involve fasting instructions or timing considerations. Follow your clinician’s and laboratory’s verified advice.',
      confirmed: false,
      exampleTopics: ['Fasting guidance confirmed by lab', 'Prescription-based panel check', 'Direct turnaround confirmation'],
      imageSrc: '/images/indian-stethoscope.jpg',
      imageAlt: 'Illustrative close-up of an Indian doctor holding a stethoscope against a white coat',
      imagePosition: 'object-center',
    },
    {
      id: 'clinical-pathology',
      brand: 'pathology',
      categoryGroup: 'General Laboratory',
      title: 'Clinical Pathology & Sample Analysis',
      shortDescription:
        'Indicative category for standard non-blood clinical sample enquiries ordered during routine consultations.',
      details:
        'Proper sterile container selection and timing affect sample reliability. Mahi Path Lab can advise approved collection procedures once contacted.',
      preparationNote:
        'Always request sterile container guidance and sample submission instructions directly from the laboratory before collection.',
      confirmed: false,
      exampleTopics: ['Sterile container instructions', 'Timing & handling confirmation', 'Accepted sample enquiry'],
      imageSrc: '/images/blood-collection.jpg',
      imageAlt: 'Illustrative photograph of a hygienic, calm blood sample collection setup',
      imagePosition: 'object-center',
    },
    {
      id: 'serology-immunology',
      brand: 'pathology',
      categoryGroup: 'Focused Testing',
      title: 'Serology & Immunology Enquiries',
      shortDescription:
        'Indicative category for antibody, antigen, and immune-marker investigation enquiries — subject to lab confirmation.',
      details:
        'Contact Mahi Path Lab with your doctor’s test names to confirm whether in-house processing or referral protocols apply and to verify exact reporting schedules.',
      preparationNote:
        'Carry your clinician’s requisition slip and mention any relevant instructions shared by your doctor at the collection desk.',
      confirmed: false,
      exampleTopics: ['In-house vs referral confirmation', 'Exact parameter check', 'Direct fee clarification'],
      imageSrc: '/images/sample-vial.jpg',
      imageAlt: 'Illustrative close-up of a gloved laboratory professional holding a capped blood sample tube',
      imagePosition: 'object-center',
    },
    {
      id: 'endocrine-thyroid',
      brand: 'pathology',
      categoryGroup: 'Focused Testing',
      title: 'Endocrine & Hormonal Screening Enquiries',
      shortDescription:
        'Indicative category for physician-ordered hormonal evaluation enquiries requiring timing or preparation verification.',
      details:
        'Specific hormonal assays can be time-sensitive. Confirm preferred morning or cycle-specific timing directly with your doctor and Mahi Path Lab.',
      preparationNote:
        'Ask whether ongoing medications or time of day affect sample timing. Never pause prescribed medication without your doctor’s advice.',
      confirmed: false,
      exampleTopics: ['Time-of-day enquiry', 'Medication timing check', 'Doctor-guided scheduling'],
      imageSrc: '/images/precision-pipettes.jpg',
      imageAlt: 'Illustrative photograph of calibrated laboratory micropipettes on a clean bench',
      imagePosition: 'object-center',
    },
    {
      id: 'preventive-wellness',
      brand: 'pathology',
      categoryGroup: 'Health Check Enquiries',
      title: 'Preventive & Physician-Guided Panels',
      shortDescription:
        'General enquiry category for bundled routine screening requests — no fixed packages or prices published until verified.',
      details:
        'Official screening packages, included tests, verified prices, and fasting protocols will be listed here only after direct approval from Mahi Path Lab.',
      preparationNote:
        'Speak with the laboratory desk or your family physician to select clinically appropriate screening tests rather than unverified bundles.',
      confirmed: false,
      exampleTopics: ['Custom panel enquiry', 'Verified pricing on confirmation', 'No unverified package claims'],
      imageSrc: '/images/microscopy-analysis.jpg',
      imageAlt: 'Illustrative photograph of laboratory professionals examining a sample using an optical microscope',
      imagePosition: 'object-top',
    },
  ] satisfies DiagnosticCategoryItem[],

  /**
   * VERIFIED TEAM PROFILES
   * Do NOT insert fabricated names, degrees, registration numbers, or photos.
   * Populate fields and set `confirmed: true` once verified details are provided.
   */
  teamMembers: [
    {
      id: 'ksc-radiologist',
      brand: 'sonography',
      roleTitle: 'Consultant Radiologist / Sonologist',
      department: 'Diagnostic Imaging',
      name: '',
      qualifications: '',
      registrationNumber: '',
      experienceNote: '',
      focusSummary:
        'Verified clinician name, medical qualifications, registration details, and imaging experience for Kota Sonography Centre will appear here once supplied.',
      photoUrl: '',
      confirmed: false,
    },
    {
      id: 'ksc-technician',
      brand: 'sonography',
      roleTitle: 'Sonography Care & Technical Team',
      department: 'Imaging Assistance & Patient Comfort',
      name: '',
      qualifications: '',
      registrationNumber: '',
      experienceNote: '',
      focusSummary:
        'Profile information for trained support staff assisting with examination preparation and patient comfort will be published upon verification.',
      photoUrl: '',
      confirmed: false,
    },
    {
      id: 'mpl-pathologist',
      brand: 'pathology',
      roleTitle: 'Consultant Pathologist',
      department: 'Clinical Pathology & Reporting Oversight',
      name: '',
      qualifications: '',
      registrationNumber: '',
      experienceNote: '',
      focusSummary:
        'Verified pathologist name, medical qualifications, registration details, and clinical oversight information for Mahi Path Lab will appear here once supplied.',
      photoUrl: '',
      confirmed: false,
    },
    {
      id: 'mpl-technician',
      brand: 'pathology',
      roleTitle: 'Laboratory & Phlebotomy Team',
      department: 'Sample Collection & Laboratory Operations',
      name: '',
      qualifications: '',
      registrationNumber: '',
      experienceNote: '',
      focusSummary:
        'Verified profiles for laboratory technologists and sample collection staff supporting Mahi Path Lab will be added upon confirmation.',
      photoUrl: '',
      confirmed: false,
    },
  ] satisfies TeamMemberProfile[],

  /**
   * GENUINE PATIENT TESTIMONIALS ONLY
   * Keep empty until real, permissioned patient feedback is supplied.
   */
  testimonials: [] as TestimonialItem[],

  /**
   * PATIENT-FRIENDLY FREQUENTLY ASKED QUESTIONS
   */
  faqs: [
    {
      id: 'faq-unified',
      category: 'General',
      question: 'Are Kota Sonography Centre and Mahi Path Lab the same legal entity or at the same address?',
      answer:
        'Not necessarily. Both services are presented together on this unified website for patient convenience, but their legal ownership, street addresses, clinicians, operating hours, and service menus must be confirmed individually once verified details are published.',
    },
    {
      id: 'faq-booking',
      category: 'Appointments',
      question: 'Does submitting the online appointment form confirm my booking immediately?',
      answer:
        'No. Submitting the form generates an appointment request preview only. A booking is confirmed only after the respective centre responds and approves your requested date, time, and specific service.',
    },
    {
      id: 'faq-sonography-prep',
      category: 'Sonography',
      question: 'How should I prepare for an ultrasound or sonography appointment?',
      answer:
        'Preparation depends entirely on the exact study prescribed by your doctor (for example, some scans ask for fasting or bladder filling, while others do not). Always confirm specific instructions directly with Kota Sonography Centre and bring your referring physician’s prescription.',
    },
    {
      id: 'faq-pathology-menu',
      category: 'Pathology',
      question: 'Where can I find test prices, turnaround times, and home sample collection availability?',
      answer:
        'We do not publish unverified prices, report turnaround times, or unconfirmed home collection claims. Please contact Mahi Path Lab directly once verified phone and desk details are available to confirm exact charges, timing, and collection options.',
    },
    {
      id: 'faq-privacy',
      category: 'Appointments',
      question: 'Should I upload or type sensitive medical reports into the enquiry form?',
      answer:
        'No. Please avoid sharing confidential medical histories, full diagnostic reports, or personal identification numbers through the enquiry form. Share only your basic contact details, preferred service, and general scheduling query.',
    },
    {
      id: 'faq-pcpndt',
      category: 'Sonography',
      question: 'Are obstetric ultrasound requests subject to legal documentation requirements?',
      answer:
        'Yes. In India, obstetric sonography is strictly regulated under applicable law. Patients should bring valid physician referrals and identification documents as required. Sex determination is strictly prohibited and illegal.',
    },
    {
      id: 'faq-contact',
      category: 'General',
      question: 'Why are some phone numbers, addresses, and doctor names not listed yet?',
      answer:
        'To maintain strict accuracy and never display invented information, verified addresses, phone numbers, WhatsApp numbers, timings, doctor credentials, and centre photographs are stored in a central configuration file and will appear automatically as soon as they are confirmed.',
    },
  ] satisfies FaqItem[],

  /**
   * FOOTER / OPTIONAL SOCIAL LINKS
   */
  complianceNotice:
    'In accordance with the PCPNDT Act (Government of India), prenatal sex determination is strictly prohibited and punishable by law.',
} as const

export function hasVerifiedContact(brand: BrandProfile): boolean {
  return Boolean(brand.contact.confirmed && (brand.contact.phone || brand.contact.whatsappNumber || brand.contact.email))
}

export function formatBrandAddress(brand: BrandProfile): string {
  if (!brand.address.confirmed || !brand.address.line1) {
    return `Verified address to be confirmed — ${brand.cityRegion}`
  }
  return [brand.address.line1, brand.address.line2, brand.address.landmark, brand.cityRegion, brand.address.postalCode]
    .filter(Boolean)
    .join(', ')
}

export function buildWhatsAppUrl(brand: BrandProfile, message: string): string | null {
  const digits = brand.contact.whatsappNumber.replace(/\D/g, '')
  if (!brand.contact.confirmed || digits.length < 10) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}

export function buildTelUrl(brand: BrandProfile): string | null {
  const cleaned = brand.contact.phone.replace(/[^\d+]/g, '')
  if (!brand.contact.confirmed || cleaned.length < 8) return null
  return `tel:${cleaned}`
}

export function getAnyVerifiedWhatsApp(): { brand: BrandProfile; number: string } | null {
  for (const brand of [SITE_CONFIG.brands.sonography, SITE_CONFIG.brands.pathology]) {
    const digits = brand.contact.whatsappNumber.replace(/\D/g, '')
    if (brand.contact.confirmed && digits.length >= 10) {
      return { brand, number: digits }
    }
  }
  return null
}

export function getAnyVerifiedPhone(): { brand: BrandProfile; telUrl: string; display: string } | null {
  for (const brand of [SITE_CONFIG.brands.sonography, SITE_CONFIG.brands.pathology]) {
    const tel = buildTelUrl(brand)
    if (tel) {
      return {
        brand,
        telUrl: tel,
        display: brand.contact.displayPhone || brand.contact.phone,
      }
    }
  }
  return null
}
