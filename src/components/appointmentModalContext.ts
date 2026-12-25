import { createContext, useContext } from 'react'
import type { BrandKey } from '../config/siteConfig'

export interface AppointmentModalContextValue {
  openAppointmentModal: (brand?: BrandKey | 'both', category?: string) => void
  closeAppointmentModal: () => void
}

export const AppointmentModalContext = createContext<AppointmentModalContextValue | null>(null)

export function useAppointmentModal() {
  const ctx = useContext(AppointmentModalContext)
  if (!ctx) throw new Error('useAppointmentModal must be used within AppointmentModalProvider')
  return ctx
}
