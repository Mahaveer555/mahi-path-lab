import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Lenis from 'lenis'
import { ErrorBoundary } from './components/ErrorBoundary'
import { ContactActionProvider } from './components/ContactProvider'
import { AppointmentModalProvider } from './components/AppointmentModalProvider'
import { ScrollToTop } from './components/ScrollToTop'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { FloatingActions } from './components/FloatingActions'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { SonographyPage } from './pages/SonographyPage'
import { PathologyPage } from './pages/PathologyPage'
import { FacilitiesPage } from './pages/FacilitiesPage'
import { TeamPage } from './pages/TeamPage'
import { GalleryPage } from './pages/GalleryPage'
import { ContactPage } from './pages/ContactPage'
import { AppointmentPage } from './pages/AppointmentPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ContactActionProvider>
            <AppointmentModalProvider>
              <ScrollToTop />
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
              >
                Skip to main content
              </a>
              <div className="flex min-h-screen flex-col bg-white text-slate-900 antialiased selection:bg-red-600 selection:text-white">
                <Navbar />
                <main id="main-content" className="flex-1 focus:outline-none" tabIndex={-1}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/sonography" element={<SonographyPage />} />
                    <Route path="/pathology" element={<PathologyPage />} />
                    <Route path="/facilities" element={<FacilitiesPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/gallery" element={<GalleryPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/appointment" element={<AppointmentPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </main>
                <Footer />
                <FloatingActions />
              </div>
            </AppointmentModalProvider>
          </ContactActionProvider>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  )
}
