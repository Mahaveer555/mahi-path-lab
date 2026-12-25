import { useEffect } from 'react'
import { SITE_CONFIG } from '../config/siteConfig'

interface SeoHeadProps {
  title: string
  description: string
  path: string
  ogImage?: string
  noIndex?: boolean
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attribute, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function removeTag(selector: string) {
  document.querySelector(selector)?.remove()
}

export function SeoHead({ title, description, path, ogImage, noIndex = false }: SeoHeadProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${SITE_CONFIG.siteDisplayTitle}`
    document.title = fullTitle

    setMetaTag('meta[name="description"]', 'name', 'description', description)
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', fullTitle)
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', description)
    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website')
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.siteDisplayTitle)
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle)
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description)

    if (noIndex) {
      setMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex, nofollow')
    } else {
      setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow')
    }

    const baseUrl = SITE_CONFIG.siteUrl
    if (baseUrl) {
      const canonicalHref = `${baseUrl}${path === '/' ? '/' : path}`
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.appendChild(link)
      }
      link.href = canonicalHref
      setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalHref)
      if (ogImage) {
        const imgUrl = ogImage.startsWith('http') ? ogImage : `${baseUrl}${ogImage}`
        setMetaTag('meta[property="og:image"]', 'property', 'og:image', imgUrl)
        setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', imgUrl)
      }
    } else {
      removeTag('link[rel="canonical"]')
      removeTag('meta[property="og:url"]')
    }

    // Structured data: ONLY emit verified facts — zero fabricated phone numbers, addresses, or ratings.
    const entities = [SITE_CONFIG.brands.sonography, SITE_CONFIG.brands.pathology].map((brand) => {
      const node: Record<string, unknown> = {
        '@type': 'MedicalBusiness',
        name: brand.name,
        description: brand.summary,
        areaServed: {
          '@type': 'City',
          name: 'Kota',
          containedInPlace: {
            '@type': 'State',
            name: 'Rajasthan',
          },
        },
      }

      if (baseUrl) {
        node.url = `${baseUrl}${brand.id === 'sonography' ? '/sonography' : '/pathology'}`
      }
      if (brand.contact.confirmed && brand.contact.phone) {
        node.telephone = brand.contact.phone
      }
      if (brand.contact.confirmed && brand.contact.email) {
        node.email = brand.contact.email
      }
      if (brand.address.confirmed && brand.address.line1) {
        node.address = {
          '@type': 'PostalAddress',
          streetAddress: [brand.address.line1, brand.address.line2].filter(Boolean).join(', '),
          addressLocality: SITE_CONFIG.city,
          addressRegion: SITE_CONFIG.state,
          ...(brand.address.postalCode ? { postalCode: brand.address.postalCode } : {}),
          addressCountry: 'IN',
        }
      }
      if (brand.openingHours.confirmed && brand.openingHours.entries.length > 0) {
        node.openingHours = brand.openingHours.entries.map((entry) => `${entry.days} ${entry.hours}`)
      }
      const sameAs = Object.values(brand.social).filter(Boolean)
      if (sameAs.length > 0) {
        node.sameAs = sameAs
      }
      return node
    })

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': entities,
    }

    let script = document.querySelector<HTMLScriptElement>('script[data-seo="medical-jsonld"]')
    if (!script) {
      script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.seo = 'medical-jsonld'
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(jsonLd)
  }, [title, description, path, ogImage, noIndex])

  return null
}
