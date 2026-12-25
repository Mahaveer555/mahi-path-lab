import { createContext, useContext } from 'react'
import type { BrandKey } from '../config/siteConfig'

export interface ContactActionContextValue {
  handleCallClick: (brandKey?: BrandKey) => void
  handleWhatsAppClick: (brandKey?: BrandKey, message?: string) => void
}

export const ContactActionContext = createContext<ContactActionContextValue | null>(null)

export function useContactActions() {
  const ctx = useContext(ContactActionContext)
  if (!ctx) throw new Error('useContactActions must be used within ContactActionProvider')
  return ctx
}
